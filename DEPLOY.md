# Deploying Star Steps

Production: https://starsteps.zeroorigine.com (Cloudflare Worker zo-starsteps; deploys on every push to main).

## Layout (Phase A 2026-09-26, Phase B/C accounts + billing 2026-09-28)
    netlify.toml                [build] publish = "public"
    package.json                dependency @netlify/blobs
    netlify/edge-functions/     visits.ts (counter), stats.ts (read-only totals)
    public/index.html           parent homepage (this repo's root index.html)
    public/play/index.html      the game (built from Advik's artifact 5b068533)
    public/play/grownups.js     parental gate + "For grown-ups" tile
    public/play/grownups.css    hides the kid-facing Super offer, styles the gate
    public/privacy/index.html   privacy page (covers accounts, payments, processors)
    public/terms/index.html     terms (plans, trial, auto-renewal, cancel, refunds)
    public/parents/index.html   parent area SPA: sign up / log in / reset, children, plan + billing, export, delete
    public/js/ss-account.js     shared account + progress sync logic (parent area and game)
    public/play/account-pre.js  runs before the game loads its save: plan in the save = real plan
    public/play/account.js      game layer: server entitlement, save sync, "Who is learning?" picker, plan screen -> parent area
    public/vendor/supabase-2.117.2.js  self-hosted supabase-js UMD
    public/play/app.js          the game script (moved out of index.html so the launch screen paints first)
    public/play/ux.css, ux.js   layout layer (2026-09-30): tabs on every screen size (floating dock above 900px),
                                Today in two columns above 1100px, Path shows one subject at a time,
                                readable small labels
    public/play/fe.js           3D cartoon emoji (2026-09-30, v15): paints every emoji in lessons, games and the done screen
                                with Microsoft Fluent Emoji 3D art from /emoji/<codepoint>.webp. The emoji character stays
                                in the page (pushed out of its box), so answers, reading and screen readers are unchanged.
    public/emoji/               445 Fluent Emoji 3D webp files (MIT, emoji/LICENSE.txt), ~2 MB, served with a 1-year immutable
                                cache header (netlify.toml). Binary, not archived here: rebuild from the npm package
                                @lobehub/fluent-emoji-3d (files named by codepoint, 256px), using the MAP in fe.js, or
                                download from https://starsteps.zeroorigine.com/emoji/<stem>.webp
    public/img/                 pip.webp, app-path.webp, app-lesson.webp (binary, not archived here:
                                download from https://starsteps.zeroorigine.com/img/<name>)
    public/sw.js, manifest.webmanifest (start_url /play/), icons/, .well-known/assetlinks.json

In this repo the files under public/ sit at the root (index.html, play/, privacy/, img/ ...).

## Deploy (since 2026-12-20: Cloudflare, not Netlify)
Production is the Cloudflare Worker `zo-starsteps` (static files + a small script in cf/worker.js).
**Pushing to `main` on GitHub deploys it automatically** (Cloudflare Workers Builds, about 1 minute).
There is no other deploy step. Do NOT run `netlify deploy` any more: Netlify is no longer live.

Rules:
- Every file the site serves must be committed: emoji/, img/, vendor/ and any new binary included.
  A file that is only in your work folder will be missing on the live site.
- File names are case-sensitive on Cloudflare (Netlify was not). Match the case used in the HTML/JS.
- Files never served (excluded in .assetsignore): .github, android, ios, apps, backend, docs, store,
  tools, netlify, cf, *.md.
- Cache headers live in `_headers` (emoji/* = 1 year immutable). Bump the sw.js cache name as before.
- Visit counter: cf/worker.js counts page opens into the Cloudflare D1 database `starsteps-visits`
  (day, country, page only). Totals: /_stats?t=<STATS_TOKEN> (same as before).
- Check a deploy: https://zo-starsteps.cajagdishlade.workers.dev (same build as the live domain).

## v47 (2026-12-20): daily streak + 36 badges, talk to the teacher by voice, printable certificates
- Streak: a finished class marks the day (local date, S.days). Home card shows the flame, this week's 7 days,
  best streak. End card shows "Day N of your streak!".
- Badges (36): first class, 3/7/14/30-day streaks, 25/100/300 stars, 10 questions, 10 videos, all 12 subjects,
  a Private Class, 5 classes per subject (12), each 8-stage Star Class (12). New Badges screen in the dock.
  The end card celebrates new badges with confetti.
- Talk: pink Talk button in the call (browsers with speech recognition: Chrome, Edge, Safari). It listens,
  shows the words live, sends when the child stops, the teacher answers aloud, then listens again.
  Saying "continue" (in the class language) returns to the lesson. Typing still works everywhere.
- Certificate: after the last stage of a Star Class. Drawn on a canvas (2000x1414) with the child's name,
  the 8 stages, stars, date, teacher signature and portrait, gold seal, number. Print (landscape),
  Download PNG, Share. Badges screen lists all earned certificates.
- sw.js starsteps-v48 (v48: certificate fonts load before drawing).

## v46 (2026-12-20): 12 teachers, 8-stage Star Classes, Private Classes on the home screen
- 6 new teachers, one per subject: Ranger Rosa (Animals), Explorer Kai (Earth), Dr. Amara (My Body),
  Professor Raj (History), Ms. Iris (Art & Music), Mr. Theo (Words). Each has avatar, eye colour,
  natural-voice pitch (NV_T), recorded voice (Kokoro) and room. catalog.js SUBJECTS t reassigned.
- Star Classes: 12 classes x 8 stages = 96 stages (was 6 x 5). Lesson source: classes/classes8.js and
  stages45.js in the work folder (not in repo); built into CLASSES in index.html.
- Recorded voices: 1,687 lines in classes/a (1,204 new). a/keys.js lists them.
- Home screen: "Private Classes" card explains the Super perk; Get Super links to /parents/?plan=super_yearly;
  Super members get an "Open a Private Class" button.
- catalog.js rebuilt clean (v45 had the old 84-topic list left in front of the new one).
- sw.js starsteps-v46.

## v45 (2026-12-20): more topics, 5-stage Star Classes, one voice per call, slimmer teachers
- 120 topics per subject (was 84): 1,440 topics x 3 = 4,320 classes. Topic titles are translated in chunks of 42.
- Star Classes: 5 stages each (was 3). New stages 4-5 for all 6, with recorded voices (210 new clips, a/keys.js).
- Voice: when the natural (Piper) voice is on, every line uses it: no recorded clip or device voice mixed in.
  If a line fails twice, the words show without a different voice. The Claude voice retries instead of
  switching to the device voice. Natural voice now also runs for English hand-made classes.
- Teachers: narrower torso and arms (all 6).
- Videos: 912 of 1,440 topics have their own video.
- sw.js starsteps-v45.

## v43-v44 (2026-12-20): Classes page is no longer a phone; one video per topic
- (v44) Classes home keeps the apps, Star Classes, Videos row and dock, but fills the whole screen on
  laptop, iPad and iPhone. The phone frame, notch and fake status bar are gone (the status bar overlapped text).
- Settings > Screen size: Small / Medium / Large (S.size, classes sz-s / sz-l on #pin).
- classes/videos.js adds VTOP[subject][topic index] = [youtube id, title, channel]: 679 of 1,008 topics have
  a checked on-topic video (search + channel allowlist + title match + oEmbed). The teacher plays it after
  the 2nd line. Topics with no good video show none. Rebuild: yt/topics.py then yt/buildv.py (not in repo).
- sw.js starsteps-v44.

## v41 (2026-12-20): Library gets real photos and reasoning pages
- Every one of the 32 books gains 4 pages: "See it for real" (2 real photos), "How do we know?" (1 photo +
  the evidence), "The discovery" (1 photo + the story of who found it out), and a photo credits page.
  1,038 -> 1,166 pages. 128 photos in library/img/*.webp (8.3 MB), all from Wikimedia Commons.
- Licences and authors: tools/library/reasoning_photos.json. Public list: /library/credits.html.
- Rebuild: python3 tools/library/reasoning.py (idempotent; text in tools/library/reasoning_text.py).
- lib.js renders page kinds photo / how / story / credits. sw.js starsteps-v41.

## v40 (2026-12-19): 3 classes per topic, Private Classes, class videos, Nova icon, rooms
- Classes: every topic opens a topic screen with Class 1 (basics), Class 2 (how it works, unlocks after
  Class 1 is passed) and a Private Class (Super only). 1,008 topics x 3 = 3,024 classes.
- Private Class: edge function `classes` v16, lesson `part:3`, checked on the server with my_plan() and the
  caller's bearer token. Not Super -> {ok:false,locked:true}. Secret CLASSES_PRIVATE_OPEN=1 opens it to all.
- Class videos: classes/videos.js (38 YouTube videos, checked by oEmbed). Teacher plays one before the quiz
  (youtube-nocookie embed). Ask box pauses the video. Settings has a Videos On/Off switch. Site only.
- Teacher rooms: one animated background per subject (parts/scenes.js in the classes source).
- Nova icon: animated constellation star (js/nova.js LOGO()).
- Super monthly is $14.99 for new buyers (Stripe price_1UobOBLeCACOzc7T7emHwJ0c). Old $12.99 price stays
  for existing subscribers (prices row super_monthly_live_legacy1299). Yearly unchanged at $89.99.
  Stripe TEST mode price is still $12.99.
- sw.js starsteps-v40.

## v39 (2026-12-19): clearer text + Ask the teacher answers anything about the topic
- Bigger, higher-contrast captions (18px desktop / 16.5px phone, near-black box), slide points, quiz options,
  home labels and dock labels (style#readable at the end of classes/index.html).
- Ask box: quick buttons "Say it simpler", "Tell me more", "Give an example", "Why?" (6 languages), a running
  chat (last 3 turns sent as history), voice input, Resume. Edge function "ask" takes mode, line (the teacher's
  last line) and history; quick buttons work on the last answer if there is one, else the last class line.
  sw.js starsteps-v39.

## v38 (2026-12-19): natural teacher voice on the device (free) + "Ask the teacher"
- classes/voice/v1/: nv-worker.js (Web Worker) + piper_phonemize.{js,wasm,data} (espeak-ng phonemes, from
  @diffusionstudio/piper-wasm 1.0.0, 18 MB) + ort/ (onnxruntime-web 1.18.0 wasm build). Piper voices (MIT,
  rhasspy/piper-voices on Hugging Face) download once per voice (~63 MB) into Cache Storage "ss-voices-v1" and run on
  the child's device: no server, no cost. Voices: en lessac (F) / ryan (M); hi priyamvada (F) / pratham (M);
  es sharvard F/M; fr upmc jessica/pierre; pt_BR faber (male only: Piper has no Brazilian female voice);
  zh huayan (female only: the male Chinese voices need a pinyin phonemizer we do not ship). Each teacher gets a
  small pitch shift (NV_T in the page) so the six sound different. Every line of a call is made ahead in order;
  a line needed right now jumps the queue. The recorded MP3s still play for the English Star Classes.
  Checked 2026-12-19: one line per language transcribed back by Whisper (small) - en, es, fr, pt exact; hi close;
  zh is the weakest. Settings > Teacher voice: Natural / Phone / Off, plus "Download voices now".
- Ask the teacher: a dock button during the call; the child types (or speaks, where the browser has speech
  recognition) a question; edge function action "ask" answers in the class language (max 3 sentences, kid-safe,
  second look by a checker), 40 questions per device per day (CLASSES_ASK_LIMIT). The lesson waits, then repeats
  the line it was on.
- sw.js starsteps-v38: /classes/voice/ is not handled by the service worker and "ss-voices*" caches survive version
  bumps. netlify.toml: /classes/voice/* immutable cache.

## v37 (2026-12-19): Classes as a phone home screen, 1,008 live classes, 6 languages
- classes/index.html is laid out like a kid's phone: 12 subject apps (classes/catalog.js: 1,008 topic titles,
  84 per app), a "Star Classes" widget (the 6 hand-made classes, 18 stages, recorded voices), an "Up next" call,
  a dock (Teachers = contacts, Messages = one class suggestion per teacher per day, Search = any topic, Settings =
  name, age 5-7 / 8-10 / 11-12, language, teacher voice) and one incoming-call banner per visit.
- classes/i18n.js holds every fixed app text in en, hi, es, fr, pt, zh. The English lines the recorded voices say
  must stay word-for-word (all 312 still match a/keys.js; checked 2026-12-19).
- Live classes come from Supabase edge function `classes` (backend/functions/classes/index.ts, project
  eidwmxkkfnrgsiuingtm, verify_jwt off): lesson written in English by Claude, fact-checked, rewritten once if the
  check finds problems, then translated and the translation reviewed; cached in public.class_lessons so each
  lesson is written once and then free for everyone. Topic titles and hand-made classes are translated through
  action "strings" (pre-warmed for all 5 languages on 2026-12-19). Limits: 25 new AI writes per device per day,
  3000 overall (env CLASSES_DAILY_LIMIT / CLASSES_GLOBAL_LIMIT). Model: CLASSES_MODEL (default claude-sonnet-5);
  with the current key only claude-haiku-4-5 answers, so everything runs on Haiku.
- Voice: recorded MP3s for the English hand-made classes; everything else uses the device voice in the chosen
  language (en-US, hi-IN, es-ES, fr-FR, pt-BR, zh-CN), or the Claude voice inside the artifact.
- First visit reads name, language and grade from the game's save (localStorage "starsteps.v2").
- play/classes.js card text updated. sw.js starsteps-v37 (precaches classes/i18n.js and classes/catalog.js).

## v36 (2026-12-19): cartoon teachers back (balanced bodies) + recorded voices that play everywhere
- The real-looking video teachers (v35) were replaced by the textured cartoon teachers at the owner's request;
  head scaled to 0.86 about the chin, bigger hands, slimmer neck, figure framed at 1.28x. classes/v/ removed.
- Voice: classes/a/<key>.mp3 = 289 recorded lines (Kokoro TTS: leo am_michael, byte af_bella, luna af_heart,
  penny bf_emma, fizz bm_george, max am_puck; 48 kbps mono, loudness-normalised, 8.8 MB). key = FNV-1a 32 of
  "<teacher>|<line with ', {name}' removed>" (akey() in the page); a/keys.js lists the keys. Math lines were
  recorded with words (times, divided by, equals, plus). allLines() in the page enumerates every built-in line:
  regenerate the files whenever lesson text changes (lines not in keys.js fall back to the device voice).
- Why: Web Speech was silent on iPhone/iPad (speech not started inside the tap) and on devices whose voices load
  slowly. Now unlockAudio() runs inside the Play tap (silent clip + empty utterance + AudioContext.resume), the
  file plays through one reused <audio> element (plays with the iPhone silent switch on), and if a browser still
  blocks it a "Tap to hear <teacher>" button appears. Device-voice fallback waits for voices and no longer cancels
  after 2.5 s. sw.js starsteps-v36 (audio not precached).

## v35 (2026-12-19): real-looking video teachers
- classes/v/: per teacher <k>.jpg (poster/thumbnail), <k>_talk.mp4 (16 s, speaking with hand gestures) and
  <k>_idle.mp4 (8 s, listening). AI-generated (Cloudinary FLUX stills -> image-to-video), 960x540 H.264, each
  clip played forward then reversed so the loop has no jump. 7.3 MB total, not precached by sw.js.
- classes/index.html: the video tile cross-fades idle -> talk while the teacher speaks (Web Speech onstart/onend),
  talk starts at a random point. The SVG cartoon rig is gone. sw.js starsteps-v35.

## v34 (2026-12-19): tab bar on phones + textured teachers
- ux.css: below 641px the 9-tab bar scrolls sideways (tabs 66px+, labels stay 12px, never overlap); an edge fade
  (.more-l/.more-r, set by play/classes.js) shows more tabs; the current tab is scrolled into view.
- classes/index.html: teachers get texture tiles (fabric weave, wood grain, wall plaster, skin, hair strands;
  PNG data URIs as SVG patterns, ~46 KB) and 3D-style shading (cylinder sleeves, torso light/shadow, forehead and
  nose highlights, rim light, under-hair shadow, desk contact shadow); shorter, wider necks. sw.js starsteps-v34.

## v33 (2026-12-19): Classes with an AI teacher on a video call
- classes/index.html: one self-contained page. 6 classes x 3 stages (AI, Coding, Space, Money, Science Lab,
  Brain Tricks). Press play -> "Calling..." -> an animated cartoon teacher (SVG, arms + hands: wave, explain,
  point at the shared screen, thumbs up, shrug, cheer; mouth moves while speaking) explains with captions and a
  shared screen, then a 3-question quiz (2 right to pass) or a robot-coding level (Coding 1-2). Passing unlocks
  the next stage. Voice = Web Speech (device voice). Progress: localStorage "ssClasses".
  The "make your own class" section needs Claude (artifact runtime) and is hidden on this site.
- play/classes.js: "Classes" tab after Books + "Join a class" Today card. ux.css: .tab-classes styled like .tab-books.
- sw.js starsteps-v33, precaches /classes/ and /play/classes.js.
- Claude artifact twin (with Claude voice + custom classes): https://claude.ai/artifact/YRuBCHn4tQp6jxGcjEorCt
- Deployed 2026-12-19 (deploy 6b26990f4770429f47b61c34) WITHOUT the CLI token, through the Netlify MCP connector:
  stage = deploy/{netlify.toml (publish "public", /emoji/* immutable header), package.json (@netlify/blobs),
  netlify/edge-functions/, public/ = this repo minus apps backend docs tools store android ios DEPLOY.md
  STORE_LAUNCH_KIT.md, plus the 447 binaries this repo does not hold (444 /emoji/*.webp named from fe.js MAP,
  /img/pip.webp app-path.webp app-lesson.webp, /vendor/supabase-2.117.2.js) downloaded from the live site}.
  Result: 8 changed files, 2 edge functions, every sitemap URL 200. Known gap: the old deploy had 3 header
  rules, this one 1 (emoji cache); the other two were not in this repo.

## v23 (2026-10-06): three doors, Books Library, The Edge of Knowing
Home page: "Three ways in" section (Play · Library · Edge of Knowing), nav + footer links, new meta description.
Shared bar for the two new pages: js/doors.css (.ss-doors, .light variant).

### Books Library (/library/)
- library/index.html, lib.css, lib.js: grade shelves (SK..Grade 7+), grade chips, subject select, search,
  "Keep reading" row, 28-book shelf linking to /edge/?book=<id>. Reader: two-page spread >760px, one page on
  phones, 3D leaf turn, swipe/keys/tap zones, A-/A+ text size, read-aloud (Web Speech), quizzes with feedback,
  bookmarks + finished flag in localStorage "ss.lib" (per book: p=page index, done, t, quiz results).
- Pictures: library/art-core.js (helpers + physics + chemistry), art-life.js (life, body, Earth, weather),
  art-world.js (history, inventions, maths, people): 72 scenes, each init(r,v)/draw(c,w,h,t,s,v), 2:1.
  art-space.js = Advik's 25 ART scenes copied from the edge page; books use them as "space:<name>".
  Covers/big spreads render at 2:1 with labels off (data-fit=cover, data-nl=1; label() checks c.__nl).
- Books: library/books/<id>.json (32 books, 27–39 pages each incl. cover/contents/end; 89,956 words).
  Schema + rules: $SP/libtest/BRIEF.md. Validator: node $SP/libtest/validate.mjs <file> (page counts 23–54,
  word budget per grade, scene names, page kinds). Catalog: node $SP/libtest/catalog.mjs -> catalog.json.
  Every book was written by one agent per grade, then fact-checked page by page by a second agent (about 90
  corrections applied; all re-validated).
- Game: play/books.js adds a "Books" tab link (/library/?from=play) and a Today card that remembers the open book.
- Tests: $SP/libtest/lib.mjs (20 checks, 1440 + 390), $SP/libtest/play.mjs (tab + home doors), gallery
  screenshots via libtest/gallery.html.

### The Edge of Knowing (/edge/)
- Built by $SP/edge/build.py from Advik's two artifacts in $SP/edge/src: A.html ("The Edge of Knowing",
  base: 14 Three.js films, quizzes, Numbers/How we know/Deep dive/Key people/Is it real tabs, 28 books,
  gallery, Nova) + B.html ("Before You Were You": 2D stage, two paths of 13 + 8 stops, cosmic calendar,
  five cards, the four "why" ideas, per-stop sounds) spliced in as the "Journey" section (ids prefixed j*,
  CSS scoped under .journey, its own Snd instance, draws only when on screen, pauses the film via window.EdgeFilm).
- Three.js r128 + examples self-hosted in edge/vendor/ (8 files). The film player boots after first paint
  (edgeFilmBoot) so the page shows at once; the preloaded planet textures still take a few seconds of CPU.
- Nova runs offline (notes + calculator): no Claude sampling on the site; hints point to the Library.
- ?book=<id> opens a book on load. Test: $SP/edge/test.mjs (18 checks; NOSHOT=1 skips screenshots, needed
  on software WebGL where frames take seconds; the film canvas renders white there and in hidden tabs).
- Social cards: img/og-library.jpg, img/og-edge.jpg (rendered from the live scenes).
Sitemap: 40 URLs (+ /library/, /edge/). sw.js precaches the library files and catalog; books cache on first open.

## v20 (2026-10-01): path rounds
    public/play/rounds.js   after every step has a crown, the path runs again in rounds (Explorer, Silver, Gold,
                            Diamond, Master; Legendary with Super). Round = 1 + lowest crown in the grade (bonus steps
                            excluded). NEXT, Today's button and "Next step" follow the round. Round banner on the Path.
                            4 round achievements. Nothing new stored. Grade 2 = 174 steps x 5 = 870 lessons; all grades
                            1,262 steps, 6,310 lessons (7,572 with Super). Test: v17/rounds.mjs (10).

## v17 (2026-09-30): read aloud, levels, achievements, sky, chess set, games polish
    public/play/voice.js    read aloud (device voice, Web Speech API, nothing sent anywhere): speaker button on every
                            lesson card; "Auto" (default up to Grade 1) reads each card and each tapped answer;
                            You > Read aloud switches Auto / Tap the speaker (S.readAloud). Test: v15/voicetest.mjs (14)
    public/play/rewards.js  levels from stars (level L needs 25*L*(L-1) stars), 11 more achievements pushed onto BADGES
                            (35 total), Rewards page (level card, wallet, achievements with progress, closest 8 first),
                            Today level strip, lesson-done level bar, one-time level-up celebration (S.levelSeen).
                            Stickers already earned on first run are added silently. Test: v17/rw.mjs (8)
    public/play/chess.js    one drawn chess set (6 SVG pieces, cream and plum) replacing font glyphs in boardHTML();
                            fe.js no longer paints the chess board. Test: v17/chess.mjs (6)
    public/play/sky.js      Your sky as a grid of subject stars (size and glow = the game's strength score), legend,
                            tap a star to open the subject. Test: v17/sky.mjs (7)
    ux.css                  games polish (score chips, Memory card backs and flip, Recall glow, Hanoi pole and discs),
                            no reader text under 12px, done-screen tally boxes, first-visit welcome screen shown as
                            plain HTML from the first paint (html.ss-new, set by the head script) so nothing jumps.
    account.js              signed-in families: "Saved to your family account" instead of "this device only".
    index.html (home)       26 subjects (was "16"): 20 tiles + "Grades 5 and 6 add six more", 3D icons; Advik's
                            parent-managed YouTube/Instagram/Discord in "Built by a kid". The game itself has no links out.

## Launch screen rule (v16, 2026-09-30)
The launch animation is a welcome back, not a toll. It plays on the first open ever and after 30 minutes away
(no tap/key since then, or the page hidden since then). Sooner comebacks (tab switch, reload, reopening the app)
go straight in: a tiny inline script in play/index.html adds html.ss-warm when localStorage ss.seen is under
30 minutes old; ux.css then freezes the splash and ux.js removes it as soon as the app is drawn. ux.js also wraps
the game's comeBack() with the 30-minute check. Never during a lesson. Test: v15/splashtest.mjs (8 checks).

## Path layout (v15, 2026-09-30)
One course bar on top, like the first design: chapter switch (beside the title on screens >=1100px), all grades in
one row (numbers only below 1100px, with the chosen grade's ages under the row), then the subjects as ONE row that
scrolls sideways and sticks under the top bar (arrow buttons on mouse screens, added by ux.js), then the path,
centred at 760px. Only one subject's path shows at a time.

## Rebuilding the game from Advik's artifact
1. Take the artifact body, strip the `[SS-launch] temporary timing probe`, apply the em dash rule.
2. Replace the PRICE table with the live prices (Pro 7.99/59.99, Super 12.99/89.99).
3. Title "Play Star Steps", canonical /play/. In head: `<link rel="stylesheet" href="/play/grownups.css">`,
   `<script src="/js/ss-account.js"></script>`, `<script src="/play/account-pre.js"></script>`.
   Move the game's big inline <script> into public/play/app.js. In its place put the small loader that,
   after the first frame, adds all of these at once (they download together and run in this order):
   /play/app.js, /play/account.js, /play/grownups.js, /play/ux.js, /play/fe.js, /play/voice.js, /play/rewards.js,
   /play/chess.js, /play/sky.js, /play/rounds.js. The head also preloads /play/app.js (fetchpriority low).
   The loader starts only after the browser reports first-contentful-paint (fallback 1.5 s): with a plain
   frame callback Chrome sometimes held the first paint until the 1.46 MB script had run (lab LCP 4.8 s -> 1.6 s).
   Add `<link rel="stylesheet" href="/play/ux.css">` after the grownups.css link.
4. Save as public/play/index.html.

## Installed apps
The homepage sends installed launches (display-mode standalone, iOS navigator.standalone, or an
android-app:// referrer from the Android TWA) straight to /play/. `?stay=1` keeps a grown-up on the
parent page (used by the in-game "For grown-ups" tile).

## Visit counter
- visits.ts runs on /, /index.html, /play, /play/, /play/index.html. One Netlify Blob per open,
  key = UTC day / country / page (home|play) / time+random. No IP, no user agent, no cookie.
- Counted: real page navigations, and cached app opens marked by the service worker with x-ss-open: 1.
  Not counted: precache fetches, bots and scripts (user agent filter), the privacy page.
- Read: /_stats?t=<zo_config STARSTEPS_STATS_TOKEN>&days=30 returns total, play, home, per day and per country.
  Keys written before Phase A have no page part and are counted as play.

## Backend (Phase B/C)
Supabase project `starsteps` (ref eidwmxkkfnrgsiuingtm, ca-central-1, ZeroOrigine org). Source in backend/:
    backend/sql/001_schema.sql        parents, children (max 4), progress (rev), subscriptions, prices, app_config,
                                      stripe_events, email_log; RLS own-family only; RPCs save_progress, my_plan
    backend/sql/002_prices_test.sql   Stripe TEST price ids, portal config, stripe_mode=test
    backend/sql/003_prices_live.sql   Stripe LIVE price ids, live portal config
    backend/sql/004_rls_perf.sql      policies use (select auth.uid())
    backend/sql/t_rls.sql             RLS test suite (needs users rls-a/rls-b@starsteps.test; ends with ROLLBACK_OK)
    backend/functions/billing         checkout (7-day trial once per family, existing subscribers -> portal), portal, sync
    backend/functions/stripe-webhook  signature check (test + live secrets), idempotent via stripe_events, re-reads Stripe, emails
    backend/functions/account         delete account: cancels live subscriptions, then deletes user (cascade)
    backend/functions/_shared/common.ts  copied next to each index.ts at deploy (Management API multipart deploy, verify_jwt off;
                                      the functions check the user token themselves)
Function secrets: STRIPE_SECRET_KEY_TEST, STRIPE_WEBHOOK_SECRET_TEST, STRIPE_SECRET_KEY_LIVE, STRIPE_WEBHOOK_SECRET_LIVE,
RESEND_API_KEY (sending-only, zeroorigine.com), SITE_URL, ALLOWED_ORIGINS.
Mode switch: `update app_config set value='live' where key='stripe_mode'` (webhook ignores events from the other mode).

Stripe: products "Star Steps Pro" / "Star Steps Super" (metadata app=starsteps), lookup keys starsteps_{tier}_{cycle},
USD 7.99 / 59.99 / 12.99 / 89.99. Webhook -> /functions/v1/stripe-webhook. Catalog script is idempotent (reuses products/prices).

Entitlement: my_plan() entitled = tier paid AND status active|trialing|past_due AND period end > now - 3 days.
The device caches the plan (ss.plan) for offline play for up to 14 days.

## Tests (all passing 2026-09-28)
- t_billing.py (47 checks, Stripe test clock: trial -> paid -> cancel -> failed renewal -> deleted, webhook replay/tamper/stale, delete)
- e2e.mjs Playwright on the live domain (45 checks: guest, sign-up, HIBP, email link, children, guest-game claim,
  sync, conflicts both ways, picker, checkout, trial, game unlock, portal, remove child, export, logout, delete)
- swtest.mjs: upgrade from the v7 service worker (which cached other origins) is safe.

## v49 (2026-12-20)
- Classes: 13 subjects × 240 topics (3,120), new Languages subject + Ms. Sofia, Star Classes now 25 stages (9–25 and all Languages stages written live by the lesson server), certificate shows 25 numbered stars.
- Shared: /profile/ (avatar builder, Pip emotes, stats, friends by code), js/pip.js, js/ss-avatar.js, js/ss-social.js, js/ss-streak.js (2-second streak burst). Hooks in Play (bumpStreak) and Classes (finish).
- Pending (needs approval): backend/sql/005_social.sql and classes edge function v17 (10-line lessons, Languages addendum).

## v50 (2026-12-20)
- Classes: new Craft subject (Ms. Mila, 240 topics) and a 25-stage Craft Star Class. 14 subjects, 3,360 topics.
- v51: Classes home: small time in the corner, Google-style search box with live results and voice search.
- v52: avatars redrawn (rosy-cheek kid faces, 15 hairstyles, laughing mouths) + 15 character pictures copied from Nova (Jagdish's own artwork).
- v53 (one combined deploy): Pip emotes redrawn exactly like the game Pip, with stronger animation; 35 avatar characters (15 from Nova + 20 new); face extras; avatar bobs and blinks; streak flame and avatar in the Classes top-right. Server: database social tables applied; classes function v19 (10-line lessons, Languages and Craft rules, fact-check only real mistakes, 3 tries).
- v54: 3D-style app icons (subjects + dock), home effects (pop-in, tilt, shine, breathing icons, drifting stars, tap ripple, glowing search, Up next shimmer); voice search tells the child when it did not hear; friend "Asked!" message stays.
- v55: app icons are now real 3D-rendered pictures (img/ico3d/*.webp, 20 icons, about 240 KB in total), drawn icons kept as backup; no cartoon faces; gentler motion.
- v56: Games app in Classes (Music maker, Comic maker, Sticker studio, Drawing pad with Pip guessing via classes fn v20 action "draw"); Pro and Super plan looks (Pro: black + light bands + copper wide wordmark; Super: lavender + purple handwritten wordmark) on the Classes card and the parents plan cards.

## v57 (2026-12-23)
- Super and Pro wordmarks are now SVG (js/ss-brand.js). The old gradient-clipped text could render blank ("super" missing on the parents page). Hand-lettered "super" writes itself on, then a shine moves along it.
- Animated backgrounds: Super = lavender aurora + glass ribbons + sparkles; Pro = black glass + flowing light bands + light dust.
- Classes app icons: white sticker outline + idle bob / wiggle / hop, joy bounce on hover.

## v58 (2026-12-23)
- 30-second 3D video of what Pro and Super unlock: video/promo.mp4 (1080p), promo720.mp4 (phones), poster.webp. Source: /home/claude/promo/film.html (Three.js, frame-stepped), music.py.
- Pip in the video is built from js/pip.js (same star math, colours, face, hands, feet).
- Shown on /parents/ above the plan cards and in a pop-up from the "Watch what Super does" button on the Classes Super card.
- sw.js leaves /video/ alone (no caching of big range requests).

## v59 (2026-12-23)
- Video is now 37 seconds and adds the two free games (Music maker, Drawing pad). Files: video/pro-super.mp4, pro-super-720.mp4. Source copies in tools/promo/.
- cf/worker.js answers byte ranges for /video/ (Safari needs them).
- To change the video, use a new file name: /video/ is cached for a day.

## v60 (2026-12-23)
- Home page: "Watch the video" button at the top, and the Pro and Super video in the Plans section (#video).

## v61 (2026-12-23)
- New video, video/star-steps.mp4 and star-steps-720.mp4 (replaces pro-super*). Free games first, Pro and Super as optional extras. No prices, no comparing, no trial push.
- Home page shows it right under the top section. Classes: Super card no longer shows prices; the button says "Ask a grown-up".

## v62 (2026-12-23): a video on every class topic, topics in groups
- classes/groups.js: every subject's 240 topics sorted into groups (subject > group > topic).
- classes/videos.js: VTOP now covers all 3,360 topics. 4th field: none = about this topic (2,244), 1 = related (646), 2 = bonus video from the same group (470).
  Only allowlisted channels (tools/classes-videos/trust.txt), a blocked-words list, and YouTube oEmbed (exists + may be embedded).
- Topic screen: 1 Watch, 2 Learn with the teacher. Bonus videos sit below the class. A video already watched is not played again in the lesson.
