/* Star Steps avatars. Two kinds, both drawn here (no photos, nothing about a child's face leaves the device):
   1. A kid face in a round, rosy-cheeked flat style, e.g. {skin:2,hair:"puffs",hc:1,eyes:"happy",mouth:"laugh",glass:"none",hat:"none",top:"tee",tc:3,bg:4}
   2. A character picture (the same 15 drawings as Nova), e.g. {pic:"fox"}
   SSAvatar.svg(cfg, size) draws either; SSAvatar.OPTS lists every choice; SSAvatar.PICS lists the characters. */
(function () {
  "use strict";
  var uid = 0;
  var SKIN = ["#FFE3CF", "#F8CBA8", "#EBB088", "#D39267", "#AF6E45", "#8A5233", "#62391F"];
  var HC = ["#2A1B12", "#5B3A21", "#A0632F", "#F2C14E", "#E8743B", "#B9BEC9", "#7B4BFF", "#3CC6B4", "#FF6F9C"];
  var TC = ["#7B4BFF", "#3B9BFF", "#34C77B", "#FFB21E", "#FF5C8A", "#FF6B3D", "#3CC6B4", "#2B2D6E", "#FFFFFF"];
  var BG = ["#EDE7FF", "#DFF3FF", "#E3F9E8", "#FFF3D6", "#FFE3EC", "#FFE7DC", "#D9FAF8", "#2B2D6E", "#FFD54A"];
  var INK0 = "#2A1B12";
  /* hair: [back layer (behind the head), front layer (on top)] in a 120 box, head centre 60,62 */
  var HAIR = {
    none: ["", ""],
    short: ["", '<path d="M25 58C22 30 40 18 60 18S98 30 95 58C90 46 84 38 74 36C66 44 46 46 34 40C30 46 27 52 25 58Z"/>'],
    spiky: ["", '<path d="M26 56L24 34L34 38L33 22L45 30L50 14L58 28L68 13L72 29L84 20L84 36L96 34L94 56C88 44 78 38 60 38S32 44 26 56Z"/>'],
    side: ["", '<path d="M25 60C20 28 46 16 66 19C86 21 98 36 95 56C82 40 62 34 40 44C34 48 29 53 25 60Z"/>'],
    curly: ["", '<g><circle cx="30" cy="46" r="11"/><circle cx="38" cy="32" r="12"/><circle cx="52" cy="24" r="13"/><circle cx="68" cy="24" r="13"/><circle cx="82" cy="32" r="12"/><circle cx="90" cy="46" r="11"/></g>'],
    afro: ['<circle cx="60" cy="50" r="42"/>', '<path d="M26 56C26 34 42 24 60 24S94 34 94 56C86 46 74 42 60 42S34 46 26 56Z"/>'],
    long: ['<path d="M22 56C20 26 40 16 60 16S100 26 98 56L100 104H20Z"/>', '<path d="M25 60C24 34 40 22 60 22S96 34 95 60C88 44 76 36 60 36S32 44 25 60Z"/>'],
    bob: ['<path d="M22 58C20 28 40 17 60 17S100 28 98 58L96 84H24Z"/>', '<path d="M26 58C26 34 42 24 60 24S94 34 94 58C84 42 70 40 58 40C44 40 34 46 26 58Z"/>'],
    puffs: ['<circle cx="24" cy="30" r="16"/><circle cx="96" cy="30" r="16"/>', '<path d="M26 56C26 34 42 24 60 24S94 34 94 56C86 44 74 40 60 40S34 44 26 56Z"/>'],
    pigtails: ['<ellipse cx="20" cy="64" rx="10" ry="16"/><ellipse cx="100" cy="64" rx="10" ry="16"/>', '<path d="M26 56C26 32 42 22 60 22S94 32 94 56C84 42 72 38 60 38S36 42 26 56Z"/><circle cx="27" cy="52" r="4" fill="#FF5C8A"/><circle cx="93" cy="52" r="4" fill="#FF5C8A"/>'],
    bun: ['<circle cx="60" cy="16" r="14"/>', '<path d="M26 56C26 32 42 24 60 24S94 32 94 56C86 44 74 40 60 40S34 44 26 56Z"/>'],
    buns: ['<circle cx="32" cy="24" r="13"/><circle cx="88" cy="24" r="13"/>', '<path d="M26 56C26 32 42 24 60 24S94 32 94 56C86 44 74 40 60 40S34 44 26 56Z"/>'],
    pony: ['<path d="M88 40C110 44 112 78 98 96C102 76 98 60 86 54Z"/>', '<path d="M26 56C26 32 42 22 60 22S94 32 94 56C84 42 72 38 60 38S36 42 26 56Z"/>'],
    wavy: ['<path d="M22 58C18 26 42 16 60 16S102 26 98 58C102 70 94 78 98 90C88 92 86 80 84 70L36 70C34 80 32 92 22 90C26 78 18 70 22 58Z"/>', '<path d="M26 58C28 32 44 22 60 22S94 32 94 58C88 48 80 40 70 40C64 46 50 46 44 40C36 42 30 50 26 58Z"/>'],
    mohawk: ["", '<path d="M50 40C48 26 52 12 60 8C68 12 72 26 70 40Z"/>']
  };
  var EYES = {
    happy: '<path d="M40 64Q46 56 52 64M68 64Q74 56 80 64" fill="none" stroke="' + INK0 + '" stroke-width="3.6" stroke-linecap="round"/>',
    round: '<circle cx="46" cy="62" r="4.6"/><circle cx="74" cy="62" r="4.6"/><circle cx="47.6" cy="60.4" r="1.5" fill="#fff"/><circle cx="75.6" cy="60.4" r="1.5" fill="#fff"/>',
    big: '<ellipse cx="46" cy="61" rx="6.4" ry="7.4" fill="#fff"/><ellipse cx="74" cy="61" rx="6.4" ry="7.4" fill="#fff"/><circle cx="47" cy="62" r="4"/><circle cx="75" cy="62" r="4"/><circle cx="48.4" cy="60.4" r="1.4" fill="#fff"/><circle cx="76.4" cy="60.4" r="1.4" fill="#fff"/>',
    wink: '<circle cx="46" cy="62" r="4.6"/><circle cx="47.6" cy="60.4" r="1.5" fill="#fff"/><path d="M68 63Q74 57 80 63" fill="none" stroke="' + INK0 + '" stroke-width="3.6" stroke-linecap="round"/>',
    sleepy: '<path d="M40 61Q46 66 52 61M68 61Q74 66 80 61" fill="none" stroke="' + INK0 + '" stroke-width="3.6" stroke-linecap="round"/>',
    star: '<path d="M46 55l2 4.4 4.8.6-3.5 3.3.9 4.7-4.2-2.4-4.2 2.4.9-4.7-3.5-3.3 4.8-.6z M74 55l2 4.4 4.8.6-3.5 3.3.9 4.7-4.2-2.4-4.2 2.4.9-4.7-3.5-3.3 4.8-.6z" fill="#FFB21E"/>'
  };
  var MOUTH = {
    laugh: '<path d="M47 75Q60 75 73 75Q72 92 60 92Q48 92 47 75Z" fill="#8E2036"/><path d="M52 86Q60 82 68 86Q66 91 60 91Q54 91 52 86Z" fill="#FF7E98"/><path d="M49 75.5H71" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    smile: '<path d="M50 77Q60 86 70 77" fill="none" stroke="' + INK0 + '" stroke-width="3.4" stroke-linecap="round"/>',
    grin: '<path d="M48 76Q60 90 72 76Z" fill="#8E2036"/><path d="M50 76.5H70V79H50Z" fill="#fff"/>',
    open: '<ellipse cx="60" cy="81" rx="6" ry="7" fill="#8E2036"/><ellipse cx="60" cy="85" rx="3.6" ry="2.4" fill="#FF7E98"/>',
    tongue: '<path d="M50 76Q60 86 70 76Z" fill="#8E2036"/><path d="M55 81Q60 92 65 81Z" fill="#FF7E98"/>',
    smirk: '<path d="M50 80Q62 84 70 74" fill="none" stroke="' + INK0 + '" stroke-width="3.4" stroke-linecap="round"/>'
  };
  var GLASS = {
    none: "",
    round: '<g fill="#fff" fill-opacity=".25" stroke="' + INK0 + '" stroke-width="2.8"><circle cx="46" cy="62" r="9"/><circle cx="74" cy="62" r="9"/></g><path d="M55 62H65" stroke="' + INK0 + '" stroke-width="2.8"/>',
    square: '<g fill="#fff" fill-opacity=".25" stroke="#7B4BFF" stroke-width="3.2"><rect x="36" y="54" width="20" height="15" rx="4"/><rect x="64" y="54" width="20" height="15" rx="4"/></g><path d="M56 60H64" stroke="#7B4BFF" stroke-width="3.2"/>',
    shades: '<path d="M33 54H87V58Q85 71 74 71Q64 71 63 60H57Q56 71 46 71Q35 71 33 58Z" fill="#20163A"/><path d="M38 58L44 58" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>',
    star: '<g fill="#FF5C8A" fill-opacity=".35" stroke="#FF5C8A" stroke-width="2.6"><path d="M46 51l3.3 7 7.6.9-5.6 5.2 1.5 7.5-6.8-3.8-6.8 3.8 1.5-7.5-5.6-5.2 7.6-.9z"/><path d="M74 51l3.3 7 7.6.9-5.6 5.2 1.5 7.5-6.8-3.8-6.8 3.8 1.5-7.5-5.6-5.2 7.6-.9z"/></g>'
  };
  var HAT = {
    none: "",
    cap: '<path d="M24 50C24 22 96 22 96 50Z" fill="#3B9BFF"/><path d="M60 50H108Q108 57 98 57H60Z" fill="#1559C9"/><circle cx="60" cy="26" r="3.5" fill="#1559C9"/>',
    back: '<path d="M24 50C24 22 96 22 96 50Z" fill="#FF6B5C"/><path d="M12 50H40Q40 57 30 57H18Q12 57 12 50Z" fill="#D9463A"/><rect x="50" y="40" width="20" height="6" rx="3" fill="#fff" opacity=".7"/>',
    beanie: '<path d="M24 52C24 18 96 18 96 52Z" fill="#FF5C8A"/><rect x="21" y="45" width="78" height="11" rx="5" fill="#B0204F"/><circle cx="60" cy="16" r="8" fill="#fff"/>',
    crown: '<path d="M33 44L35 18L48 32L60 14L72 32L85 18L87 44Z" fill="#FFD54A" stroke="#C98A00" stroke-width="2.4" stroke-linejoin="round"/><circle cx="60" cy="31" r="3.6" fill="#FF5C8A"/>',
    phones: '<path d="M22 62C22 14 98 14 98 62" fill="none" stroke="#20163A" stroke-width="6"/><rect x="14" y="54" width="14" height="24" rx="6" fill="#7B4BFF"/><rect x="92" y="54" width="14" height="24" rx="6" fill="#7B4BFF"/>',
    bow: '<path d="M60 26L40 14L40 38Z M60 26L80 14L80 38Z" fill="#FF5C8A"/><circle cx="60" cy="26" r="6" fill="#B0204F"/>',
    wizard: '<path d="M28 46L60 -2L92 46Z" fill="#3D4BC7"/><path d="M22 46H98" stroke="#141A54" stroke-width="7" stroke-linecap="round"/><path d="M58 16l1.8 3.6 4 .5-2.9 2.7.7 3.9-3.6-2-3.6 2 .7-3.9-2.9-2.7 4-.5z" fill="#FFD54A"/>'
  };
  function body(c, kind) {
    var b = '<path d="M20 122C22 102 38 94 60 94S98 102 100 122Z" fill="' + c + '"/>';
    if (kind === "hoodie") return b + '<path d="M44 95Q60 110 76 95" fill="none" stroke="#0003" stroke-width="3.4"/><path d="M53 104V116M67 104V116" stroke="#fff9" stroke-width="2.4" stroke-linecap="round"/>';
    if (kind === "stripes") return b + '<path d="M24 106H96M21 116H99" stroke="#fff" stroke-width="4.5" opacity=".85"/>';
    if (kind === "collar") return b + '<path d="M48 95L60 108L72 95Z" fill="#fff"/>';
    if (kind === "star") return b + '<path d="M60 101l2.8 5.8 6.4.8-4.7 4.4 1.2 6.3-5.7-3.2-5.7 3.2 1.2-6.3-4.7-4.4 6.4-.8z" fill="#FFD54A"/>';
    return b + '<path d="M50 95Q60 102 70 95" fill="none" stroke="#0002" stroke-width="3"/>';
  }
  var TOPS = ["tee", "hoodie", "stripes", "collar", "star"];
  var INK = '#1F1B24';
  var eyes = (x1, x2, y, r = 4.6) => [x1, x2].map((x) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.32}" cy="${y - r * 0.36}" r="${r * 0.34}" fill="#fff"/>`).join('');
  var smile = (cx, cy, w) => `<path d="M${cx - w} ${cy}Q${cx} ${cy + w * 0.9} ${cx + w} ${cy}" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  var cheeks = (x1, x2, y, c = '#FF7A9A') => `<circle cx="${x1}" cy="${y}" r="4.5" fill="${c}" opacity=".45"/><circle cx="${x2}" cy="${y}" r="4.5" fill="${c}" opacity=".45"/>`;
  var dots = (c = '#fff') => [[18, 26, 1.6], [80, 20, 1.3], [86, 70, 1.5], [14, 72, 1.2], [70, 88, 1.1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".75"/>`).join('');
  var starPts = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => { var a = -Math.PI / 2 + (i * Math.PI) / 5, d = i % 2 ? r : R; return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`; }).join(' ');
  var PICS = [
    ['star', 'Star', '#2B2D6E', () => `${dots()}<polygon points="${starPts(50, 54, 35, 16)}" fill="#FFD23F" stroke="#F4A300" stroke-width="3" stroke-linejoin="round"/>${eyes(43, 57, 52, 3.8)}${smile(50, 59, 5)}${cheeks(38, 62, 58)}`],
    ['rocket', 'Rocket', '#7FD3FF', () => `<path d="M42 70Q50 92 58 70Z" fill="#FFB020"/><path d="M38 56L25 73L39 70Z M62 56L75 73L61 70Z" fill="#FF5A5F"/><path d="M50 13C67 27 69 52 62 71H38C31 52 33 27 50 13Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M50 13C55 17 58 21 60.5 26H39.5C42 21 45 17 50 13Z" fill="#FF5A5F"/><circle cx="50" cy="44" r="11" fill="#3B82F6" stroke="${INK}" stroke-width="2.5"/>${eyes(46, 54, 43, 2.4)}${smile(50, 48, 3)}`],
    ['robot', 'Robot', '#34C3A5', () => `<path d="M50 30V19" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="16" r="5" fill="#FF5A5F"/><rect x="17" y="46" width="8" height="15" rx="3" fill="#FF8A3D"/><rect x="75" y="46" width="8" height="15" rx="3" fill="#FF8A3D"/><rect x="24" y="30" width="52" height="46" rx="13" fill="#E8EEF5" stroke="${INK}" stroke-width="3"/><rect x="32" y="41" width="36" height="19" rx="8" fill="#1F2A44"/><circle cx="42" cy="50.5" r="4.2" fill="#5EF0FF"/><circle cx="58" cy="50.5" r="4.2" fill="#5EF0FF"/><rect x="41" y="65" width="18" height="4" rx="2" fill="${INK}"/>`],
    ['octo', 'Octopus', '#8ED8F8', () => `<g stroke="#FF6F86" stroke-width="8" fill="none" stroke-linecap="round"><path d="M32 58q-8 13 1 22"/><path d="M44 62q-3 14 -9 20"/><path d="M56 62q3 14 9 20"/><path d="M68 58q8 13 -1 22"/></g><ellipse cx="50" cy="44" rx="25" ry="23" fill="#FF6F86"/>${eyes(42, 58, 44)}${smile(50, 52, 5)}${cheeks(35, 65, 51, '#fff')}`],
    ['cat', 'Cat', '#FF9F43', () => `<path d="M25 44L28 15L47 31Z M75 44L72 15L53 31Z" fill="#FFF3E2"/><path d="M29 36L30 22L40 31Z M71 36L70 22L60 31Z" fill="#FFB4C2"/><circle cx="50" cy="55" r="27" fill="#FFF3E2"/>${eyes(40, 60, 52)}<path d="M47 59h6l-3 3.5z" fill="#FF7A9A"/><path d="M44 64Q47 68 50 64Q53 68 56 64" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><g stroke="#B7AFA6" stroke-width="1.6"><path d="M18 56h13M19 62l12-2M82 56H69M81 62l-12-2"/></g>`],
    ['dog', 'Puppy', '#FFD166', () => `<ellipse cx="26" cy="50" rx="9" ry="18" transform="rotate(14 26 50)" fill="#7A4E2D"/><ellipse cx="74" cy="50" rx="9" ry="18" transform="rotate(-14 74 50)" fill="#7A4E2D"/><circle cx="50" cy="53" r="26" fill="#C98B5A"/><ellipse cx="50" cy="64" rx="14" ry="11" fill="#F3D3B5"/>${eyes(41, 59, 48)}<ellipse cx="50" cy="58" rx="5.5" ry="4" fill="${INK}"/><path d="M46 68q4 9 8 0z" fill="#FF6B81"/>${smile(50, 63, 6)}`],
    ['dino', 'Dino', '#B8F2E6', () => `<path d="M34 31l5-11 5 11z M45 27l5-12 5 12z M56 31l5-11 5 11z" fill="#2E8B3A"/><rect x="23" y="28" width="54" height="52" rx="25" fill="#4CB944"/><ellipse cx="50" cy="66" rx="19" ry="10" fill="#8FDB7F"/>${eyes(40, 60, 47)}<circle cx="45" cy="60" r="1.6" fill="${INK}"/><circle cx="55" cy="60" r="1.6" fill="${INK}"/><path d="M38 66Q50 78 62 66" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M44 69l2 4 2-3z M52 69l2 3 2-4z" fill="#fff"/>`],
    ['owl', 'Owl', '#6C5CE7', () => `<path d="M27 32l4-14 11 9z M73 32l-4-14-11 9z" fill="#8D6E63"/><ellipse cx="50" cy="56" rx="26" ry="28" fill="#A1887F"/><ellipse cx="50" cy="66" rx="15" ry="16" fill="#D7CCC8"/><path d="M44 62l3 3 3-3 3 3 3-3" stroke="#A1887F" stroke-width="2" fill="none"/><circle cx="40" cy="46" r="10" fill="#fff"/><circle cx="60" cy="46" r="10" fill="#fff"/>${eyes(40, 60, 46, 5)}<path d="M46 54h8l-4 6z" fill="#FFA62B"/>`],
    ['fox', 'Fox', '#FFF1DC', () => `<path d="M23 20L29 46L45 34Z M77 20L71 46L55 34Z" fill="#FF7A1A"/><path d="M28 28L31 41L39 35Z M72 28L69 41L61 35Z" fill="${INK}" opacity=".8"/><path d="M21 42Q50 22 79 42Q73 68 50 82Q27 68 21 42Z" fill="#FF7A1A"/><path d="M21 42Q36 56 50 82Q29 70 21 42Z M79 42Q64 56 50 82Q71 70 79 42Z" fill="#fff"/>${eyes(40, 60, 50)}<circle cx="50" cy="75" r="4" fill="${INK}"/>`],
    ['panda', 'Panda', '#FFC4D6', () => `<circle cx="29" cy="30" r="10" fill="${INK}"/><circle cx="71" cy="30" r="10" fill="${INK}"/><circle cx="50" cy="55" r="29" fill="#fff"/><ellipse cx="39" cy="52" rx="7.5" ry="10" transform="rotate(25 39 52)" fill="${INK}"/><ellipse cx="61" cy="52" rx="7.5" ry="10" transform="rotate(-25 61 52)" fill="${INK}"/><circle cx="40" cy="51" r="3" fill="#fff"/><circle cx="60" cy="51" r="3" fill="#fff"/><ellipse cx="50" cy="63" rx="5" ry="3.5" fill="${INK}"/>${smile(50, 68, 5)}${cheeks(31, 69, 66)}`],
    ['alien', 'Alien', '#1F1B3A', () => `${dots()}<path d="M38 24L32 12M62 24L68 12" stroke="#7CF29C" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="11" r="4" fill="#FFD23F"/><circle cx="68" cy="11" r="4" fill="#FFD23F"/><path d="M50 20C74 20 80 44 74 60C68 76 58 83 50 83C42 83 32 76 26 60C20 44 26 20 50 20Z" fill="#7CF29C"/><ellipse cx="39" cy="51" rx="9" ry="6" transform="rotate(25 39 51)" fill="${INK}"/><ellipse cx="61" cy="51" rx="9" ry="6" transform="rotate(-25 61 51)" fill="${INK}"/><circle cx="41" cy="49" r="2" fill="#fff"/><circle cx="63" cy="49" r="2" fill="#fff"/>${smile(50, 67, 5)}`],
    ['ghost', 'Ghost', '#C9B6FF', () => `<path d="M27 82V47a23 23 0 0 1 46 0V82l-7.7-6-7.6 6-7.7-6-7.7 6-7.6-6Z" fill="#fff"/>${eyes(42, 58, 47)}<ellipse cx="50" cy="58" rx="4" ry="5" fill="${INK}"/>${cheeks(35, 65, 55)}`],
    ['planet', 'Planet', '#0E1A40', () => `${dots()}<ellipse cx="50" cy="53" rx="39" ry="10" transform="rotate(-14 50 53)" fill="none" stroke="#FFE29A" stroke-width="5"/><circle cx="50" cy="50" r="23" fill="#FFB86B"/><path d="M12.2 62.4A39 10 -14 0 0 87.8 43.6" fill="none" stroke="#FFE29A" stroke-width="5"/>${eyes(43, 57, 47, 3.8)}${smile(50, 55, 4.5)}`],
    ['cupcake', 'Cupcake', '#FFD6E8', () => `<path d="M29 56L36 83H64L71 56Z" fill="#4FC3F7"/><path d="M40 57l3 26M50 57v26M60 57l-3 26" stroke="#29A3DA" stroke-width="2"/><path d="M25 58Q22 40 37 38Q41 24 56 28Q73 30 75 46Q79 57 71 58Z" fill="#FF8FB1"/><circle cx="55" cy="22" r="6" fill="#E63946"/><path d="M55 16q2-6 7-7" stroke="#2E8B3A" stroke-width="2" fill="none"/><g fill="#fff"><rect x="34" y="44" width="5" height="2" rx="1" transform="rotate(30 36 45)"/><rect x="58" y="40" width="5" height="2" rx="1" transform="rotate(-20 60 41)"/><rect x="47" y="47" width="5" height="2" rx="1"/></g>${eyes(44, 56, 66, 3.6)}${smile(50, 72, 4)}`],
    ['frog', 'Frog', '#FFF59D', () => `<circle cx="34" cy="38" r="12" fill="#4CAF50"/><circle cx="66" cy="38" r="12" fill="#4CAF50"/><ellipse cx="50" cy="60" rx="31" ry="22" fill="#4CAF50"/><circle cx="34" cy="38" r="7.5" fill="#fff"/><circle cx="66" cy="38" r="7.5" fill="#fff"/>${eyes(34, 66, 39, 4)}<path d="M33 63Q50 78 67 63" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>${cheeks(26, 74, 62)}`],
  ];

  var PBY = {}; PICS.forEach(function (p) { PBY[p[0]] = p; });
  var OPTS = { skin: SKIN, hair: Object.keys(HAIR), hc: HC, eyes: Object.keys(EYES), mouth: Object.keys(MOUTH), glass: Object.keys(GLASS), hat: Object.keys(HAT), top: TOPS, tc: TC, bg: BG };
  function pick(a) { return Math.floor(Math.random() * a.length); }
  function random() {
    var hairs = OPTS.hair.filter(function (h) { return h !== "none" && h !== "mohawk"; });
    return { skin: pick(SKIN), hair: hairs[pick(hairs)], hc: pick(HC.slice(0, 6)), eyes: ["happy", "round", "big"][pick([0, 1, 2])], mouth: ["laugh", "smile", "grin"][pick([0, 1, 2])], glass: "none", hat: "none", top: TOPS[pick(TOPS)], tc: pick(TC), bg: pick(BG) };
  }
  function clean(c) {
    c = c || {}; if (c.pic && PBY[c.pic]) return { pic: c.pic };
    var o = {};
    o.skin = SKIN[c.skin] ? +c.skin : 1; o.hc = HC[c.hc] ? +c.hc : 0; o.tc = TC[c.tc] ? +c.tc : 0; o.bg = BG[c.bg] ? +c.bg : 0;
    o.hair = HAIR[c.hair] ? c.hair : "short"; o.eyes = EYES[c.eyes] ? c.eyes : "happy"; o.mouth = MOUTH[c.mouth] ? c.mouth : "laugh";
    o.glass = GLASS[c.glass] != null ? c.glass : "none"; o.hat = HAT[c.hat] != null ? c.hat : "none"; o.top = TOPS.indexOf(c.top) >= 0 ? c.top : "tee";
    return o;
  }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; function f(x) { return Math.max(0, Math.min(255, Math.round(x * k))); } return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1); }
  function svg(cfg, size) {
    var c = clean(cfg), sz = size || 96, u = "sa" + (++uid);
    if (c.pic) { var p = PBY[c.pic]; return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 100 100" role="img" aria-label="' + p[1] + '"><circle cx="50" cy="50" r="50" fill="' + p[2] + '"/>' + p[3]() + '</svg>'; }
    var sk = SKIN[c.skin], h = HAIR[c.hair], hc = HC[c.hc];
    var hatHides = c.hat === "beanie" || c.hat === "cap" || c.hat === "back" || c.hat === "wizard";
    var front = hatHides ? "" : h[1];
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 120 120" role="img" aria-label="avatar"><defs><clipPath id="' + u + 'c"><circle cx="60" cy="60" r="60"/></clipPath>' +
      '<radialGradient id="' + u + 'f" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="' + shade(sk, 1.05) + '"/><stop offset="1" stop-color="' + shade(sk, .9) + '"/></radialGradient></defs>' +
      '<g clip-path="url(#' + u + 'c)"><rect width="120" height="120" fill="' + BG[c.bg] + '"/>' +
      '<g fill="' + hc + '">' + h[0] + '</g>' + body(TC[c.tc], c.top) +
      '<path d="M52 86H68V97Q60 101 52 97Z" fill="' + shade(sk, .88) + '"/>' +
      '<ellipse cx="25" cy="66" rx="7" ry="9" fill="' + sk + '"/><ellipse cx="95" cy="66" rx="7" ry="9" fill="' + sk + '"/>' +
      '<ellipse cx="25" cy="66" rx="3.5" ry="5" fill="' + shade(sk, .86) + '"/><ellipse cx="95" cy="66" rx="3.5" ry="5" fill="' + shade(sk, .86) + '"/>' +
      '<ellipse cx="60" cy="63" rx="35" ry="33" fill="url(#' + u + 'f)"/>' +
      '<ellipse cx="38" cy="74" rx="8" ry="5.5" fill="#FF6F7F" opacity=".5"/><ellipse cx="82" cy="74" rx="8" ry="5.5" fill="#FF6F7F" opacity=".5"/>' +
      '<g fill="' + hc + '">' + front + '</g>' +
      '<path d="M41 52Q46 49 51 51M69 51Q74 49 79 52" fill="none" stroke="' + shade(hc, .8) + '" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>' +
      '<g fill="' + INK0 + '">' + EYES[c.eyes] + '</g><path d="M58 70Q60 72 62 70" fill="none" stroke="' + shade(sk, .7) + '" stroke-width="2.2" stroke-linecap="round"/>' +
      MOUTH[c.mouth] + GLASS[c.glass] + HAT[c.hat] + '</g></svg>';
  }
  window.SSAvatar = { svg: svg, OPTS: OPTS, random: random, clean: clean, PICS: PICS.map(function (p) { return [p[0], p[1]]; }) };
})();
