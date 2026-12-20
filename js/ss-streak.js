/* The 2-second streak burst: a full-screen flame, Pip cheering, and the day count rolling up by one.
   SSStreak.show(n, label) — n is the new streak. Uses /js/pip.js when it is loaded. Tap anywhere to close early. */
(function () {
  "use strict";
  var CSS = "#ssStk{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:radial-gradient(circle at 50% 55%,#ff8a1f 0,#c8285a 42%,#2b1666 80%);animation:ssIn .25s ease-out both;cursor:pointer;font-family:Nunito,'Baloo 2',system-ui,sans-serif}" +
    "#ssStk.out{animation:ssOut .3s ease-in forwards}#ssStk .bx{text-align:center;color:#fff;transform:scale(.6);animation:ssPop .5s cubic-bezier(.3,1.6,.5,1) .05s forwards}" +
    "#ssStk .fl{position:relative;width:190px;height:220px;margin:0 auto}#ssStk .fl svg.f{position:absolute;inset:0;transform-origin:50% 100%;animation:ssFl .35s ease-in-out infinite alternate}" +
    "#ssStk .pp{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%)}#ssStk .n{font-size:88px;font-weight:900;line-height:1;text-shadow:0 6px 0 #0003;margin-top:8px}" +
    "#ssStk .l{font-size:24px;font-weight:900;letter-spacing:.5px;opacity:.95}#ssStk i{position:absolute;width:10px;height:10px;border-radius:2px;top:50%;left:50%;animation:ssCf 1.6s ease-out forwards}" +
    "@keyframes ssIn{from{opacity:0}}@keyframes ssOut{to{opacity:0;transform:scale(1.05)}}@keyframes ssPop{to{transform:scale(1)}}@keyframes ssFl{to{transform:scale(1.06,1.12) skewX(2deg)}}" +
    "@keyframes ssCf{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(540deg);opacity:0}}" +
    "@media (prefers-reduced-motion:reduce){#ssStk *{animation-duration:.01s!important}}";
  var FLAME = '<svg class="f" viewBox="0 0 120 140"><path d="M60 4 C88 34 70 52 84 64 C92 44 104 56 104 80 C104 112 84 136 60 136 C36 136 16 112 16 82 C16 60 30 50 34 64 C40 44 36 26 60 4Z" fill="#ff7a1a"/><path d="M60 46 C74 64 66 74 76 82 C80 74 88 82 86 96 C84 118 72 128 60 128 C46 128 34 118 34 100 C34 88 42 82 46 90 C48 74 50 62 60 46Z" fill="#ffd24a"/><path d="M60 86 C68 96 64 102 70 106 C72 114 66 122 60 122 C52 122 48 116 48 110 C48 102 54 100 56 104 C56 96 56 92 60 86Z" fill="#fff6c8"/></svg>';
  var styled = false;
  function show(n, label) {
    if (typeof document === "undefined" || document.getElementById("ssStk")) return;
    if (!styled) { styled = true; var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); }
    var el = document.createElement("div"); el.id = "ssStk"; el.setAttribute("role", "status");
    var conf = "", cols = ["#ffd54a", "#ff5c8a", "#3b9bff", "#34d058", "#fff"];
    for (var i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2, r = 180 + (i % 5) * 40; conf += '<i style="background:' + cols[i % 5] + ';--x:' + Math.round(Math.cos(a) * r) + 'px;--y:' + Math.round(Math.sin(a) * r) + 'px;animation-delay:' + (i % 4) * 0.05 + 's"></i>'; }
    var pip = window.SSPip ? window.SSPip.svg("fire", 92) : "";
    el.innerHTML = conf + '<div class="bx"><div class="fl">' + FLAME + pip + '</div><div class="n" id="ssStkN">' + Math.max(0, n - 1) + '</div><div class="l">' + (label || "day streak!") + '</div></div>';
    document.body.appendChild(el);
    setTimeout(function () { var x = document.getElementById("ssStkN"); if (x) { x.textContent = n; x.animate && x.animate([{ transform: "scale(1.5)" }, { transform: "scale(1)" }], { duration: 350, easing: "cubic-bezier(.3,1.6,.5,1)" }); } }, 650);
    try { if (navigator.vibrate) navigator.vibrate([40, 60, 40]); } catch (e) {}
    var done = false, close = function () { if (done) return; done = true; el.classList.add("out"); setTimeout(function () { el.remove(); }, 300); };
    el.onclick = close; setTimeout(close, 2000);
  }
  window.SSStreak = { show: show };
})();
