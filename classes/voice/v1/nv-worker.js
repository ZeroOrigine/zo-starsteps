/* Star Steps natural teacher voice (2026-12-19).
   Piper neural voices (MIT, rhasspy/piper-voices) run on this device: free, no server, any language we ship.
   Text -> espeak-ng phonemes (piper_phonemize.wasm) -> VITS model (onnxruntime-web) -> 22 kHz audio.
   Models download once from Hugging Face and are kept in Cache Storage "ss-voices-v1". */
const BASE = self.location.href.replace(/[^/]*$/, "");
const HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main/";
const CACHE = "ss-voices-v1";
importScripts(BASE + "ort/ort.wasm.min.js", BASE + "piper_phonemize.js");
ort.env.wasm.wasmPaths = BASE + "ort/";
ort.env.wasm.numThreads = 1;
ort.env.wasm.proxy = false;

let phWasm = null, phData = null;
const models = {};          // path -> Promise<{session, cfg}>

async function fetchCached(url, onProgress) {
  let c = null;
  try { c = await caches.open(CACHE); const hit = await c.match(url); if (hit) return await hit.arrayBuffer(); } catch (e) { c = null; }
  const res = await fetch(url);
  if (!res.ok) throw new Error("http " + res.status + " " + url);
  const total = +(res.headers.get("content-length") || 0);
  let buf;
  if (res.body && onProgress) {
    const rd = res.body.getReader(), parts = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onProgress(got, total); }
    const out = new Uint8Array(got); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
    buf = out.buffer;
  } else buf = await res.arrayBuffer();
  if (c) { try { await c.put(url, new Response(buf.slice(0), { headers: { "content-type": "application/octet-stream" } })); } catch (e) {} }
  return buf;
}

async function phonemizer(onProgress) {
  if (!phWasm) phWasm = await fetchCached(BASE + "piper_phonemize.wasm");
  if (!phData) phData = await fetchCached(BASE + "piper_phonemize.data", onProgress);
}

function phonemize(text, voice) {
  return new Promise((resolve, reject) => {
    let done = false;
    createPiperPhonemize({
      wasmBinary: phWasm,
      getPreloadedPackage: () => phData.slice(0),
      locateFile: (u) => BASE + u,
      print: (line) => { if (done) return; try { done = true; resolve(JSON.parse(line).phoneme_ids); } catch (e) { reject(e); } },
      printErr: () => {},
    }).then((m) => {
      m.callMain(["-l", voice, "--input", JSON.stringify([{ text }]), "--espeak_data", "/espeak-ng-data"]);
      setTimeout(() => { if (!done) { done = true; reject(new Error("phonemize")); } }, 8000);
    }, reject);
  });
}

function model(path, onProgress) {
  if (!models[path]) models[path] = (async () => {
    const cfg = JSON.parse(new TextDecoder().decode(await fetchCached(HF + path + ".onnx.json")));
    const bin = await fetchCached(HF + path + ".onnx", onProgress);
    const session = await ort.InferenceSession.create(bin, { executionProviders: ["wasm"], graphOptimizationLevel: "all" });
    return { session, cfg };
  })().catch((e) => { delete models[path]; throw e; });
  return models[path];
}

async function synth({ text, path, sid, lengthScale }) {
  const { session, cfg } = await model(path);
  const ids = await phonemize(text, cfg.espeak.voice);
  const inf = cfg.inference || {};
  const feeds = {
    input: new ort.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor("float32", Float32Array.from([inf.noise_scale ?? 0.667, (inf.length_scale ?? 1) * (lengthScale || 1), inf.noise_w ?? 0.8]), [3]),
  };
  if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor("int64", BigInt64Array.from([BigInt(sid || 0)]), [1]);
  const out = await session.run(feeds);
  const pcm = out.output.data;
  return { pcm: new Float32Array(pcm), rate: cfg.audio.sample_rate };
}

/* one job at a time (phonemizer and model share the thread); jobs marked pri (a line needed right now)
   go ahead of lines being prepared in advance */
const queue = []; let busy = false;
async function pump() {
  if (busy) return; busy = true;
  while (queue.length) {
    const i = queue.findIndex((j) => j.pri); const job = queue.splice(i >= 0 ? i : 0, 1)[0];
    const { id, kind } = job;
    try {
      if (kind === "load") {
        await phonemizer((g, t) => self.postMessage({ id, progress: { part: "base", got: g, total: t } }));
        await model(job.path, (g, t) => self.postMessage({ id, progress: { part: "voice", got: g, total: t } }));
        self.postMessage({ id, ok: true });
      } else if (kind === "say") {
        await phonemizer();
        const r = await synth(job);
        self.postMessage({ id, ok: true, pcm: r.pcm, rate: r.rate }, [r.pcm.buffer]);
      } else if (kind === "stored") {
        const c = await caches.open(CACHE); const keys = await c.keys();
        self.postMessage({ id, ok: true, urls: keys.map((k) => k.url) });
      }
    } catch (err) {
      self.postMessage({ id, ok: false, error: String(err && err.message || err) });
    }
  }
  busy = false;
}
self.onmessage = (e) => {
  if (e.data.kind === "drop") {                                   // a call ended: forget lines not made yet
    for (let i = queue.length - 1; i >= 0; i--) if (queue[i].kind === "say") { self.postMessage({ id: queue[i].id, ok: false, error: "dropped" }); queue.splice(i, 1); }
    return;
  }
  queue.push(e.data); pump();
};
