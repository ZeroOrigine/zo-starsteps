/* Pip, the Star Steps star, drawn exactly like the game's Pip (/play/), as animated emotes.
   Shared by the profile page, Classes and the streak burst. SSPip.svg(emote, size) returns markup;
   SSPip.EMOTES lists the emotes in order. Needs no other file. */
(function () {
  "use strict";
  var SUN = "#F59E00", EDGE = "#221A3D", BERRY = "#FF4E7A";
  function roundStar(cx, cy, R, r, pts, ro, ri) {
    var V = [], i, d = "";
    for (i = 0; i < pts * 2; i++) { var rad = i % 2 ? r : R, a = Math.PI / pts * i - Math.PI / 2; V.push({ x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad, r: i % 2 ? ri : ro }); }
    function tw(v, t, k) { var dx = t.x - v.x, dy = t.y - v.y, l = Math.sqrt(dx * dx + dy * dy), q = Math.min(k, l * .48) / l; return { x: v.x + dx * q, y: v.y + dy * q }; }
    function f(q) { return q.x.toFixed(1) + " " + q.y.toFixed(1); }
    for (i = 0; i < V.length; i++) { var p = V[(i - 1 + V.length) % V.length], v = V[i], n = V[(i + 1) % V.length]; d += (i ? "L" : "M") + f(tw(v, p, v.r)) + "Q" + f(v) + " " + f(tw(v, n, v.r)); }
    return d + "Z";
  }
  function tip(i) { var a = 2 * Math.PI * i / 5 - Math.PI / 2; return { x: 60 + Math.cos(a) * 54, y: 62 + Math.sin(a) * 54 }; }
  var BODY = roundStar(60, 62, 54, 36, 5, 9, 15), HR = tip(1), FR = tip(2), FL = tip(3), HL = tip(4);
  var SPARK = "M0 -10 Q1.8 -1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8 -10 0 Q-1.8 -1.8 0 -10 Z";
  function n(x) { return x.toFixed(1); }
  var EYES = {
    open: '<g class="pp-blink"><ellipse cx="45" cy="55" rx="13" ry="15" fill="#FFFDF5" stroke="' + EDGE + '" stroke-width="3.6"/><ellipse cx="75" cy="55" rx="13" ry="15" fill="#FFFDF5" stroke="' + EDGE + '" stroke-width="3.6"/><g class="pp-look"><circle cx="46.5" cy="58" r="6.6" fill="' + EDGE + '"/><circle cx="76.5" cy="58" r="6.6" fill="' + EDGE + '"/><circle cx="42.8" cy="52.6" r="2.7" fill="#FFFDF5"/><circle cx="72.8" cy="52.6" r="2.7" fill="#FFFDF5"/></g></g>',
    happy: '<path d="M35 60 Q45 45 55 60M65 60 Q75 45 85 60" class="pp-ln"/>',
    shut: '<path d="M36 54 Q45 65 54 54M66 54 Q75 65 84 54" class="pp-ln"/>',
    star: '<path fill="' + EDGE + '" transform="translate(45 55) scale(1.15)" d="' + SPARK + '"/><path fill="' + EDGE + '" transform="translate(75 55) scale(1.15)" d="' + SPARK + '"/>',
    heart: '<path class="pp-beat" d="M45 68 C27 54 34 40 45 49 C56 40 63 54 45 68Z M75 68 C57 54 64 40 75 49 C86 40 93 54 75 68Z" fill="' + BERRY + '" stroke="' + EDGE + '" stroke-width="3"/>',
    cool: '<path d="M28 47 H92 V52 Q90 70 76 70 Q63 70 62 56 H58 Q57 70 44 70 Q30 70 28 52Z" fill="' + EDGE + '"/><path class="pp-glint" d="M35 52 L45 52" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>',
    sad: '<ellipse cx="45" cy="58" rx="11" ry="12" fill="#FFFDF5" stroke="' + EDGE + '" stroke-width="3.4"/><ellipse cx="75" cy="58" rx="11" ry="12" fill="#FFFDF5" stroke="' + EDGE + '" stroke-width="3.4"/><circle cx="45" cy="62" r="5.8" fill="' + EDGE + '"/><circle cx="75" cy="62" r="5.8" fill="' + EDGE + '"/><path class="pp-tear" d="M86 66 Q91 76 86 81 Q81 76 86 66Z" fill="#59C3FF" stroke="' + EDGE + '" stroke-width="2"/>',
    grump: '<ellipse cx="45" cy="59" rx="11" ry="9" fill="#FFFDF5" stroke="' + EDGE + '" stroke-width="3.4"/><ellipse cx="75" cy="59" rx="11" ry="9" fill="#FFFDF5" stroke="' + EDGE + '" stroke-width="3.4"/><circle cx="47" cy="61" r="5" fill="' + EDGE + '"/><circle cx="73" cy="61" r="5" fill="' + EDGE + '"/>'
  };
  var MOUTH = {
    smile: '<path d="M48 82 Q60 94 72 82" class="pp-ln"/>',
    big: '<path d="M45 79 Q60 96 75 79 Z" fill="#8E2036" stroke="' + EDGE + '" stroke-width="5" stroke-linejoin="round"/><ellipse cx="60" cy="88" rx="6" ry="3.4" fill="#FF8FA8"/>',
    o: '<ellipse class="pp-talk" cx="60" cy="84" rx="10" ry="12.5" fill="#8E2036" stroke="' + EDGE + '" stroke-width="5"/><ellipse cx="60" cy="90" rx="6.5" ry="4.5" fill="#FF8FA8"/>',
    flat: '<path d="M50 84 L70 84" class="pp-ln"/>',
    wave: '<path d="M47 85 Q54 77 60 85 T73 85" class="pp-ln"/>',
    frown: '<path d="M49 88 Q60 78 71 88" class="pp-ln"/>',
    smirk: '<path d="M49 84 Q62 90 73 79" class="pp-ln"/>'
  };
  /* brows: [left transform, right transform] */
  var BROW = { up: ["translate(0 -5) rotate(-9 47 34)", "translate(0 -5) rotate(9 73 34)"], wow: ["translate(0 -8) rotate(-13 47 34)", "translate(0 -8) rotate(13 73 34)"],
    sad: ["translate(0 2) rotate(17 47 34)", "translate(0 2) rotate(-17 73 34)"], mad: ["translate(0 4) rotate(20 47 34)", "translate(0 4) rotate(-20 73 34)"], flat: ["translate(0 4)", "translate(0 4)"], think: ["translate(0 -7) rotate(-15 47 34)", "translate(0 3) rotate(4 73 34)"], none: ["", ""] };
  /* emote: eyes, mouth, brows, body motion, arm motion, extra (front), extra (behind) */
  var E = {
    happy: ["open", "smile", "none", "bob", "swing", "", ""],
    cheer: ["happy", "o", "up", "jump", "up", '<g class="pp-cf"><rect x="-2" y="6" width="9" height="9" rx="2" fill="#FF5C8A" transform="rotate(20 2 10)"/><rect x="110" y="12" width="9" height="9" rx="2" fill="#3B9BFF" transform="rotate(-25 114 16)"/><circle cx="8" cy="104" r="5" fill="#34D058"/><circle cx="114" cy="100" r="5" fill="#FFB21E"/><rect x="20" y="-6" width="7" height="7" rx="2" fill="#7B4BFF"/></g>', ""],
    wow: ["star", "o", "wow", "pop", "up", '<g class="pp-sp" fill="#FFE46B" stroke="' + EDGE + '" stroke-width="2"><path transform="translate(6 26)" d="' + SPARK + '"/><path transform="translate(116 40) scale(.8)" d="' + SPARK + '"/><path transform="translate(104 4) scale(.6)" d="' + SPARK + '"/></g>', ""],
    love: ["heart", "smile", "up", "bob", "hug", '<g class="pp-float" fill="' + BERRY + '" stroke="' + EDGE + '" stroke-width="2"><path d="M14 30 C2 21 7 11 14 17 C21 11 26 21 14 30Z"/><path d="M108 22 C99 15 102 8 108 12 C114 8 117 15 108 22Z"/></g>', ""],
    music: ["shut", "o", "up", "sway", "swing", '<g class="pp-float" stroke="' + EDGE + '" stroke-width="3.5" fill="' + EDGE + '"><path d="M100 32 V10 L114 6 V26" fill="none"/><circle cx="96" cy="32" r="5"/><circle cx="110" cy="27" r="5"/><path d="M12 46 V26" fill="none"/><circle cx="8" cy="46" r="5"/></g>', ""],
    sleepy: ["shut", "smile", "flat", "breathe", "rest", '<g class="pp-float" fill="' + EDGE + '" font-family="Arial Black,Arial" font-weight="900"><text x="94" y="30" font-size="22">Z</text><text x="108" y="12" font-size="15">z</text></g>', ""],
    cool: ["cool", "smirk", "none", "nod", "point", '<g class="pp-sp" fill="#fff" stroke="' + EDGE + '" stroke-width="1.6"><path transform="translate(112 30) scale(.7)" d="' + SPARK + '"/></g>', ""],
    sad: ["sad", "frown", "sad", "droop", "rest", '<g class="pp-rain" fill="#59C3FF"><circle cx="20" cy="10" r="3"/><circle cx="100" cy="4" r="3"/><circle cx="60" cy="-8" r="3"/></g>', '<g fill="#B8C2D6" stroke="' + EDGE + '" stroke-width="2.5"><path d="M10 -6 Q10 -22 28 -20 Q36 -34 54 -26 Q70 -36 82 -22 Q104 -24 104 -6Z"/></g>'],
    grumpy: ["grump", "wave", "mad", "shake", "fists", '<g class="pp-steam" fill="#D7D2E8" stroke="' + EDGE + '" stroke-width="2"><circle cx="12" cy="24" r="8"/><circle cx="20" cy="10" r="6"/><circle cx="108" cy="24" r="8"/><circle cx="100" cy="10" r="6"/></g>', ""],
    fire: ["happy", "big", "up", "jump", "up", "", '<g class="pp-fl"><path d="M60 -26 C80 -6 70 6 78 14 C86 0 94 10 92 22 C90 36 30 36 28 22 C26 10 34 4 38 14 C42 0 46 -12 60 -26Z" fill="#FF7A1A" stroke="' + EDGE + '" stroke-width="3"/><path d="M60 -4 C68 6 64 12 70 16 C74 10 78 16 76 22 C74 30 46 30 44 22 C42 16 48 12 50 18 C50 8 54 4 60 -4Z" fill="#FFD24A"/></g>'],
    wave: ["open", "big", "up", "bob", "wave", "", ""],
    think: ["open", "flat", "think", "tilt", "chin", '<g class="pp-dots" fill="#fff" stroke="' + EDGE + '" stroke-width="2.5"><circle cx="98" cy="22" r="4"/><circle cx="108" cy="10" r="5.5"/><circle cx="120" cy="-4" r="7.5"/></g>', ""]
  };
  var CSS = ".pp{display:inline-block;line-height:0}.pp svg{overflow:visible}.pp-ln{fill:none;stroke:" + EDGE + ";stroke-width:5.5;stroke-linecap:round}" +
    ".pp-b,.pp-arm,.pp-blink,.pp-beat,.pp-talk,.pp-sp,.pp-fl,.pp-sh,.pp-cf,.pp-look{transform-box:fill-box}.pp-b{transform-origin:50% 100%}.pp-arm{transform-origin:50% 50%}" +
    ".pp[data-a=bob] .pp-b{animation:ppbob 2.4s ease-in-out infinite}.pp[data-a=jump] .pp-b{animation:ppjump .8s cubic-bezier(.3,1.5,.5,1) infinite}" +
    ".pp[data-a=pop] .pp-b{animation:pppop 1.4s cubic-bezier(.3,1.6,.5,1) infinite}.pp[data-a=sway] .pp-b{animation:ppsway 1.2s ease-in-out infinite}" +
    ".pp[data-a=breathe] .pp-b{animation:ppbr 3s ease-in-out infinite}.pp[data-a=nod] .pp-b{animation:ppnod 1s ease-in-out infinite}" +
    ".pp[data-a=droop] .pp-b{animation:ppdr 3s ease-in-out infinite}.pp[data-a=shake] .pp-b{animation:ppsh .45s linear infinite}.pp[data-a=tilt] .pp-b{animation:pptl 2.4s ease-in-out infinite}" +
    ".pp[data-m=swing] .pp-al{animation:ppswL 2.4s ease-in-out infinite}.pp[data-m=swing] .pp-ar{animation:ppswR 2.4s ease-in-out infinite}" +
    ".pp[data-m=up] .pp-al{animation:ppupL .8s ease-in-out infinite}.pp[data-m=up] .pp-ar{animation:ppupR .8s ease-in-out infinite}" +
    ".pp[data-m=wave] .pp-ar{animation:ppwave .6s ease-in-out infinite}.pp[data-m=hug] .pp-al{transform:translate(9px,6px)}.pp[data-m=hug] .pp-ar{transform:translate(-9px,6px)}" +
    ".pp[data-m=rest] .pp-al{transform:translate(4px,8px)}.pp[data-m=rest] .pp-ar{transform:translate(-4px,8px)}.pp[data-m=point] .pp-ar{animation:pppoint 1s ease-in-out infinite}" +
    ".pp[data-m=fists] .pp-al{animation:ppfist .45s linear infinite}.pp[data-m=fists] .pp-ar{animation:ppfist .45s linear infinite reverse}.pp[data-m=chin] .pp-ar{transform:translate(-30px,14px)}" +
    ".pp-blink{transform-origin:50% 50%;animation:ppblink 4.2s infinite}.pp-look{animation:pplook 5s ease-in-out infinite}.pp-beat{transform-origin:50% 50%;animation:ppbeat .7s ease-in-out infinite}" +
    ".pp-talk{transform-origin:50% 50%;animation:pptalk .5s ease-in-out infinite}.pp-glint{animation:pptw 1.6s infinite}" +
    ".pp-float,.pp-steam,.pp-dots{animation:ppup 1.8s ease-in-out infinite}.pp-cf{animation:ppcf 1s ease-in-out infinite}.pp-sp{transform-origin:50% 50%;animation:ppspin 2s linear infinite}" +
    ".pp-fl{transform-origin:50% 100%;animation:ppfl .35s ease-in-out infinite alternate}.pp-tear{animation:pptear 1.4s ease-in infinite}.pp-rain{animation:pprain 1s linear infinite}" +
    ".pp-sh{transform-origin:50% 50%}.pp[data-a=jump] .pp-sh{animation:ppshd .8s cubic-bezier(.3,1.5,.5,1) infinite}" +
    "@keyframes ppbob{50%{transform:translateY(-6px) scale(1.02,.98)}}@keyframes ppjump{0%,100%{transform:translateY(0) scale(1,1)}12%{transform:scale(1.14,.86)}45%{transform:translateY(-24px) scale(.94,1.08)}70%{transform:translateY(0) scale(1.06,.94)}}" +
    "@keyframes pppop{0%,100%{transform:scale(1)}30%{transform:scale(1.15) rotate(-6deg)}60%{transform:scale(.97) rotate(4deg)}}@keyframes ppsway{0%,100%{transform:rotate(9deg)}50%{transform:rotate(-9deg) translateY(-4px)}}" +
    "@keyframes ppbr{50%{transform:scale(1.05,.95)}}@keyframes ppnod{50%{transform:translateY(4px) rotate(-4deg)}}@keyframes ppdr{50%{transform:translateY(5px) scale(1.02,.95)}}" +
    "@keyframes ppsh{25%{transform:translateX(-4px) rotate(-2deg)}75%{transform:translateX(4px) rotate(2deg)}}@keyframes pptl{0%,100%{transform:rotate(0)}50%{transform:rotate(-12deg)}}" +
    "@keyframes ppswL{50%{transform:translate(-3px,-6px)}}@keyframes ppswR{50%{transform:translate(3px,-6px)}}@keyframes ppupL{0%,100%{transform:translate(-6px,-12px)}50%{transform:translate(-10px,-26px)}}@keyframes ppupR{0%,100%{transform:translate(6px,-12px)}50%{transform:translate(10px,-26px)}}" +
    "@keyframes ppwave{0%,100%{transform:translate(6px,-22px) rotate(0)}50%{transform:translate(14px,-30px) rotate(30deg)}}@keyframes pppoint{0%,100%{transform:translate(8px,-4px)}50%{transform:translate(16px,-8px)}}" +
    "@keyframes ppfist{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes ppblink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}@keyframes pplook{0%,40%,100%{transform:translateX(0)}50%,60%{transform:translateX(-4px)}70%,85%{transform:translateX(4px)}}" +
    "@keyframes ppbeat{0%,100%{transform:scale(1)}30%{transform:scale(1.18)}}@keyframes pptalk{50%{transform:scaleY(.6)}}@keyframes pptw{50%{opacity:.2}}" +
    "@keyframes ppup{0%{transform:translateY(8px);opacity:0}30%{opacity:1}100%{transform:translateY(-14px);opacity:0}}@keyframes ppcf{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px) rotate(10deg)}}@keyframes ppspin{to{transform:rotate(360deg)}}" +
    "@keyframes ppfl{to{transform:scale(1.08,1.16)}}@keyframes pptear{0%{transform:translateY(0);opacity:1}100%{transform:translateY(20px);opacity:0}}@keyframes pprain{0%{transform:translateY(0);opacity:1}100%{transform:translateY(26px);opacity:0}}" +
    "@keyframes ppshd{0%,100%{transform:scale(1)}45%{transform:scale(.6);opacity:.08}}" +
    "@media (prefers-reduced-motion:reduce){.pp *{animation:none!important}}";
  var styled = false;
  function style() { if (styled || typeof document === "undefined") return; styled = true; var s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }
  function svg(emote, size) {
    style();
    var k = E[emote] ? emote : "happy", e = E[k], b = BROW[e[2]], sz = size || 96;
    var brow = e[2] === "none" && (e[0] === "cool" || e[0] === "heart") ? "" : '<path d="M38 37 Q47 30 56 35" class="pp-ln" style="stroke-width:6.5" transform="' + b[0] + '"/><path d="M64 35 Q73 30 82 37" class="pp-ln" style="stroke-width:6.5" transform="' + b[1] + '"/>';
    return '<span class="pp" data-a="' + e[3] + '" data-m="' + e[4] + '" data-e="' + k + '"><svg width="' + sz + '" height="' + sz + '" viewBox="-16 -28 152 172" aria-hidden="true">' +
      '<ellipse class="pp-sh" cx="60" cy="134" rx="35" ry="7" fill="' + EDGE + '" opacity=".15"/>' + (k === "fire" ? "" : e[6]) +
      '<g class="pp-b">' + (k === "fire" ? e[6] : "") +
      '<path d="' + BODY + '" fill="' + SUN + '" stroke="' + EDGE + '" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<ellipse cx="60" cy="44" rx="20" ry="16" fill="#fff" opacity=".5"/><ellipse cx="60" cy="88" rx="20" ry="10" fill="#fff" opacity=".32"/>' +
      '<ellipse cx="' + n(FL.x) + '" cy="' + n(FL.y) + '" rx="13" ry="8.5" fill="' + EDGE + '" transform="rotate(34 ' + n(FL.x) + ' ' + n(FL.y) + ')"/>' +
      '<ellipse cx="' + n(FR.x) + '" cy="' + n(FR.y) + '" rx="13" ry="8.5" fill="' + EDGE + '" transform="rotate(-34 ' + n(FR.x) + ' ' + n(FR.y) + ')"/>' +
      '<circle class="pp-arm pp-al" cx="' + n(HL.x) + '" cy="' + n(HL.y) + '" r="10.5" fill="' + SUN + '" stroke="' + EDGE + '" stroke-width="4.6"/>' +
      '<circle class="pp-arm pp-ar" cx="' + n(HR.x) + '" cy="' + n(HR.y) + '" r="10.5" fill="' + SUN + '" stroke="' + EDGE + '" stroke-width="4.6"/>' +
      '<ellipse cx="35" cy="74" rx="7.5" ry="5.5" fill="' + BERRY + '" opacity="' + (k === "grumpy" ? ".85" : ".5") + '"/><ellipse cx="85" cy="74" rx="7.5" ry="5.5" fill="' + BERRY + '" opacity="' + (k === "grumpy" ? ".85" : ".5") + '"/>' +
      brow + EYES[e[0]] + MOUTH[e[1]] + '</g>' + e[5] + '</svg></span>';
  }
  window.SSPip = { svg: svg, EMOTES: Object.keys(E) };
})();
