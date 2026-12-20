/* Pip, the Star Steps star, as a stand-alone animated emote (shared by the profile page, Classes and the streak burst).
   SSPip.svg(emote, size) returns markup; SSPip.EMOTES lists the emotes in order. No other file is needed. */
(function () {
  "use strict";
  function roundStar(cx, cy, R, r, pts, ro, ri) {
    var V = [], i, d = "";
    for (i = 0; i < pts * 2; i++) { var rad = i % 2 ? r : R, a = Math.PI / pts * i - Math.PI / 2; V.push({ x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad, r: i % 2 ? ri : ro }); }
    function tw(v, t, k) { var dx = t.x - v.x, dy = t.y - v.y, l = Math.sqrt(dx * dx + dy * dy), q = Math.min(k, l * .48) / l; return { x: v.x + dx * q, y: v.y + dy * q }; }
    function f(q) { return q.x.toFixed(1) + " " + q.y.toFixed(1); }
    for (i = 0; i < V.length; i++) { var p = V[(i - 1 + V.length) % V.length], v = V[i], n = V[(i + 1) % V.length]; d += (i ? "L" : "M") + f(tw(v, p, v.r)) + "Q" + f(v) + " " + f(tw(v, n, v.r)); }
    return d + "Z";
  }
  var BODY = roundStar(60, 62, 54, 36, 5, 9, 15);
  var EYES = {
    open: '<ellipse cx="45" cy="55" rx="12" ry="14" fill="#fff"/><ellipse cx="75" cy="55" rx="12" ry="14" fill="#fff"/><circle class="pp-pu" cx="46.5" cy="58" r="6.4" fill="#5a2a00"/><circle class="pp-pu" cx="76.5" cy="58" r="6.4" fill="#5a2a00"/><circle cx="43" cy="53" r="2.5" fill="#fff"/><circle cx="73" cy="53" r="2.5" fill="#fff"/>',
    happy: '<path d="M35 60 Q45 46 55 60M65 60 Q75 46 85 60" class="pp-ln"/>',
    shut: '<path d="M36 55 Q45 64 54 55M66 55 Q75 64 84 55" class="pp-ln"/>',
    heart: '<path d="M45 66 C30 54 36 42 45 50 C54 42 60 54 45 66Z M75 66 C60 54 66 42 75 50 C84 42 90 54 75 66Z" fill="#ff3d6e"/>',
    cool: '<path d="M30 50 H90 V54 Q88 68 76 68 Q64 68 62 56 H58 Q56 68 44 68 Q32 68 30 54Z" fill="#20163a"/><path d="M36 54 L44 54" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>',
    sad: '<ellipse cx="45" cy="57" rx="10" ry="11" fill="#fff"/><ellipse cx="75" cy="57" rx="10" ry="11" fill="#fff"/><circle cx="45" cy="61" r="5.5" fill="#5a2a00"/><circle cx="75" cy="61" r="5.5" fill="#5a2a00"/><path class="pp-tear" d="M84 66 Q88 74 84 78 Q80 74 84 66Z" fill="#59c3ff"/>',
    grump: '<ellipse cx="45" cy="58" rx="10" ry="8" fill="#fff"/><ellipse cx="75" cy="58" rx="10" ry="8" fill="#fff"/><circle cx="46" cy="60" r="5" fill="#5a2a00"/><circle cx="74" cy="60" r="5" fill="#5a2a00"/><path d="M34 44 L54 52M86 44 L66 52" class="pp-ln"/>',
    star: '<path d="M45 44 l3.5 7.5 8 .9-6 5.4 1.7 8-7.2-4.1-7.2 4.1 1.7-8-6-5.4 8-.9z M75 44 l3.5 7.5 8 .9-6 5.4 1.7 8-7.2-4.1-7.2 4.1 1.7-8-6-5.4 8-.9z" fill="#fff"/>'
  };
  var MOUTH = {
    smile: '<path d="M50 78 Q60 87 70 78" class="pp-ln"/>',
    big: '<path d="M47 76 Q60 94 73 76Z" fill="#8e2036"/><path d="M53 84 Q60 89 67 84" fill="#ff8fa8"/>',
    o: '<ellipse cx="60" cy="81" rx="7" ry="8" fill="#8e2036"/>',
    flat: '<path d="M52 82 H68" class="pp-ln"/>',
    frown: '<path d="M50 85 Q60 76 70 85" class="pp-ln"/>',
    smirk: '<path d="M50 80 Q62 86 72 76" class="pp-ln"/>'
  };
  /* emote: eyes, mouth, extra decoration, body animation */
  var E = {
    happy: ["open", "smile", "", "bob"],
    cheer: ["happy", "big", '<g class="pp-cf"><rect x="4" y="8" width="7" height="7" fill="#ff5a8a" transform="rotate(20 7 11)"/><rect x="106" y="14" width="7" height="7" fill="#3b9bff" transform="rotate(-25 109 17)"/><circle cx="16" cy="98" r="4" fill="#34d058"/><circle cx="108" cy="96" r="4" fill="#ffb21e"/></g>', "jump"],
    wow: ["star", "o", '<g class="pp-sp"><path d="M10 30 l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff6b0"/><path d="M110 40 l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z" fill="#fff6b0"/></g>', "pop"],
    love: ["heart", "smile", '<g class="pp-hearts"><path d="M18 30 C8 22 12 14 18 19 C24 14 28 22 18 30Z" fill="#ff3d6e"/><path d="M104 22 C96 16 99 10 104 14 C109 10 112 16 104 22Z" fill="#ff7aa2"/></g>', "bob"],
    music: ["shut", "o", '<g class="pp-notes"><path d="M100 30 v-18 l12 -3 v16" stroke="#20163a" stroke-width="3" fill="none"/><circle cx="97" cy="30" r="4" fill="#20163a"/><circle cx="109" cy="25" r="4" fill="#20163a"/><path d="M14 42 v-16" stroke="#20163a" stroke-width="3"/><circle cx="11" cy="42" r="4" fill="#20163a"/></g>', "sway"],
    sleepy: ["shut", "flat", '<g class="pp-z" fill="#6a55c9" font-family="Arial Black,Arial" font-weight="900"><text x="92" y="30" font-size="18">Z</text><text x="104" y="14" font-size="13">z</text></g>', "breathe"],
    cool: ["cool", "smirk", "", "nod"],
    sad: ["sad", "frown", "", "droop"],
    grumpy: ["grump", "frown", '<g class="pp-steam" fill="#c9c3dd"><circle cx="16" cy="24" r="7"/><circle cx="24" cy="14" r="5"/><circle cx="104" cy="24" r="7"/><circle cx="96" cy="14" r="5"/></g>', "shake"],
    fire: ["happy", "big", '<g class="pp-fl"><path d="M60 -10 C74 4 66 12 72 18 C78 6 84 14 82 22 C80 32 40 32 38 22 C36 12 44 8 46 16 C50 6 52 0 60 -10Z" fill="#ff7a1a"/><path d="M60 4 C66 12 62 16 66 20 C70 14 72 20 70 24 C68 30 52 30 50 24 C48 18 54 16 56 20 C56 12 58 10 60 4Z" fill="#ffd24a"/></g>', "jump"],
    wave: ["open", "big", "", "wave"],
    think: ["open", "flat", '<g class="pp-dots" fill="#fff"><circle cx="96" cy="24" r="4"/><circle cx="106" cy="14" r="5.5"/><circle cx="118" cy="2" r="7"/></g>', "tilt"]
  };
  var CSS = ".pp{display:inline-block;line-height:0}.pp svg{overflow:visible}.pp-ln{fill:none;stroke:#5a2a00;stroke-width:5.5;stroke-linecap:round}" +
    ".pp-b{transform-box:fill-box;transform-origin:50% 100%}" +
    ".pp[data-a=bob] .pp-b{animation:ppbob 2.4s ease-in-out infinite}.pp[data-a=jump] .pp-b{animation:ppjump .9s cubic-bezier(.3,1.6,.5,1) infinite}" +
    ".pp[data-a=pop] .pp-b{animation:pppop 1.2s ease-in-out infinite}.pp[data-a=sway] .pp-b{animation:ppsway 1.4s ease-in-out infinite}" +
    ".pp[data-a=breathe] .pp-b{animation:ppbr 3s ease-in-out infinite}.pp[data-a=nod] .pp-b{animation:ppnod 1.6s ease-in-out infinite}" +
    ".pp[data-a=droop] .pp-b{animation:ppdr 3s ease-in-out infinite}.pp[data-a=shake] .pp-b{animation:ppsh .5s linear infinite}" +
    ".pp[data-a=wave] .pp-b{animation:ppsway 1s ease-in-out infinite}.pp[data-a=tilt] .pp-b{animation:pptl 2.4s ease-in-out infinite}" +
    ".pp-hearts,.pp-notes,.pp-z,.pp-steam,.pp-dots{animation:ppup 1.8s ease-in-out infinite}.pp-cf,.pp-sp{animation:pptw 1s ease-in-out infinite}" +
    ".pp-fl{transform-box:fill-box;transform-origin:50% 100%;animation:ppfl .5s ease-in-out infinite alternate}.pp-tear{animation:pptear 1.6s ease-in infinite}" +
    "@keyframes ppbob{50%{transform:translateY(-5px)}}@keyframes ppjump{0%,100%{transform:translateY(0) scale(1,1)}15%{transform:scale(1.1,.88)}45%{transform:translateY(-18px) scale(.95,1.06)}}" +
    "@keyframes pppop{50%{transform:scale(1.1)}}@keyframes ppsway{50%{transform:rotate(-8deg)}0%,100%{transform:rotate(8deg)}}@keyframes ppbr{50%{transform:scale(1.04,.97)}}" +
    "@keyframes ppnod{50%{transform:translateY(3px) rotate(-3deg)}}@keyframes ppdr{50%{transform:translateY(4px) scale(1,.96)}}" +
    "@keyframes ppsh{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}@keyframes pptl{50%{transform:rotate(-10deg)}}" +
    "@keyframes ppup{0%{transform:translateY(6px);opacity:0}40%{opacity:1}100%{transform:translateY(-10px);opacity:0}}@keyframes pptw{50%{opacity:.25}}" +
    "@keyframes ppfl{to{transform:scale(1.08,1.15)}}@keyframes pptear{0%{transform:translateY(0);opacity:1}100%{transform:translateY(16px);opacity:0}}" +
    "@media (prefers-reduced-motion:reduce){.pp *{animation:none!important}}";
  var styled = false, uid = 0;
  function style() { if (styled || typeof document === "undefined") return; styled = true; var s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }
  function svg(emote, size) {
    style();
    var e = E[emote] || E.happy, u = "pp" + (++uid), sz = size || 96;
    return '<span class="pp" data-a="' + e[3] + '" data-e="' + (E[emote] ? emote : "happy") + '"><svg width="' + sz + '" height="' + sz + '" viewBox="-16 -16 152 156" aria-hidden="true">' +
      '<defs><linearGradient id="' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe46b"/><stop offset="1" stop-color="#ffaa1c"/></linearGradient></defs>' +
      '<ellipse cx="60" cy="130" rx="34" ry="6" fill="#000" opacity=".12"/>' + (emote === "fire" ? e[2] : "") +
      '<g class="pp-b"><path d="M34 46 Q18 82 24 112 Q60 100 96 112 Q102 82 86 46Z" fill="#7b4bff"/>' +
      '<path d="' + BODY + '" fill="url(#' + u + ')" stroke="#d98200" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="60" cy="42" rx="18" ry="12" fill="#fff" opacity=".35"/>' +
      '<ellipse cx="34" cy="74" rx="7" ry="5" fill="#ff6b8a" opacity=".45"/><ellipse cx="86" cy="74" rx="7" ry="5" fill="#ff6b8a" opacity=".45"/>' +
      EYES[e[0]] + MOUTH[e[1]] + '</g>' + (emote === "fire" ? "" : e[2]) + '</svg></span>';
  }
  window.SSPip = { svg: svg, EMOTES: Object.keys(E) };
})();
