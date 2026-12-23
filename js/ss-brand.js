/* Star Steps plan brand marks and backgrounds (Super and Pro). Shared by /classes/ and /parents/.
   Drawn as SVG (no gradient-clipped text), so they never vanish in any browser.
   SSBrand.superMark(w)  the hand-lettered "super", written on with a pen-stroke animation, then a moving shine
   SSBrand.proMark(w)    the wide copper "PRO" with a moving shine
   SSBrand.superBG()     lavender aurora, glass ribbons and twinkling sparkles (animated)
   SSBrand.proBG()       black glass with flowing light bands and drifting light dust (animated) */
(function () {
  "use strict";
  var n = 0;
  var SUPER_D = "M12 74 C22 84 46 82 44 69 C42 58 20 58 22 47 C24 37 42 37 47 45 L 50 68 C 52 82 70 82 73 68 L 75 44 L 75 70 C 76 80 86 80 90 72 L 94 44 L 86 112 M 92 58 C 98 40 122 40 121 58 C 120 76 99 79 93 68 M 121 62 C 134 64 150 58 148 49 C 146 40 129 42 129 58 C 129 76 148 80 160 70 L 164 46 C 170 40 180 40 186 47";
  var STAR = "M0 -7 Q1.3 -1.3 7 0 Q1.3 1.3 0 7 Q-1.3 1.3 -7 0 Q-1.3 -1.3 0 -7Z";
  var CSS = ".ssb-w .pen{stroke-dasharray:1;stroke-dashoffset:1;animation:ssbWrite 1.9s cubic-bezier(.45,.05,.3,1) .25s forwards}" +
    ".ssb-w .hi{stroke-dasharray:1;stroke-dashoffset:1;animation:ssbWrite 1.9s cubic-bezier(.45,.05,.3,1) .35s forwards}" +
    ".ssb-w .glint{opacity:0;animation:ssbGlintIn .4s 2.1s forwards}" +
    ".ssb-w .tw{transform-box:fill-box;transform-origin:center;animation:ssbTw 2.4s ease-in-out infinite}.ssb-w .tw:nth-of-type(2){animation-delay:.8s}.ssb-w .tw:nth-of-type(3){animation-delay:1.6s}" +
    ".ssb-w:hover .pen,.ssb-w:hover .hi{animation:none}" +
    "@keyframes ssbWrite{to{stroke-dashoffset:0}}@keyframes ssbGlintIn{to{opacity:1}}@keyframes ssbTw{0%,100%{transform:scale(.3) rotate(0);opacity:.2}50%{transform:scale(1) rotate(45deg);opacity:1}}" +
    ".ssb-bg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
    ".ssb-bg .blob{transform-box:fill-box;transform-origin:center;animation:ssbBlob 14s ease-in-out infinite alternate}.ssb-bg .blob.b2{animation-duration:18s;animation-delay:-6s}.ssb-bg .blob.b3{animation-duration:22s;animation-delay:-11s}" +
    ".ssb-bg .rib{animation:ssbRib 9s ease-in-out infinite alternate}.ssb-bg .rib.r2{animation-duration:12s;animation-delay:-4s}" +
    ".ssb-bg .dust{animation:ssbDust 7s linear infinite}.ssb-bg .dust:nth-child(odd){animation-duration:10s}" +
    ".ssb-bg .flow{stroke-dasharray:180 620;animation:ssbFlow 5.5s linear infinite}.ssb-bg .flow.f2{animation-duration:7.5s;animation-delay:-3s}" +
    "@keyframes ssbBlob{0%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-20px) scale(1.2)}100%{transform:translate(-30px,25px) scale(.9)}}" +
    "@keyframes ssbRib{to{transform:translate(-18px,-14px)}}@keyframes ssbDust{0%{transform:translateY(20px);opacity:0}20%,80%{opacity:.9}100%{transform:translateY(-60px);opacity:0}}" +
    "@keyframes ssbFlow{to{stroke-dashoffset:-800}}" +
    "@media (prefers-reduced-motion:reduce){.ssb-w .pen,.ssb-w .hi{animation:none;stroke-dashoffset:0}.ssb-w .glint{opacity:1;animation:none}.ssb-bg *,.ssb-w .tw{animation:none!important}}";
  function style() { if (typeof document === "undefined" || document.getElementById("ssbCss")) return; var s = document.createElement("style"); s.id = "ssbCss"; s.textContent = CSS; document.head.appendChild(s); }
  function superMark(w) {
    style(); var u = "ssbs" + (++n), h = Math.round((w || 180) * 0.5);
    return '<svg class="ssb-w" viewBox="0 18 206 102" width="' + (w || 180) + '" height="' + h + '" role="img" aria-label="super"><defs>' +
      '<linearGradient id="' + u + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3a3ff"/><stop offset=".5" stop-color="#7a3cf0"/><stop offset="1" stop-color="#4b1fa8"/></linearGradient>' +
      '<linearGradient id="' + u + 's" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
      '<animate attributeName="x1" values="-60;240" dur="3.2s" begin="2.2s" repeatCount="indefinite"/><animate attributeName="x2" values="0;300" dur="3.2s" begin="2.2s" repeatCount="indefinite"/></linearGradient>' +
      '<filter id="' + u + 'f" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#4b1fa8" flood-opacity=".35"/></filter></defs>' +
      '<g filter="url(#' + u + 'f)"><path class="pen" pathLength="1" d="' + SUPER_D + '" fill="none" stroke="url(#' + u + 'g)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<path class="hi" pathLength="1" d="' + SUPER_D + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1.5 -2)"/>' +
      '<path class="glint" d="' + SUPER_D + '" fill="none" stroke="url(#' + u + 's)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1.5 -2)"/>' +
      '<g fill="#fff"><path class="tw" transform="translate(196 30)" d="' + STAR + '"/><path class="tw" transform="translate(8 40) scale(.7)" d="' + STAR + '"/><path class="tw" transform="translate(150 104) scale(.6)" d="' + STAR + '"/></g></svg>';
  }
  function proMark(w) {
    style(); var u = "ssbp" + (++n), W = w || 170;
    return '<svg class="ssb-w ssb-pro" viewBox="0 0 240 70" width="' + W + '" height="' + Math.round(W * 70 / 240) + '" role="img" aria-label="PRO"><defs>' +
      '<linearGradient id="' + u + 'g" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#f6dcbd"/><stop offset=".35" stop-color="#e9a86f"/><stop offset=".7" stop-color="#d6773f"/><stop offset="1" stop-color="#a94e23"/></linearGradient>' +
      '<linearGradient id="' + u + 's" gradientUnits="userSpaceOnUse" x1="-80" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
      '<animate attributeName="x1" values="-80;260" dur="3.6s" repeatCount="indefinite"/><animate attributeName="x2" values="0;340" dur="3.6s" repeatCount="indefinite"/></linearGradient></defs>' +
      '<text x="0" y="60" font-family="Unbounded,\'Arial Black\',sans-serif" font-weight="900" font-size="66" letter-spacing="2" fill="url(#' + u + 'g)">PRO</text>' +
      '<text x="0" y="60" font-family="Unbounded,\'Arial Black\',sans-serif" font-weight="900" font-size="66" letter-spacing="2" fill="url(#' + u + 's)" style="mix-blend-mode:screen">PRO</text></svg>';
  }
  function superBG() {
    style(); var u = "ssbb" + (++n), dust = "";
    for (var i = 0; i < 14; i++) dust += '<path class="dust" style="animation-delay:-' + (i * 0.7).toFixed(1) + 's" transform="translate(' + (i * 47 % 600) + ' ' + (60 + i * 73 % 260) + ') scale(' + (0.4 + i % 3 * 0.25) + ')" d="' + STAR + '"/>';
    return '<svg class="ssb-bg" viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f1ff"/><stop offset="1" stop-color="#dccbff"/></linearGradient>' +
      '<linearGradient id="' + u + 'r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#c7adff" stop-opacity=".3"/></linearGradient>' +
      '<filter id="' + u + 'b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter></defs>' +
      '<rect width="600" height="340" fill="url(#' + u + 'a)"/>' +
      '<g filter="url(#' + u + 'b)"><circle class="blob" cx="120" cy="60" r="110" fill="#c9a8ff" opacity=".75"/><circle class="blob b2" cx="480" cy="260" r="130" fill="#ffb8e6" opacity=".55"/><circle class="blob b3" cx="380" cy="40" r="90" fill="#9fd4ff" opacity=".55"/></g>' +
      '<g fill="none" stroke-linecap="round"><path class="rib" d="M-60 300C120 300 140 90 300 90S480 290 660 290" stroke="url(#' + u + 'r)" stroke-width="46" opacity=".85"/>' +
      '<path class="rib r2" d="M380 -40C380 120 520 140 520 200S440 330 380 380" stroke="url(#' + u + 'r)" stroke-width="28" opacity=".6"/>' +
      '<path class="flow" d="M-60 300C120 300 140 90 300 90S480 290 660 290" stroke="#fff" stroke-width="4" opacity=".9"/></g>' +
      '<g fill="#fff" opacity=".9">' + dust + "</g></svg>";
  }
  function proBG() {
    style(); var u = "ssbq" + (++n), dust = "";
    for (var i = 0; i < 16; i++) dust += '<circle class="dust" style="animation-delay:-' + (i * 0.6).toFixed(1) + 's" cx="' + (i * 61 % 300) + '" cy="' + (80 + i * 97 % 340) + '" r="' + (0.8 + i % 3 * 0.6) + '"/>';
    return '<svg class="ssb-bg" viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<linearGradient id="' + u + 'p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#161619"/><stop offset=".5" stop-color="#ececf2"/><stop offset="1" stop-color="#131316"/></linearGradient>' +
      '<radialGradient id="' + u + 'c" cx=".2" cy="0" r="1"><stop offset="0" stop-color="#d6773f" stop-opacity=".35"/><stop offset="1" stop-color="#d6773f" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + u + 'f"><feGaussianBlur stdDeviation="10"/></filter></defs><rect width="300" height="420" fill="#050507"/><rect width="300" height="420" fill="url(#' + u + 'c)"/>' +
      '<g fill="none" stroke-linecap="round"><path class="rib" d="M340 40C200 40 200 200 120 220S-20 360 -40 460" stroke="#bfbfc9" stroke-width="44" opacity=".35" filter="url(#' + u + 'f)"/>' +
      '<path class="rib" d="M340 40C200 40 200 200 120 220S-20 360 -40 460" stroke="url(#' + u + 'p)" stroke-width="34" opacity=".85"/>' +
      '<path d="M340 40C200 40 200 200 120 220S-20 360 -40 460" stroke="#050507" stroke-width="12" opacity=".55"/>' +
      '<path class="flow" d="M340 40C200 40 200 200 120 220S-20 360 -40 460" stroke="#fff" stroke-width="3"/>' +
      '<path class="rib r2" d="M-40 120C80 120 120 40 200 60S300 200 340 180" stroke="url(#' + u + 'p)" stroke-width="14" opacity=".45"/>' +
      '<path class="flow f2" d="M-40 120C80 120 120 40 200 60S300 200 340 180" stroke="#f3d1ad" stroke-width="2"/></g>' +
      '<g fill="#fff">' + dust + "</g></svg>";
  }
  window.SSBrand = { superMark: superMark, proMark: proMark, superBG: superBG, proBG: proBG };
})();
