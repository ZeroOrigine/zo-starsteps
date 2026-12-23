/* Star Steps Classes · Games: Music maker, Comic maker, Sticker studio, Drawing pad.
   Loaded only when a child opens Games. Everything is saved on this device (localStorage).
   SSGames.open(el, ctx)  ctx = {lang, name, api(body)->Promise, header(c1,c2,html)->html} */
(function () {
  "use strict";
  const L = {
    en: { games: "Games", sub: "Make music, comics, stickers and drawings", music: "Music maker", comic: "Comic maker", sticker: "Sticker studio", draw: "Drawing pad",
      musicD: "Tap squares, press play", comicD: "Your own comic strip", stickerD: "Design your own stickers", drawD: "Draw, and Pip guesses",
      play: "Play", stop: "Stop", clear: "Clear", random: "Surprise me", save: "Save", saved: "Saved!", speed: "Speed", sound: "Sound", piano: "Piano", bell: "Bells", synth: "Synth",
      back: "Games", me: "Me", pip: "Pip", chars: "Characters", bubble: "Speech bubble", scene: "Scene", del: "Delete", big: "Bigger", small: "Smaller", flip: "Flip",
      bubbleP: "What do they say?", title: "My comic", download: "Download", shape: "Shape", color: "Colour", caption: "Words", captionP: "Add words (optional)",
      mine: "My stickers", none: "Nothing saved yet", undo: "Undo", eraser: "Eraser", guess: "Pip, guess!", thinking: "Pip is looking…", guessFail: "Pip couldn't see it this time. Try again!", mySongs: "My songs", load: "Open" },
    hi: { games: "गेम्स", sub: "संगीत, कॉमिक, स्टिकर और ड्रॉइंग बनाओ", music: "म्यूज़िक मेकर", comic: "कॉमिक मेकर", sticker: "स्टिकर स्टूडियो", draw: "ड्रॉइंग पैड",
      musicD: "खाने दबाओ, प्ले करो", comicD: "अपनी कॉमिक", stickerD: "अपने स्टिकर बनाओ", drawD: "ड्रॉ करो, पिप अंदाज़ा लगाएगा",
      play: "प्ले", stop: "रोको", clear: "साफ़ करो", random: "सरप्राइज़", save: "सेव", saved: "सेव हो गया!", speed: "स्पीड", sound: "आवाज़", piano: "पियानो", bell: "घंटी", synth: "सिंथ",
      back: "गेम्स", me: "मैं", pip: "पिप", chars: "कैरेक्टर", bubble: "बोलने का बुलबुला", scene: "सीन", del: "हटाओ", big: "बड़ा", small: "छोटा", flip: "पलटो",
      bubbleP: "वे क्या बोलते हैं?", title: "मेरी कॉमिक", download: "डाउनलोड", shape: "आकार", color: "रंग", caption: "शब्द", captionP: "शब्द जोड़ो (ज़रूरी नहीं)",
      mine: "मेरे स्टिकर", none: "अभी कुछ सेव नहीं", undo: "वापस", eraser: "रबर", guess: "पिप, बताओ!", thinking: "पिप देख रहा है…", guessFail: "पिप इस बार नहीं देख पाया। फिर कोशिश करो!", mySongs: "मेरे गाने", load: "खोलो" },
    es: { games: "Juegos", sub: "Crea música, cómics, pegatinas y dibujos", music: "Hacer música", comic: "Hacer cómics", sticker: "Estudio de pegatinas", draw: "Bloc de dibujo",
      musicD: "Toca cuadros y dale a play", comicD: "Tu propio cómic", stickerD: "Diseña tus pegatinas", drawD: "Dibuja y Pip adivina",
      play: "Tocar", stop: "Parar", clear: "Borrar", random: "Sorpréndeme", save: "Guardar", saved: "¡Guardado!", speed: "Velocidad", sound: "Sonido", piano: "Piano", bell: "Campanas", synth: "Sinte",
      back: "Juegos", me: "Yo", pip: "Pip", chars: "Personajes", bubble: "Bocadillo", scene: "Escena", del: "Borrar", big: "Más grande", small: "Más pequeño", flip: "Girar",
      bubbleP: "¿Qué dicen?", title: "Mi cómic", download: "Descargar", shape: "Forma", color: "Color", caption: "Palabras", captionP: "Añade palabras (opcional)",
      mine: "Mis pegatinas", none: "Aún no hay nada", undo: "Deshacer", eraser: "Goma", guess: "¡Pip, adivina!", thinking: "Pip está mirando…", guessFail: "Pip no pudo verlo. ¡Inténtalo otra vez!", mySongs: "Mis canciones", load: "Abrir" },
    fr: { games: "Jeux", sub: "Crée de la musique, des BD, des stickers et des dessins", music: "Studio musique", comic: "Atelier BD", sticker: "Atelier stickers", draw: "Bloc à dessin",
      musicD: "Touche les cases, lance", comicD: "Ta propre BD", stickerD: "Crée tes stickers", drawD: "Dessine, Pip devine",
      play: "Jouer", stop: "Stop", clear: "Effacer", random: "Surprise", save: "Enregistrer", saved: "Enregistré !", speed: "Vitesse", sound: "Son", piano: "Piano", bell: "Cloches", synth: "Synthé",
      back: "Jeux", me: "Moi", pip: "Pip", chars: "Personnages", bubble: "Bulle", scene: "Décor", del: "Supprimer", big: "Plus grand", small: "Plus petit", flip: "Retourner",
      bubbleP: "Que disent-ils ?", title: "Ma BD", download: "Télécharger", shape: "Forme", color: "Couleur", caption: "Mots", captionP: "Ajoute des mots (facultatif)",
      mine: "Mes stickers", none: "Rien d'enregistré", undo: "Annuler", eraser: "Gomme", guess: "Pip, devine !", thinking: "Pip regarde…", guessFail: "Pip n'a pas pu voir. Réessaie !", mySongs: "Mes chansons", load: "Ouvrir" },
    pt: { games: "Jogos", sub: "Crie músicas, quadrinhos, figurinhas e desenhos", music: "Fazer música", comic: "Fazer quadrinhos", sticker: "Estúdio de figurinhas", draw: "Bloco de desenho",
      musicD: "Toque nos quadrados e dê play", comicD: "Seu próprio quadrinho", stickerD: "Crie suas figurinhas", drawD: "Desenhe e o Pip adivinha",
      play: "Tocar", stop: "Parar", clear: "Limpar", random: "Surpresa", save: "Salvar", saved: "Salvo!", speed: "Velocidade", sound: "Som", piano: "Piano", bell: "Sinos", synth: "Sintetizador",
      back: "Jogos", me: "Eu", pip: "Pip", chars: "Personagens", bubble: "Balão de fala", scene: "Cenário", del: "Apagar", big: "Maior", small: "Menor", flip: "Virar",
      bubbleP: "O que eles dizem?", title: "Meu quadrinho", download: "Baixar", shape: "Forma", color: "Cor", caption: "Palavras", captionP: "Adicione palavras (opcional)",
      mine: "Minhas figurinhas", none: "Nada salvo ainda", undo: "Desfazer", eraser: "Borracha", guess: "Pip, adivinha!", thinking: "Pip está olhando…", guessFail: "Pip não conseguiu ver. Tente de novo!", mySongs: "Minhas músicas", load: "Abrir" },
    zh: { games: "游戏", sub: "做音乐、漫画、贴纸和画画", music: "音乐工坊", comic: "漫画工坊", sticker: "贴纸工作室", draw: "画板",
      musicD: "点格子，按播放", comicD: "你自己的漫画", stickerD: "设计你的贴纸", drawD: "画一画，Pip 来猜",
      play: "播放", stop: "停止", clear: "清空", random: "给我惊喜", save: "保存", saved: "已保存！", speed: "速度", sound: "声音", piano: "钢琴", bell: "铃铛", synth: "合成器",
      back: "游戏", me: "我", pip: "Pip", chars: "角色", bubble: "对话框", scene: "场景", del: "删除", big: "变大", small: "变小", flip: "翻转",
      bubbleP: "他们说什么？", title: "我的漫画", download: "下载", shape: "形状", color: "颜色", caption: "文字", captionP: "加点文字（可选）",
      mine: "我的贴纸", none: "还没有保存", undo: "撤销", eraser: "橡皮", guess: "Pip，猜一猜！", thinking: "Pip 在看…", guessFail: "Pip 这次没看清，再试一次！", mySongs: "我的歌", load: "打开" }
  };
  let ctx = null, root = null, lang = "en", stopAll = () => {};
  const T = (k) => (L[lang] && L[lang][k]) || L.en[k] || k;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const myAvatar = () => (window.SSSocial ? SSSocial.profile().avatar : null) || { hair: "short", top: "star" };
  const flash = (el, txt) => { el.textContent = txt; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 1800); };
  const ICO = (k) => `<img src="${/zeroorigine\.com$|^localhost$/.test(location.hostname) ? "/img/ico3d/" : "https://starsteps.zeroorigine.com/img/ico3d/"}${k}.webp" alt="" onerror="this.remove()">`;
  /* turn any SVG markup into a PNG and save or share it */
  function svgToPng(svg, w, h, name) {
    return new Promise((res) => {
      const img = new Image(), url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      img.onload = () => {
        const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
        x.drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
        c.toBlob((b) => { if (!b) return res(false); const f = new File([b], name, { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia("(pointer:coarse)").matches) navigator.share({ files: [f] }).catch(() => {});
          else { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); }
          res(true); }, "image/png");
      };
      img.onerror = () => res(false); img.src = url;
    });
  }
  const inner = (markup) => { const m = /<svg[\s\S]*<\/svg>/.exec(markup); return m ? m[0] : ""; };

  const CSS = `
  #sGames{background:radial-gradient(120% 60% at 50% 0%,#4b2bb0 0,#2b1666 55%,#1a0f45 100%)!important;color:#fff}
  .gm{padding:14px 14px 110px;color:#fff}.gm h3{font:800 20px var(--hd,system-ui);margin:4px 0 10px}
  .gmt{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
  .gmc{border:0;border-radius:22px;padding:16px 12px;color:#fff;text-align:left;display:grid;gap:6px;box-shadow:0 10px 24px -8px #0008,inset 0 1px 0 #ffffff55;cursor:pointer;transition:transform .2s cubic-bezier(.3,1.5,.5,1)}
  .gmc:hover{transform:translateY(-3px) scale(1.02)}.gmc:active{transform:scale(.96)}.gmc b{font:800 17px var(--hd,system-ui)}.gmc small{opacity:.9;font-weight:700}.gmc .gi{font-size:40px;line-height:1}
  .gbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}
  .gb{border:0;border-radius:14px;padding:9px 14px;font:800 14px Nunito,system-ui;color:#fff;background:#ffffff26;box-shadow:inset 0 0 0 1px #ffffff33;cursor:pointer}
  .gb.on,.gb.pr{background:#fff;color:#4b2bb0}.gb:active{transform:scale(.95)}.gb[disabled]{opacity:.5}
  .gmsg{min-height:20px;font-weight:900;opacity:0;transition:opacity .3s}.gmsg.on{opacity:1}
  .gpanel{background:#ffffff14;border-radius:20px;padding:12px;box-shadow:inset 0 0 0 1px #ffffff22}
  /* music */
  .seq{display:grid;grid-template-columns:58px repeat(16,1fr);gap:4px;user-select:none;touch-action:none}
  .seq .rl{font:800 11px Nunito;display:flex;align-items:center;opacity:.9}
  .seq .cl{aspect-ratio:1;border-radius:7px;background:#ffffff1c;border:0;padding:0;cursor:pointer;transition:transform .1s}
  .seq .cl.q{box-shadow:inset 0 0 0 1px #ffffff26}.seq .cl.on{background:var(--rc);box-shadow:0 0 12px var(--rc)}.seq .cl.ph{transform:scale(1.15)}.seq .cl.ph:not(.on){background:#ffffff44}
  .seq .cl:nth-child(17n+6),.seq .cl:nth-child(17n+10),.seq .cl:nth-child(17n+14){margin-left:3px}
  @media(max-width:600px){.seq{grid-template-columns:42px repeat(16,1fr);gap:2px}.seq .cl{border-radius:4px}.seq .rl{font-size:9px}}
  /* comic */
  .cstrip{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}@media(max-width:700px){.cstrip{grid-template-columns:1fr}}
  .cpan{position:relative;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 0 0 4px #20163a,0 8px 20px #0006;touch-action:none}
  .cpan.sel{box-shadow:0 0 0 4px #ffd23f,0 8px 20px #0006}.cpan svg{display:block;width:100%;height:auto}
  .cpan .it{cursor:grab}.cpan .it.pick>rect.hl{stroke:#ffd23f;stroke-width:3;stroke-dasharray:6 4;fill:none}
  .pick-row{display:flex;gap:6px;flex-wrap:wrap}.pick-row button{border:0;border-radius:12px;background:#fff;padding:3px;line-height:0;cursor:pointer}.pick-row button svg,.pick-row button span svg{width:46px;height:46px}
  .gin{border:0;border-radius:12px;padding:10px 12px;font:800 15px Nunito;min-width:0;flex:1;color:#20163a}
  /* sticker */
  .stk{display:grid;grid-template-columns:260px 1fr;gap:16px}@media(max-width:700px){.stk{grid-template-columns:1fr}}
  .stkp{display:grid;place-items:center;background:repeating-conic-gradient(#ffffff10 0 25%,transparent 0 50%) 0 0/24px 24px;border-radius:20px;padding:10px}
  .sw{width:34px;height:34px;border-radius:50%;border:3px solid #fff8;cursor:pointer;padding:0}.sw.on{border-color:#fff;transform:scale(1.12)}
  .myst{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:8px}.myst button{border:0;background:#ffffff14;border-radius:14px;padding:4px;line-height:0;cursor:pointer}.myst svg{width:100%;height:auto}
  /* draw */
  .dwrap{position:relative;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 8px 24px #0006;touch-action:none}
  .dwrap canvas{display:block;width:100%;height:auto;cursor:crosshair}
  .pipguess{display:flex;gap:12px;align-items:center;background:#fff;color:#20163a;border-radius:20px;padding:10px 14px;margin-top:10px;min-height:84px}
  .pipguess b{font:800 18px var(--hd,system-ui);display:block}.pipguess p{margin:2px 0 0;font-weight:700}
  .gal{display:flex;gap:8px;overflow:auto;padding:4px 0}.gal img{width:90px;height:68px;object-fit:cover;border-radius:10px;background:#fff;cursor:pointer}
  `;
  function style() { if (document.getElementById("gmCss")) return; const s = document.createElement("style"); s.id = "gmCss"; s.textContent = CSS; document.head.appendChild(s); }

  /* ── home of Games ── */
  const TOOLS = [["music", "#7b4bff", "#3a1ea8", "🎵"], ["comic", "#ff5c8a", "#b0204f", "💬"], ["sticker", "#ffb21e", "#c46a00", "⭐"], ["draw", "#13c2c2", "#0b7a7a", "🎨"]];
  function home() {
    stopAll();
    root.innerHTML = ctx.header("#ff6b3d", "#b0204f", `<div class="tt"><span style="width:54px;height:54px;display:grid;place-items:center">${ICO("trophy")}</span><div><h2>${esc(T("games"))}</h2><small style="font-weight:800;opacity:.95">${esc(T("sub"))}</small></div></div>`) +
      `<div class="gm"><div class="gmt">${TOOLS.map(([k, c1, c2, e]) => `<button class="gmc" data-g="${k}" style="background:linear-gradient(150deg,${c1},${c2})"><span class="gi">${e}</span><b>${esc(T(k))}</b><small>${esc(T(k + "D"))}</small></button>`).join("")}</div></div>`;
    root.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => ({ music, comic, sticker, draw })[b.dataset.g]());
    root.querySelector(".tt img") && (root.querySelector(".tt img").style.cssText = "width:54px;height:54px;object-fit:contain");
  }
  const top = (k, c1, c2) => ctx.header(c1, c2, `<div class="tt"><div><h2>${esc(T(k))}</h2><small style="font-weight:800;opacity:.95">${esc(T(k + "D"))}</small></div></div>`) +
    `<div class="gm"><button class="gb" data-home>‹ ${esc(T("back"))}</button>`;
  const wireHome = () => { const b = root.querySelector("[data-home]"); if (b) b.onclick = home; };

  /* ── Music maker: 8 rows × 16 steps, played with the Web Audio API ── */
  let AC = null;
  const ac = () => { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); return AC; };
  const ROWS = [["C6", 1046.5, "#ff5c8a"], ["A5", 880, "#ff8a3d"], ["G5", 784, "#ffd23f"], ["E5", 659.3, "#34d058"], ["D5", 587.3, "#13c2c2"], ["C5", 523.3, "#3b9bff"], ["Clap", 0, "#b38bff"], ["Drum", 0, "#ffffff"]];
  function tone(f, t, kind) {
    const a = ac(), o = a.createOscillator(), g = a.createGain();
    o.type = kind === "bell" ? "sine" : kind === "synth" ? "sawtooth" : "triangle"; o.frequency.value = f;
    const dur = kind === "bell" ? 0.9 : 0.35, vol = kind === "synth" ? 0.07 : 0.16;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (kind === "bell") { const o2 = a.createOscillator(), g2 = a.createGain(); o2.frequency.value = f * 2.76; g2.gain.setValueAtTime(vol * 0.3, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); o2.connect(g2).connect(a.destination); o2.start(t); o2.stop(t + 0.6); }
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(t, dur, hp, vol) {
    const a = ac(), b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = "highpass"; f.frequency.value = hp;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(g).connect(a.destination); s.start(t);
  }
  function kick(t) { const a = ac(), o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.25); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.32); }
  function music() {
    let grid = ROWS.map(() => Array(16).fill(0)), bpm = 110, inst = "piano", step = 0, timer = null, next = 0;
    const songs = get("ss.songs", []);
    const demo = () => { grid = ROWS.map(() => Array(16).fill(0)); [0, 4, 8, 12].forEach((i) => grid[7][i] = 1); [4, 12].forEach((i) => grid[6][i] = 1); [[5, 0], [3, 2], [2, 4], [3, 6], [4, 8], [3, 10], [5, 12], [1, 14]].forEach(([r, c]) => grid[r][c] = 1); };
    if (!songs.length) demo();
    root.innerHTML = top("music", "#7b4bff", "#3a1ea8") +
      `<div class="gbar"><button class="gb pr" id="mPlay">▶ ${esc(T("play"))}</button><button class="gb" id="mRand">🎲 ${esc(T("random"))}</button><button class="gb" id="mClr">${esc(T("clear"))}</button><button class="gb" id="mSave">💾 ${esc(T("save"))}</button><span class="gmsg" id="mMsg"></span></div>
      <div class="gbar"><label style="font-weight:800">${esc(T("speed"))} <input type="range" id="mBpm" min="70" max="170" value="${bpm}" style="vertical-align:middle"></label>
      <span style="font-weight:800;margin-left:8px">${esc(T("sound"))}:</span>${["piano", "bell", "synth"].map((k) => `<button class="gb${k === inst ? " on" : ""}" data-inst="${k}">${esc(T(k))}</button>`).join("")}</div>
      <div class="gpanel"><div class="seq" id="seq"></div></div>
      <h3 style="margin-top:16px">${esc(T("mySongs"))}</h3><div class="gbar" id="mSongs"></div></div>`;
    wireHome();
    const seq = root.querySelector("#seq");
    const draw = () => { seq.innerHTML = ROWS.map(([n, , c], r) => `<span class="rl">${n === "Clap" ? "👏" : n === "Drum" ? "🥁" : "♪ " + n.replace(/\d/, "")}</span>` + grid[r].map((v, i) => `<button class="cl${v ? " on" : ""}${i % 4 === 0 ? " q" : ""}" data-r="${r}" data-i="${i}" style="--rc:${c}" aria-label="${n} ${i + 1}"></button>`).join("")).join(""); };
    draw();
    let paint = null;
    seq.addEventListener("pointerdown", (e) => { const b = e.target.closest(".cl"); if (!b) return; const r = +b.dataset.r, i = +b.dataset.i; paint = grid[r][i] ? 0 : 1; grid[r][i] = paint; b.classList.toggle("on", !!paint); if (paint) hit(r, ac().currentTime); });
    seq.addEventListener("pointerover", (e) => { if (paint == null || !e.buttons) return; const b = e.target.closest(".cl"); if (!b) return; grid[+b.dataset.r][+b.dataset.i] = paint; b.classList.toggle("on", !!paint); });
    addEventListener("pointerup", () => paint = null);
    function hit(r, t) { if (r === 7) kick(t); else if (r === 6) noise(t, 0.18, 1500, 0.35); else tone(ROWS[r][1], t, inst); }
    function tick() {
      const a = ac(), spb = 60 / bpm / 4;
      while (next < a.currentTime + 0.12) { const s = step; grid.forEach((row, r) => { if (row[s]) hit(r, next); });
        const dl = Math.max(0, (next - a.currentTime) * 1000); setTimeout(() => { seq.querySelectorAll(".ph").forEach((x) => x.classList.remove("ph")); seq.querySelectorAll(`[data-i="${s}"]`).forEach((x) => x.classList.add("ph")); }, dl);
        step = (step + 1) % 16; next += spb; }
    }
    const play = root.querySelector("#mPlay");
    const start = () => { ac(); step = 0; next = ac().currentTime + 0.05; timer = setInterval(tick, 25); play.innerHTML = "■ " + esc(T("stop")); };
    const stop = () => { clearInterval(timer); timer = null; play.innerHTML = "▶ " + esc(T("play")); seq.querySelectorAll(".ph").forEach((x) => x.classList.remove("ph")); };
    stopAll = stop;
    play.onclick = () => timer ? stop() : start();
    root.querySelector("#mBpm").oninput = (e) => bpm = +e.target.value;
    root.querySelectorAll("[data-inst]").forEach((b) => b.onclick = () => { inst = b.dataset.inst; root.querySelectorAll("[data-inst]").forEach((x) => x.classList.toggle("on", x === b)); tone(523.3, ac().currentTime, inst); });
    root.querySelector("#mClr").onclick = () => { grid = ROWS.map(() => Array(16).fill(0)); draw(); };
    root.querySelector("#mRand").onclick = () => {
      grid = ROWS.map(() => Array(16).fill(0)); [0, 8].forEach((i) => grid[7][i] = 1); if (Math.random() < .6) grid[7][10] = 1; [4, 12].forEach((i) => grid[6][i] = 1);
      for (let i = 0; i < 16; i += 2) if (Math.random() < .75) grid[Math.floor(Math.random() * 6)][i] = 1; draw();
    };
    const songsBar = () => { const s = get("ss.songs", []); root.querySelector("#mSongs").innerHTML = s.length ? s.map((x, i) => `<button class="gb" data-song="${i}">♪ ${esc(x.n)}</button>`).join("") : `<span style="opacity:.8;font-weight:700">${esc(T("none"))}</span>`;
      root.querySelectorAll("[data-song]").forEach((b) => b.onclick = () => { const x = get("ss.songs", [])[+b.dataset.song]; if (!x) return; grid = x.g; bpm = x.b; inst = x.s || "piano"; root.querySelector("#mBpm").value = bpm; root.querySelectorAll("[data-inst]").forEach((y) => y.classList.toggle("on", y.dataset.inst === inst)); draw(); }); };
    songsBar();
    root.querySelector("#mSave").onclick = () => { const s = get("ss.songs", []); s.unshift({ n: T("music").split(" ")[0] + " " + (s.length + 1), g: grid, b: bpm, s: inst }); put("ss.songs", s.slice(0, 8)); songsBar(); flash(root.querySelector("#mMsg"), T("saved")); };
  }

  /* ── Comic maker: 3 panels, drag in your avatar, Pip, characters and speech bubbles ── */
  const SCENES = {
    sky: '<rect width="300" height="240" fill="#bfe6ff"/><circle cx="250" cy="45" r="24" fill="#ffd23f"/><ellipse cx="80" cy="50" rx="34" ry="13" fill="#fff"/><ellipse cx="170" cy="70" rx="26" ry="10" fill="#fff"/><rect y="180" width="300" height="60" fill="#5ac46a"/><path d="M0 180q75-20 150 0t150 0v60H0z" fill="#46b057"/>',
    space: '<rect width="300" height="240" fill="#14103a"/>' + Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 73) % 300}" cy="${(i * 41) % 240}" r="${1 + i % 2}" fill="#fff" opacity=".8"/>`).join("") + '<circle cx="240" cy="60" r="28" fill="#f08a3c"/><ellipse cx="240" cy="60" rx="44" ry="9" fill="none" stroke="#ffe0b0" stroke-width="3"/><circle cx="40" cy="210" r="60" fill="#8a8fa8"/>',
    sea: '<rect width="300" height="240" fill="#2a8de0"/><rect width="300" height="90" fill="#8fd8ff"/><path d="M0 90q25-10 50 0t50 0 50 0 50 0 50 0 50 0v10H0z" fill="#fff" opacity=".6"/><ellipse cx="150" cy="235" rx="190" ry="30" fill="#f2d38a"/><circle cx="60" cy="150" r="5" fill="#fff" opacity=".5"/><circle cx="70" cy="130" r="3" fill="#fff" opacity=".5"/>',
    school: '<rect width="300" height="240" fill="#fff3d6"/><rect x="40" y="30" width="220" height="110" rx="6" fill="#1f6b3a" stroke="#c98a4c" stroke-width="8"/><path d="M60 60h80M60 85h120M60 110h60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><rect y="200" width="300" height="40" fill="#c98a4c"/>',
    city: '<rect width="300" height="240" fill="#ffb38a"/><circle cx="60" cy="60" r="26" fill="#ffe08a"/><g fill="#5b4b8a"><rect x="10" y="100" width="50" height="140"/><rect x="70" y="70" width="60" height="170"/><rect x="140" y="120" width="40" height="120"/><rect x="190" y="90" width="55" height="150"/><rect x="250" y="130" width="50" height="110"/></g><g fill="#ffe08a">' + Array.from({ length: 18 }, (_, i) => `<rect x="${20 + (i % 6) * 45}" y="${140 + Math.floor(i / 6) * 25}" width="8" height="10"/>`).join("") + "</g>",
    forest: '<rect width="300" height="240" fill="#d9f4ff"/><rect y="190" width="300" height="50" fill="#4c9a3f"/>' + [20, 80, 150, 220, 270].map((x, i) => `<rect x="${x - 6}" y="${150 - i % 2 * 10}" width="12" height="50" fill="#7a4a24"/><circle cx="${x}" cy="${130 - i % 2 * 10}" r="${32 + i % 3 * 4}" fill="${i % 2 ? "#2e8b3a" : "#3fae4a"}"/>`).join("")
  };
  function bubbleSVG(text, w) {
    const words = String(text || "").slice(0, 80).split(/\s+/), lines = []; let cur = "";
    words.forEach((wd) => { if ((cur + " " + wd).trim().length > 16) { if (cur) lines.push(cur); cur = wd; } else cur = (cur + " " + wd).trim(); }); if (cur) lines.push(cur);
    const h = 18 + lines.length * 17, ww = Math.max(60, Math.min(150, Math.max(...lines.map((l) => l.length), 3) * 8.4 + 20));
    return { w: ww, h: h + 14, svg: `<path d="M8 0h${ww - 16}a8 8 0 0 1 8 8v${h - 16}a8 8 0 0 1-8 8H34l-12 14 2-14H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z" fill="#fff" stroke="#20163a" stroke-width="2.5"/>` +
      lines.map((l, i) => `<text x="${ww / 2}" y="${22 + i * 17}" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="700" font-size="14" fill="#20163a">${esc(l)}</text>`).join("") };
  }
  function comic() {
    const fresh = () => ({ title: T("title"), panels: [0, 1, 2].map((i) => ({ scene: ["sky", "school", "space"][i], items: i === 0 ? [{ k: "me", x: 60, y: 90, s: 110 }, { k: "bub", t: "Hi Pip!", x: 150, y: 30 }] : [] })) });
    let C = get("ss.comic", null) || fresh(), cur = 0, sel = null;
    root.innerHTML = top("comic", "#ff5c8a", "#b0204f") +
      `<div class="gbar"><input class="gin" id="cTitle" maxlength="40" value="${esc(C.title)}" style="max-width:280px"><button class="gb" id="cSave">💾 ${esc(T("save"))}</button><button class="gb" id="cDl">⬇ ${esc(T("download"))}</button><button class="gb" id="cNew">${esc(T("clear"))}</button><span class="gmsg" id="cMsg"></span></div>
      <div class="cstrip" id="cStrip"></div>
      <div class="gpanel" style="margin-top:12px">
       <div class="gbar"><b style="min-width:70px">${esc(T("scene"))}</b><div class="pick-row" id="cScenes"></div></div>
       <div class="gbar"><b style="min-width:70px">${esc(T("me"))} · ${esc(T("pip"))}</b><div class="pick-row" id="cPeople"></div></div>
       <div class="gbar"><b style="min-width:70px">${esc(T("chars"))}</b><div class="pick-row" id="cChars"></div></div>
       <div class="gbar"><b style="min-width:70px">${esc(T("bubble"))}</b><input class="gin" id="cBub" maxlength="80" placeholder="${esc(T("bubbleP"))}"><button class="gb pr" id="cAddB">+</button></div>
       <div class="gbar" id="cSel" hidden><button class="gb" data-act="big">${esc(T("big"))}</button><button class="gb" data-act="small">${esc(T("small"))}</button><button class="gb" data-act="flip">${esc(T("flip"))}</button><button class="gb" data-act="del">🗑 ${esc(T("del"))}</button></div>
      </div></div>`;
    wireHome();
    const itemSVG = (it) => {
      if (it.k === "bub") { const b = bubbleSVG(it.t); return `<g class="it" data-k="bub" transform="translate(${it.x} ${it.y})">${b.svg}<rect class="hl" x="-3" y="-3" width="${b.w + 6}" height="${b.h + 6}" fill="none"/></g>`; }
      const s = it.s || 100, src = it.k === "me" ? SSAvatar.svg(myAvatar(), s) : it.k.startsWith("pip:") ? inner(SSPip.svg(it.k.slice(4), s)) : SSAvatar.svg({ pic: it.k.slice(4) }, s);
      return `<g class="it" transform="translate(${it.x} ${it.y})"><g transform="${it.f ? `translate(${s} 0) scale(-1 1)` : ""}">${src.replace("<svg ", `<svg x="0" y="0" `)}</g><rect class="hl" x="-3" y="-3" width="${s + 6}" height="${s + 6}" fill="none"/></g>`;
    };
    const panelSVG = (p, w) => `<svg viewBox="0 0 300 240" ${w ? `width="${w}" height="${w * 0.8}"` : ""} xmlns="http://www.w3.org/2000/svg">${SCENES[p.scene] || SCENES.sky}${p.items.map(itemSVG).join("")}</svg>`;
    const strip = root.querySelector("#cStrip");
    const render = () => {
      strip.innerHTML = C.panels.map((p, i) => `<div class="cpan${i === cur ? " sel" : ""}" data-p="${i}">${panelSVG(p)}</div>`).join("");
      strip.querySelectorAll(".cpan").forEach((pan, pi) => pan.querySelectorAll(".it").forEach((g, ii) => { if (pi === cur && sel === ii) g.classList.add("pick"); }));
      root.querySelector("#cSel").hidden = sel == null; put("ss.comic", C);
    };
    root.querySelector("#cScenes").innerHTML = Object.keys(SCENES).map((k) => `<button data-sc="${k}"><svg viewBox="0 0 300 240" width="58" height="46">${SCENES[k]}</svg></button>`).join("");
    root.querySelector("#cPeople").innerHTML = `<button data-add="me">${SSAvatar.svg(myAvatar(), 46)}</button>` + ["happy", "cheer", "wow", "love", "cool", "sad", "grumpy", "think"].map((e) => `<button data-add="pip:${e}">${SSPip.svg(e, 46)}</button>`).join("");
    root.querySelector("#cChars").innerHTML = SSAvatar.PICS.map(([id]) => `<button data-add="pic:${id}">${SSAvatar.svg({ pic: id }, 46)}</button>`).join("");
    root.querySelector("#cScenes").onclick = (e) => { const b = e.target.closest("[data-sc]"); if (b) { C.panels[cur].scene = b.dataset.sc; render(); } };
    const add = (it) => { C.panels[cur].items.push(it); sel = C.panels[cur].items.length - 1; render(); };
    root.querySelector("#cPeople").onclick = root.querySelector("#cChars").onclick = (e) => { const b = e.target.closest("[data-add]"); if (b) add({ k: b.dataset.add, x: 90 + Math.random() * 60, y: 90, s: 100 }); };
    root.querySelector("#cAddB").onclick = () => { const v = root.querySelector("#cBub").value.trim(); if (!v) return; add({ k: "bub", t: v, x: 20, y: 14 }); root.querySelector("#cBub").value = ""; };
    root.querySelector("#cSel").onclick = (e) => { const b = e.target.closest("[data-act]"); if (!b || sel == null) return; const its = C.panels[cur].items, it = its[sel];
      if (b.dataset.act === "del") { its.splice(sel, 1); sel = null; } else if (b.dataset.act === "big" && it.k !== "bub") it.s = Math.min(200, (it.s || 100) + 20); else if (b.dataset.act === "small" && it.k !== "bub") it.s = Math.max(40, (it.s || 100) - 20); else if (b.dataset.act === "flip") it.f = !it.f; render(); };
    let drag = null;
    strip.addEventListener("pointerdown", (e) => { const pan = e.target.closest(".cpan"); if (!pan) return; const pi = +pan.dataset.p; const g = e.target.closest(".it");
      if (pi !== cur) { cur = pi; sel = null; } if (g) { const ii = [...pan.querySelectorAll(".it")].indexOf(g); sel = ii; const svg = pan.querySelector("svg"), r = svg.getBoundingClientRect(), k = 300 / r.width, it = C.panels[cur].items[ii];
        drag = { it, ox: (e.clientX - r.left) * k - it.x, oy: (e.clientY - r.top) * k - it.y, r, k }; e.preventDefault(); } else sel = null; render(); });
    addEventListener("pointermove", (e) => { if (!drag) return; drag.it.x = Math.round(Math.max(-60, Math.min(280, (e.clientX - drag.r.left) * drag.k - drag.ox))); drag.it.y = Math.round(Math.max(-60, Math.min(220, (e.clientY - drag.r.top) * drag.k - drag.oy)));
      const g = strip.querySelectorAll(".cpan")[cur].querySelectorAll(".it")[sel]; if (g) g.setAttribute("transform", `translate(${drag.it.x} ${drag.it.y})`); });
    addEventListener("pointerup", () => { if (drag) { drag = null; put("ss.comic", C); } });
    root.querySelector("#cTitle").oninput = (e) => { C.title = e.target.value; put("ss.comic", C); };
    root.querySelector("#cSave").onclick = () => { const all = get("ss.comics", []); all.unshift(JSON.parse(JSON.stringify(C))); put("ss.comics", all.slice(0, 10)); flash(root.querySelector("#cMsg"), T("saved")); };
    root.querySelector("#cNew").onclick = () => { C = fresh(); C.panels.forEach((p) => p.items = []); sel = null; cur = 0; root.querySelector("#cTitle").value = C.title; render(); };
    root.querySelector("#cDl").onclick = () => {
      const W = 960, H = 320 + 70, svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/><text x="${W / 2}" y="44" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="30" fill="#20163a">${esc(C.title)}</text>` +
        C.panels.map((p, i) => `<g transform="translate(${10 + i * 316} 64)"><rect x="-4" y="-4" width="308" height="248" rx="10" fill="#20163a"/>${panelSVG(p).replace("<svg ", '<svg width="300" height="240" ')}</g>`).join("") + "</svg>";
      svgToPng(svg, W * 2, H * 2, "star-steps-comic.png");
    };
    render();
  }

  /* ── Sticker studio ── */
  const SHAPES = { circle: '<circle cx="120" cy="120" r="108"/>', round: '<rect x="14" y="14" width="212" height="212" rx="48"/>', star: '<path d="M120 8l30 66 72 8-54 49 15 71-63-36-63 36 15-71-54-49 72-8z"/>', heart: '<path d="M120 222C40 166 8 120 14 78c6-46 64-60 106-20 42-40 100-26 106 20 6 42-26 88-106 144z"/>', burst: '<path d="' + Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, r = i % 2 ? 92 : 112; return (i ? "L" : "M") + (120 + Math.cos(a) * r).toFixed(1) + " " + (120 + Math.sin(a) * r).toFixed(1); }).join("") + 'Z"/>' };
  const SCOL = ["#7b4bff", "#ff5c8a", "#ffb21e", "#34d058", "#3b9bff", "#13c2c2", "#20163a", "#ffffff"];
  function stickerSVG(s, size) {
    const base = s.base === "me" ? SSAvatar.svg(myAvatar(), 150) : s.base.startsWith("pip:") ? inner(SSPip.svg(s.base.slice(4), 150)) : SSAvatar.svg({ pic: s.base.slice(4) }, 150);
    const cap = s.cap ? `<text x="120" y="${s.shape === "heart" ? 196 : 214}" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="26" fill="#fff" stroke="#20163a" stroke-width="6" paint-order="stroke">${esc(s.cap.slice(0, 14))}</text>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 260 260" width="${size}" height="${size}"><g fill="#fff" stroke="#fff" stroke-width="20" stroke-linejoin="round">${SHAPES[s.shape]}</g><g fill="${s.col}">${SHAPES[s.shape]}</g>` +
      `<g transform="translate(45 ${s.cap ? 30 : 45})">${base.replace("<svg ", '<svg x="0" y="0" ')}</g>${cap}</svg>`;
  }
  function sticker() {
    let S = { base: "pip:cheer", shape: "burst", col: "#7b4bff", cap: "" };
    root.innerHTML = top("sticker", "#ffb21e", "#c46a00") +
      `<div class="stk"><div><div class="stkp" id="sPrev"></div><div class="gbar"><button class="gb pr" id="sSave">💾 ${esc(T("save"))}</button><button class="gb" id="sDl">⬇ ${esc(T("download"))}</button><span class="gmsg" id="sMsg"></span></div></div>
      <div class="gpanel"><div class="gbar"><b style="min-width:70px">${esc(T("me"))} · ${esc(T("pip"))}</b><div class="pick-row" id="sPeople"></div></div>
      <div class="gbar"><b style="min-width:70px">${esc(T("chars"))}</b><div class="pick-row" id="sChars"></div></div>
      <div class="gbar"><b style="min-width:70px">${esc(T("shape"))}</b>${Object.keys(SHAPES).map((k) => `<button class="gb" data-sh="${k}"><svg viewBox="0 0 240 240" width="22" height="22" fill="#fff">${SHAPES[k]}</svg></button>`).join("")}</div>
      <div class="gbar"><b style="min-width:70px">${esc(T("color"))}</b>${SCOL.map((c) => `<button class="sw" data-col="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}</div>
      <div class="gbar"><b style="min-width:70px">${esc(T("caption"))}</b><input class="gin" id="sCap" maxlength="14" placeholder="${esc(T("captionP"))}"></div></div></div>
      <h3 style="margin-top:16px">${esc(T("mine"))}</h3><div class="myst" id="sMine"></div></div>`;
    wireHome();
    root.querySelector("#sPeople").innerHTML = `<button data-b="me">${SSAvatar.svg(myAvatar(), 46)}</button>` + SSPip.EMOTES.map((e) => `<button data-b="pip:${e}">${SSPip.svg(e, 46)}</button>`).join("");
    root.querySelector("#sChars").innerHTML = SSAvatar.PICS.map(([id]) => `<button data-b="pic:${id}">${SSAvatar.svg({ pic: id }, 46)}</button>`).join("");
    const draw = () => { root.querySelector("#sPrev").innerHTML = stickerSVG(S, 230); root.querySelectorAll("[data-sh]").forEach((b) => b.classList.toggle("on", b.dataset.sh === S.shape)); root.querySelectorAll("[data-col]").forEach((b) => b.classList.toggle("on", b.dataset.col === S.col)); };
    const mine = () => { const m = get("ss.stickers", []); root.querySelector("#sMine").innerHTML = m.length ? m.map((x, i) => `<button data-mine="${i}">${stickerSVG(x, 80)}</button>`).join("") : `<span style="opacity:.8;font-weight:700">${esc(T("none"))}</span>`;
      root.querySelectorAll("[data-mine]").forEach((b) => b.onclick = () => { S = { ...get("ss.stickers", [])[+b.dataset.mine] }; root.querySelector("#sCap").value = S.cap || ""; draw(); }); };
    root.querySelector(".stk").onclick = (e) => { const b = e.target.closest("[data-b],[data-sh],[data-col]"); if (!b) return; if (b.dataset.b) S.base = b.dataset.b; if (b.dataset.sh) S.shape = b.dataset.sh; if (b.dataset.col) S.col = b.dataset.col; draw(); };
    root.querySelector("#sCap").oninput = (e) => { S.cap = e.target.value; draw(); };
    root.querySelector("#sSave").onclick = () => { const m = get("ss.stickers", []); m.unshift({ ...S }); put("ss.stickers", m.slice(0, 24)); mine(); flash(root.querySelector("#sMsg"), T("saved")); };
    root.querySelector("#sDl").onclick = () => svgToPng(stickerSVG(S, 512), 512, 512, "star-steps-sticker.png");
    draw(); mine();
  }

  /* ── Drawing pad: draw, then Pip guesses what it is ── */
  const DCOL = ["#20163a", "#ff4e4e", "#ff9a3c", "#ffd23f", "#34d058", "#13c2c2", "#3b82f6", "#7b4bff", "#ff5c8a", "#8a5233"];
  function draw() {
    let col = DCOL[0], size = 10, erase = false, undo = [];
    root.innerHTML = top("draw", "#13c2c2", "#0b7a7a") +
      `<div class="gbar">${DCOL.map((c) => `<button class="sw" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}</div>
      <div class="gbar">${[5, 10, 22].map((s) => `<button class="gb" data-s="${s}"><span style="display:inline-block;width:${s}px;height:${s}px;border-radius:50%;background:#fff;vertical-align:middle"></span></button>`).join("")}
      <button class="gb" id="dEr">🧽 ${esc(T("eraser"))}</button><button class="gb" id="dUn">↶ ${esc(T("undo"))}</button><button class="gb" id="dClr">${esc(T("clear"))}</button><button class="gb" id="dSave">💾 ${esc(T("save"))}</button><button class="gb" id="dDl">⬇ ${esc(T("download"))}</button><span class="gmsg" id="dMsg"></span></div>
      <div class="dwrap"><canvas id="dCan" width="1200" height="800"></canvas></div>
      <div class="gbar" style="margin-top:10px"><button class="gb pr" id="dGuess" style="font-size:16px;padding:12px 20px">✨ ${esc(T("guess"))}</button></div>
      <div class="pipguess" id="dPip">${SSPip.svg("think", 74)}<div><b>${esc(T("guess"))}</b><p>${esc(T("drawD"))}</p></div></div>
      <h3 style="margin-top:16px">${esc(T("mine"))}</h3><div class="gal" id="dGal"></div></div>`;
    wireHome();
    const cv = root.querySelector("#dCan"), x = cv.getContext("2d");
    const blank = () => { x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height); };
    blank();
    const snap = () => { undo.push(x.getImageData(0, 0, cv.width, cv.height)); if (undo.length > 20) undo.shift(); };
    const sync = () => { root.querySelectorAll("[data-c]").forEach((b) => b.classList.toggle("on", !erase && b.dataset.c === col)); root.querySelectorAll("[data-s]").forEach((b) => b.classList.toggle("on", +b.dataset.s === size)); root.querySelector("#dEr").classList.toggle("on", erase); };
    sync();
    root.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => { col = b.dataset.c; erase = false; sync(); });
    root.querySelectorAll("[data-s]").forEach((b) => b.onclick = () => { size = +b.dataset.s; sync(); });
    root.querySelector("#dEr").onclick = () => { erase = !erase; sync(); };
    root.querySelector("#dUn").onclick = () => { const u = undo.pop(); if (u) x.putImageData(u, 0, 0); };
    root.querySelector("#dClr").onclick = () => { snap(); blank(); };
    let last = null;
    const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.addEventListener("pointerdown", (e) => { snap(); last = pt(e); cv.setPointerCapture(e.pointerId); x.beginPath(); x.fillStyle = erase ? "#fff" : col; x.arc(last[0], last[1], size * 1.2 / 2 * 2, 0, 7); x.fill(); });
    cv.addEventListener("pointermove", (e) => { if (!last) return; const p = pt(e); x.strokeStyle = erase ? "#fff" : col; x.lineWidth = size * 2.4 * (erase ? 2 : 1); x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); last = p; });
    ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => cv.addEventListener(ev, () => last = null));
    const gal = () => { const g = get("ss.drawings", []); root.querySelector("#dGal").innerHTML = g.length ? g.map((d, i) => `<img src="${d}" data-d="${i}" alt="">`).join("") : `<span style="opacity:.8;font-weight:700">${esc(T("none"))}</span>`;
      root.querySelectorAll("[data-d]").forEach((im) => im.onclick = () => { const i2 = new Image(); i2.onload = () => { snap(); blank(); x.drawImage(i2, 0, 0, cv.width, cv.height); }; i2.src = get("ss.drawings", [])[+im.dataset.d]; }); };
    gal();
    const small = (w, q) => { const c = document.createElement("canvas"); c.width = w; c.height = Math.round(w * cv.height / cv.width); c.getContext("2d").drawImage(cv, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", q); };
    root.querySelector("#dSave").onclick = () => { const g = get("ss.drawings", []); g.unshift(small(360, 0.7)); while (g.length && !put("ss.drawings", g.slice(0, 8))) g.pop(); gal(); flash(root.querySelector("#dMsg"), T("saved")); };
    root.querySelector("#dDl").onclick = () => cv.toBlob((b) => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "star-steps-drawing.png"; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 500); }, "image/png");
    const pip = root.querySelector("#dPip"), gb = root.querySelector("#dGuess");
    gb.onclick = async () => {
      gb.disabled = true; pip.innerHTML = `${SSPip.svg("think", 74)}<div><b>${esc(T("thinking"))}</b></div>`;
      let r = null;
      try { r = await ctx.api({ action: "draw", image: small(512, 0.8).split(",")[1], lang, name: ctx.name }); } catch (e) {}
      gb.disabled = false;
      if (r && r.ok) pip.innerHTML = `${SSPip.svg(r.mood === "wow" ? "wow" : "cheer", 74)}<div><b>${esc(r.guess)}</b><p>${esc(r.say)}</p></div>`;
      else pip.innerHTML = `${SSPip.svg("sad", 74)}<div><b>${esc(T("guessFail"))}</b></div>`;
    };
  }

  window.SSGames = {
    open(el, c) { ctx = c; root = el; lang = L[c.lang] ? c.lang : "en"; style(); home(); },
    close() { stopAll(); stopAll = () => {}; },
    title() { return T("games"); }
  };
})();
