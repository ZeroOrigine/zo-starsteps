/* Star Steps avatars: an original flat cartoon style. A child's avatar is a small object of choices,
   e.g. {skin:2,hair:"spiky",hc:1,eyes:"round",mouth:"grin",glass:"none",hat:"none",top:"tee",tc:3,bg:4}.
   SSAvatar.svg(cfg, size) draws it; SSAvatar.OPTS lists every choice; SSAvatar.random() makes a fresh one. */
(function () {
  "use strict";
  var SKIN = ["#FFE0C7", "#F5C9A6", "#E3A97F", "#C98A5E", "#A0663F", "#7A4A2C", "#5A3420"];
  var HC = ["#20160F", "#5B3A21", "#A0632F", "#E2B45B", "#D9532E", "#9AA0B0", "#7B4BFF", "#13C2C2", "#FF5C8A"];
  var TC = ["#7B4BFF", "#3B9BFF", "#34D058", "#FFB21E", "#FF5C8A", "#FF6B3D", "#13C2C2", "#20163A", "#FFFFFF"];
  var BG = ["#EDE7FF", "#DFF3FF", "#E3F9E8", "#FFF3D6", "#FFE3EC", "#FFE7DC", "#D9FAF8", "#2B1666", "#FFD54A"];
  var HAIR = {
    none: ["", ""],
    short: ['<path d="M30 52 C30 26 90 26 90 52 C84 40 76 36 60 36 C44 36 36 40 30 52Z"/>', ""],
    spiky: ['<path d="M30 54 L32 34 L40 40 L44 24 L52 36 L60 20 L68 36 L76 24 L80 40 L88 34 L90 54 C82 42 38 42 30 54Z"/>', ""],
    long: ['<path d="M28 58 C26 26 94 26 92 58 C86 42 34 42 28 58Z"/>', '<path d="M27 56 C24 76 26 96 34 104 L40 66Z M93 56 C96 76 94 96 86 104 L80 66Z"/>'],
    bun: ['<path d="M30 54 C30 30 90 30 90 54 C82 42 38 42 30 54Z"/><circle cx="60" cy="22" r="12"/>', ""],
    curly: ['<g><circle cx="36" cy="44" r="10"/><circle cx="46" cy="34" r="11"/><circle cx="60" cy="30" r="12"/><circle cx="74" cy="34" r="11"/><circle cx="84" cy="44" r="10"/></g>', ""],
    afro: ['<circle cx="60" cy="46" r="36"/>', ""],
    pony: ['<path d="M30 54 C30 28 90 28 90 54 C82 40 38 40 30 54Z"/>', '<path d="M88 44 C104 48 104 74 94 86 C98 70 94 58 86 54Z"/>'],
    side: ['<path d="M30 56 C28 30 92 26 90 50 C76 38 54 36 30 56Z"/>', ""]
  };
  var EYES = {
    round: '<circle cx="49" cy="62" r="4.2"/><circle cx="71" cy="62" r="4.2"/><circle cx="50.3" cy="60.6" r="1.3" fill="#fff"/><circle cx="72.3" cy="60.6" r="1.3" fill="#fff"/>',
    happy: '<path d="M44 63 Q49 56 54 63M66 63 Q71 56 76 63" fill="none" stroke="#20160F" stroke-width="3.2" stroke-linecap="round"/>',
    big: '<ellipse cx="49" cy="61" rx="6" ry="7" fill="#fff" stroke="#20160F" stroke-width="1.5"/><ellipse cx="71" cy="61" rx="6" ry="7" fill="#fff" stroke="#20160F" stroke-width="1.5"/><circle cx="50" cy="62" r="3.4"/><circle cx="72" cy="62" r="3.4"/>',
    wink: '<circle cx="49" cy="62" r="4.2"/><path d="M66 62 Q71 66 76 62" fill="none" stroke="#20160F" stroke-width="3.2" stroke-linecap="round"/>',
    sleepy: '<path d="M44 61 H54M66 61 H76" stroke="#20160F" stroke-width="3.2" stroke-linecap="round"/>',
    star: '<path d="M49 56 l1.8 3.8 4.1.5-3 2.8.8 4.1-3.7-2.1-3.7 2.1.8-4.1-3-2.8 4.1-.5z M71 56 l1.8 3.8 4.1.5-3 2.8.8 4.1-3.7-2.1-3.7 2.1.8-4.1-3-2.8 4.1-.5z" fill="#FFB21E"/>'
  };
  var MOUTH = {
    smile: '<path d="M52 76 Q60 83 68 76" fill="none" stroke="#20160F" stroke-width="3" stroke-linecap="round"/>',
    grin: '<path d="M50 74 Q60 88 70 74Z" fill="#8E2036"/><path d="M53 75 H67" stroke="#fff" stroke-width="2.4"/>',
    open: '<ellipse cx="60" cy="78" rx="5" ry="6" fill="#8E2036"/>',
    tongue: '<path d="M51 75 Q60 85 69 75Z" fill="#8E2036"/><path d="M56 80 Q60 88 64 80Z" fill="#FF8FA8"/>',
    flat: '<path d="M54 78 H66" stroke="#20160F" stroke-width="3" stroke-linecap="round"/>',
    smirk: '<path d="M52 78 Q62 82 69 74" fill="none" stroke="#20160F" stroke-width="3" stroke-linecap="round"/>'
  };
  var GLASS = {
    none: "",
    round: '<g fill="none" stroke="#20160F" stroke-width="2.6"><circle cx="49" cy="62" r="8"/><circle cx="71" cy="62" r="8"/><path d="M57 62 H63"/></g>',
    square: '<g fill="none" stroke="#7B4BFF" stroke-width="3"><rect x="40" y="55" width="17" height="13" rx="3"/><rect x="63" y="55" width="17" height="13" rx="3"/><path d="M57 61 H63"/></g>',
    shades: '<path d="M38 55 H82 V59 Q80 70 71 70 Q63 70 62 60 H58 Q57 70 49 70 Q40 70 38 59Z" fill="#20163A"/>',
    star: '<g fill="#FF5C8A" fill-opacity=".35" stroke="#FF5C8A" stroke-width="2.4"><path d="M49 51 l3 6.3 6.9.8-5.1 4.7 1.4 6.8-6.2-3.5-6.2 3.5 1.4-6.8-5.1-4.7 6.9-.8z"/><path d="M71 51 l3 6.3 6.9.8-5.1 4.7 1.4 6.8-6.2-3.5-6.2 3.5 1.4-6.8-5.1-4.7 6.9-.8z"/></g>'
  };
  var HAT = {
    none: "",
    cap: '<path d="M30 48 C30 24 90 24 90 48Z" fill="#3B9BFF"/><path d="M60 48 H100 Q100 54 92 54 H60Z" fill="#1559C9"/><circle cx="60" cy="27" r="3" fill="#1559C9"/>',
    beanie: '<path d="M30 50 C30 22 90 22 90 50Z" fill="#FF5C8A"/><rect x="28" y="44" width="64" height="9" rx="4" fill="#B0204F"/><circle cx="60" cy="20" r="7" fill="#fff"/>',
    crown: '<path d="M36 44 L38 22 L49 34 L60 18 L71 34 L82 22 L84 44Z" fill="#FFD54A" stroke="#C98A00" stroke-width="2"/><circle cx="60" cy="30" r="3" fill="#FF5C8A"/>',
    phones: '<path d="M28 60 C28 20 92 20 92 60" fill="none" stroke="#20163A" stroke-width="5"/><rect x="22" y="54" width="12" height="20" rx="5" fill="#7B4BFF"/><rect x="86" y="54" width="12" height="20" rx="5" fill="#7B4BFF"/>',
    bow: '<path d="M60 30 L44 20 L44 40Z M60 30 L76 20 L76 40Z" fill="#FF5C8A"/><circle cx="60" cy="30" r="5" fill="#B0204F"/>',
    wizard: '<path d="M32 46 L60 0 L88 46Z" fill="#3D4BC7"/><path d="M26 46 H94" stroke="#141A54" stroke-width="6" stroke-linecap="round"/><path d="M58 18 l1.5 3 3.3.4-2.4 2.3.6 3.2-3-1.6-3 1.6.6-3.2-2.4-2.3 3.3-.4z" fill="#FFD54A"/>'
  };
  var TOP = {
    tee: function (c) { return '<path d="M26 120 C28 100 40 94 60 94 C80 94 92 100 94 120Z" fill="' + c + '"/>'; },
    hoodie: function (c) { return '<path d="M24 120 C26 98 40 92 60 92 C80 92 94 98 96 120Z" fill="' + c + '"/><path d="M46 94 Q60 108 74 94" fill="none" stroke="#0003" stroke-width="3"/><path d="M54 102 V114M66 102 V114" stroke="#fff8" stroke-width="2"/>'; },
    stripes: function (c) { return '<clipPath id="sst"><path d="M26 120 C28 100 40 94 60 94 C80 94 92 100 94 120Z"/></clipPath><g clip-path="url(#sst)"><rect x="20" y="90" width="80" height="32" fill="' + c + '"/><path d="M20 102 H100M20 112 H100" stroke="#fff" stroke-width="4"/></g>'; },
    collar: function (c) { return '<path d="M26 120 C28 100 40 94 60 94 C80 94 92 100 94 120Z" fill="' + c + '"/><path d="M50 94 L60 106 L70 94" fill="#fff"/>'; },
    star: function (c) { return '<path d="M26 120 C28 100 40 94 60 94 C80 94 92 100 94 120Z" fill="' + c + '"/><path d="M60 100 l2.6 5.4 6 .7-4.4 4.1 1.2 5.9-5.4-3-5.4 3 1.2-5.9-4.4-4.1 6-.7z" fill="#FFD54A"/>'; }
  };
  var OPTS = { skin: SKIN, hair: Object.keys(HAIR), hc: HC, eyes: Object.keys(EYES), mouth: Object.keys(MOUTH), glass: Object.keys(GLASS), hat: Object.keys(HAT), top: Object.keys(TOP), tc: TC, bg: BG };
  function pick(a) { return Math.floor(Math.random() * a.length); }
  function random() { return { skin: pick(SKIN), hair: OPTS.hair[1 + pick(OPTS.hair.slice(1))], hc: pick(HC), eyes: OPTS.eyes[pick(["round", "happy", "big"])], mouth: OPTS.mouth[pick([0, 1, 2])], glass: "none", hat: "none", top: OPTS.top[pick(OPTS.top)], tc: pick(TC), bg: pick(BG) }; }
  function clean(c) {
    c = c || {}; var o = {};
    o.skin = SKIN[c.skin] ? +c.skin : 2; o.hc = HC[c.hc] ? +c.hc : 0; o.tc = TC[c.tc] ? +c.tc : 0; o.bg = BG[c.bg] ? +c.bg : 0;
    o.hair = HAIR[c.hair] ? c.hair : "short"; o.eyes = EYES[c.eyes] ? c.eyes : "round"; o.mouth = MOUTH[c.mouth] ? c.mouth : "smile";
    o.glass = GLASS[c.glass] != null ? c.glass : "none"; o.hat = HAT[c.hat] != null ? c.hat : "none"; o.top = TOP[c.top] ? c.top : "tee";
    return o;
  }
  function svg(cfg, size) {
    var c = clean(cfg), sk = SKIN[c.skin], h = HAIR[c.hair], hc = HC[c.hc], sz = size || 96;
    var hatHidesHair = c.hat === "beanie" || c.hat === "cap" || c.hat === "wizard";
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 120 120" role="img" aria-label="avatar"><clipPath id="ssc"><circle cx="60" cy="60" r="60"/></clipPath><g clip-path="url(#ssc)">' +
      '<rect width="120" height="120" fill="' + BG[c.bg] + '"/>' +
      '<g fill="' + hc + '">' + h[1] + '</g>' + TOP[c.top](TC[c.tc]) +
      '<rect x="52" y="82" width="16" height="14" rx="5" fill="' + sk + '"/>' +
      '<ellipse cx="31" cy="64" rx="5" ry="7" fill="' + sk + '"/><ellipse cx="89" cy="64" rx="5" ry="7" fill="' + sk + '"/>' +
      '<ellipse cx="60" cy="62" rx="29" ry="30" fill="' + sk + '"/>' +
      '<ellipse cx="42" cy="72" rx="5" ry="3.4" fill="#FF6B8A" opacity=".35"/><ellipse cx="78" cy="72" rx="5" ry="3.4" fill="#FF6B8A" opacity=".35"/>' +
      (hatHidesHair && c.hair !== "long" && c.hair !== "pony" ? "" : '<g fill="' + hc + '">' + h[0] + '</g>') +
      '<g fill="#20160F">' + EYES[c.eyes] + '</g>' + MOUTH[c.mouth] + GLASS[c.glass] + HAT[c.hat] + '</g></svg>';
  }
  window.SSAvatar = { svg: svg, OPTS: OPTS, random: random, clean: clean };
})();
