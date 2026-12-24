// Star Steps on Cloudflare Workers (moved from Netlify 2026-12-20).
// Static files are served by Workers static assets. This script runs first only for
// the app pages (to count an open) and for /_stats (read-only totals).
// The counter stores ONE row increment per open: UTC day, country code, page (home|play).
// No IP address, no user agent, no cookie, no identifier of any kind is kept.
const BOT = /bot|crawl|spider|slurp|preview|monitor|headless|lighthouse|pingdom|uptime|curl|wget|python|axios|go-http/i;

async function count(req, env, res) {
  if (req.method !== "GET") return;
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return;
  const dest = req.headers.get("sec-fetch-dest");
  const swOpen = req.headers.get("x-ss-open") === "1";
  if (!swOpen && dest && dest !== "document") return;
  if (res.status !== 200 && res.status !== 304) return;
  const day = new Date().toISOString().slice(0, 10);
  const cc = String((req.cf && req.cf.country) || "XX").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2) || "XX";
  const page = new URL(req.url).pathname.startsWith("/play") ? "play" : "home";
  await env.DB.prepare(
    "INSERT INTO visits(day,cc,page,n) VALUES(?1,?2,?3,1) ON CONFLICT(day,cc,page) DO UPDATE SET n=n+1"
  ).bind(day, cc, page).run();
}

async function stats(req, env) {
  const url = new URL(req.url);
  const token = env.STATS_TOKEN;
  if (!token || url.searchParams.get("t") !== token) return new Response("not found", { status: 404 });
  const days = Math.min(90, Math.max(1, parseInt(url.searchParams.get("days") || "30", 10) || 30));
  const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
  const { results } = await env.DB.prepare("SELECT day,cc,page,n FROM visits WHERE day >= ?1 ORDER BY day DESC").bind(since).all();
  const out = {}; let total = 0, play = 0, home = 0;
  for (const r of results) {
    const d = out[r.day] || (out[r.day] = { total: 0, play: 0, home: 0, countries: {} });
    d.total += r.n; d[r.page === "home" ? "home" : "play"] += r.n;
    d.countries[r.cc] = (d.countries[r.cc] || 0) + r.n;
    total += r.n; if (r.page === "home") home += r.n; else play += r.n;
  }
  return new Response(JSON.stringify({ site: "starsteps.zeroorigine.com", unit: "page opens (play = the game, home = the parent page)", since, total, play, home, days: out }, null, 1),
    { headers: { "content-type": "application/json", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}

export default {
  async fetch(req, env, ctx) {
    /* Videos: answer byte ranges (Safari on iPhone and iPad will not play an mp4 without them). */
    { const vu = new URL(req.url);
      if (vu.pathname.startsWith("/video/") && (req.method === "GET" || req.method === "HEAD")) {
        const full = await env.ASSETS.fetch(new Request(vu.origin + vu.pathname));
        if (!full.ok) return full;
        const buf = await full.arrayBuffer(), size = buf.byteLength;
        const h = new Headers({ "content-type": full.headers.get("content-type") || "video/mp4", "accept-ranges": "bytes", "cache-control": "public, max-age=86400" });
        const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
        if (!m) { h.set("content-length", String(size)); return new Response(req.method === "HEAD" ? null : buf, { status: 200, headers: h }); }
        let start = m[1] === "" ? Math.max(0, size - Number(m[2])) : Number(m[1]);
        let end = m[1] !== "" && m[2] !== "" ? Math.min(Number(m[2]), size - 1) : size - 1;
        if (start >= size || start > end) { h.set("content-range", "bytes */" + size); return new Response(null, { status: 416, headers: h }); }
        h.set("content-range", "bytes " + start + "-" + end + "/" + size); h.set("content-length", String(end - start + 1));
        return new Response(req.method === "HEAD" ? null : buf.slice(start, end + 1), { status: 206, headers: h });
      } }
    const path = new URL(req.url).pathname;
    if (path === "/_stats") return stats(req, env);
    const res = await env.ASSETS.fetch(req);
    ctx.waitUntil(count(req, env, res).catch(() => {}));  // counting must never break the app
    return res;
  },
};
