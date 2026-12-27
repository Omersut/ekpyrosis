/* EKPYROSIS interface. One idea: words and icons are dust; the one you are on gains weight and settles.
   initUI(ctx) owns every DOM node of the page except the canvas. It never touches three.js or the save format.
   The full contract is in HANDOFF.md. */
import { initGrain } from './grain.js';
const $ = i => document.getElementById(i), cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;

/* ================= words =================
   Own keys start with u_. ctx.t() wins if lang.js defines the same key. */
export const TEXT = {
en: {
u_go: 'Begin', u_newT: 'Your place on the road will be lost. What you have found stays.',
u_n_gfx: 'Chosen for your graphics card. If it runs smoothly, go one step up.', u_n_d0: 'For the story. Blows hurt far less and enemies wait longer.', u_n_d1: 'A fair fight. You will fall a few times.', u_n_d2: 'Every mistake costs.', u_n_shk: 'Only heavy blows move the camera.', u_n_vib: 'Works on gamepads and phones.', u_n_sub: 'This is where they appear.', u_n_sens: 'How fast you look around.',
u_ctlN: 'Pick up another controller and this page follows.', u_pts0: 'No memories waiting.', u_pts1: '{n} memory waiting', u_ptsX: '{n} memories waiting', u_learn: 'Remember', u_none: 'Nothing yet.', u_unk: 'Not found yet',
u_up: 'Get up', u_again: 'Gather', u_tap: 'Press', u_hold: 'Hold', u_mash: 'Press repeatedly', u_ok: 'Confirm', u_space: 'Space', u_credL: '', u_words: 'The words', u_wr: 'Outfit', u_wr_mask: 'Face', u_wr_coat: 'Cloak', u_wr_scarf: 'Scarf', u_wr_horn: 'Horns', u_hr0: 'Whole', u_hr1: 'Broken', u_hr2: 'None', u_ok: 'Done', u_rk: 'Who finished it', u_rk0: 'Nobody yet. Be the first.', u_cnt: '# set out, # made it to the end.', u_opt: 'optional', u_me0: 'Write a name first.', u_wait: 'Writing…', u_sok: 'You are on the list.', u_kills: 'Fallen', u_nb: 'Notes', u_now: 'Now', nb_leaf: 'Leaves', nb_rec: 'Records', nb_ach: 'Deeds', nb_e1: 'An empty page. Walk through the leaves that drift along the road.', n_leaf: 'written in the book', h_parry: 'Turn the blow as it lands', h_art: 'Let your power go', h_tea: 'Drink, and the wound closes', h_lock: 'Keep your eyes on it', h_heavy: 'Strike hard', nb_e2: 'An empty page. Look for the small warm lights off the road.', bl_t2: 'Bells', n_beast: 'Added to the book', o_0: 'The Wanderer', o_0d: 'Ash coat, red cloak. Mask of the Mourner: hits hard, hard to fell.', o_1: 'The Stargazer', o_1d: 'A crooked hat, a long robe. Mask of the Oracle: throws light from afar.', o_2: 'The Oathkeeper', o_2d: 'Winged helm, full plate. Mask of the Mourner: hits hard, hard to fell.', o_3: 'The Thorn King', o_3d: 'Black iron, horns, rags. Mask of the Fool: quick, untouchable.', o_4: 'The Bone Bishop', o_4d: 'Mitre, ribs, a wheel of fingers. Mask of the Oracle: throws light from afar.', u_dm: 'This was a demo. The full game is on its way.', u_ld: 'Leave your name and join those who finished it. Add your e-mail and you will hear from us the day the full game is out.', u_ld2: 'Your name is on the list. Add your e-mail and you will hear from us the day the full game is out.', u_sgn: 'Leave your name', u_sgn2: 'Stay in touch', u_score: 'Score', u_nm: 'Your name', u_sg: 'Sign the list', u_ml: 'E-mail', u_mk: 'Write to me once, when the full game is out. My address is kept only for that and is never shown. I can have it deleted by writing to omersutcom@gmail.com.', u_ms: 'Let me know', u_me1: 'That does not look like an address.', u_me2: 'Tick the box first.', u_me3: 'It could not be saved. Try again.', u_mok: 'Thank you. You will hear from us the day it is out.', u_how: 'How deep will you go in?', u_take: 'Go in', u_beast: 'Creatures', i_rest: 'Rest', i_read: 'Read', i_sit: 'Sit', u_hf: 'How it fights.', u_kl: 'Killed', u_bk: 'Kill a creature to learn who it was.', u_nw: 'New in the book of creatures', u_src: "The voice: Dante, Shakespeare, Byron, Homer, Virgil, Rilke, Coleridge, Kafka, Poe, Marlowe, Nietzsche, the Bible. Uroboros: Descartes. Erysichthon: Ovid and Dante. Amphisbaena: Sophocles. Talos: Marcus Aurelius. Sisyphus: Homer, Milton, Isaiah. Prometheus: Aeschylus. Chorus: Mark, Nietzsche, Dostoevsky. Ares: the Iliad. Answers: Descartes, Shakespeare, Epicurus, Blake, Seneca, Milton, Shelley, Kierkegaard, Ibsen, the Bible. Masks and rest: Epictetus, Plato, Goethe, Pascal, Blake, Tennyson. Fragments: Rig Veda, Enuma Elish, Homer, Heraclitus, Plato, Epicurus, Seneca, Pascal, Bhagavad Gita, Völuspá.", u_srcN: 'Public domain works, some shortened. Turkish wording is our own.', u_wear: 'Wear it', u_w0: 'Up to the ankles. Blows hurt less, enemies take their time.', u_w1: 'Up to the waist. You will fall a few times and get up.', u_w2: 'Up to the neck. No mistake goes unpaid.', u_howN: 'You can change this at any time in the settings.', u_jump: 'Jump. Strike in the air to come down on them', u_next: 'Next target'
},
tr: {
u_go: 'Başla', u_newT: 'Yolda geldiğin yer silinir. Bulduğun şeyler sende kalır.',
u_n_gfx: 'Ekran kartına göre seçildi. Akıcıysa bir kademe yükselt.', u_n_d0: 'Hikâye için. Darbeler çok daha az can yakar, düşmanlar daha uzun bekler.', u_n_d1: 'Dengeli bir dövüş. Birkaç kez düşersin.', u_n_d2: 'Hiçbir hatan karşılıksız kalmaz.', u_n_shk: 'Kamera yalnızca ağır darbelerde sarsılır.', u_n_vib: 'Gamepad ve telefonda çalışır.', u_n_sub: 'Yazılar burada çıkar.', u_n_sens: 'Etrafına ne kadar hızlı baktığın.',
u_ctlN: 'Eline başka bir kumanda alırsan burası da değişir.', u_pts0: 'Bekleyen anı yok.', u_pts1: '{n} anı bekliyor', u_ptsX: '{n} anı bekliyor', u_learn: 'Hatırla', u_none: 'Henüz bir şey yok.', u_unk: 'Henüz bulunmadı',
u_up: 'Kalk', u_again: 'Toparlan', u_tap: 'Bas', u_hold: 'Basılı tut', u_mash: 'Art arda bas', u_ok: 'Onayla', u_space: 'Boşluk', u_credL: '', u_words: 'Sözler', u_wr: 'Kıyafet', u_wr_mask: 'Yüz', u_wr_coat: 'Pelerin', u_wr_scarf: 'Atkı', u_wr_horn: 'Boynuz', u_hr0: 'Tam', u_hr1: 'Kırık', u_hr2: 'Yok', u_ok: 'Tamam', u_rk: 'Bitirenler', u_rk0: 'Henüz kimse yok. İlk sen ol.', u_cnt: '# kişi yola çıktı, # kişi sonunu gördü.', u_opt: 'isteğe bağlı', u_me0: 'Önce bir ad yaz.', u_wait: 'Yazılıyor…', u_sok: 'Listeye girdin.', u_kills: 'Yenilen', u_nb: 'Notlar', u_now: 'Şimdi', nb_leaf: 'Yapraklar', nb_rec: 'Kayıtlar', nb_ach: 'Başarımlar', nb_e1: 'Boş sayfa. Yol boyunca uçuşan yaprakların içinden geç.', n_leaf: 'deftere yazıldı', h_parry: 'Tam vurduğu an savuştur', h_art: 'Gücünü bırak', h_tea: 'İç, yaran kapanır', h_lock: 'Gözünü ondan ayırma', h_heavy: 'Ağır vur', nb_e2: 'Boş sayfa. Yolun dışındaki küçük sıcak ışıkları ara.', bl_t2: 'Çanlar', n_beast: 'Deftere eklendi', o_0: 'Gezgin', o_0d: 'Kül rengi giysi, kızıl pelerin. Ağıtçı maskesi: ağır vurur, zor yıkılır.', o_1: 'Yıldız Büyücüsü', o_1d: 'Eğri şapka, uzun cübbe. Kâhin maskesi: uzaktan ışık fırlatır.', o_2: 'Yeminli Şövalye', o_2d: 'Kanatlı miğfer, tam zırh. Ağıtçı maskesi: ağır vurur, zor yıkılır.', o_3: 'Diken Kral', o_3d: 'Kara demir, boynuz, paçavra. Soytarı maskesi: hızlı, kaçışı uzun.', o_4: 'Kemik Piskopos', o_4d: 'Kaburgalar ve parmaklardan bir çark. Kâhin maskesi: uzaktan ışık fırlatır.', u_dm: 'Bu bir demoydu. Oyunun tamamı yolda.', u_ld: 'Adını bırak, oyunu bitirenlerin arasına yazalım. E-postanı da eklersen oyunun tamamı çıktığı gün sana haber veririz.', u_ld2: 'Adın listede. E-postanı da eklersen oyunun tamamı çıktığı gün sana haber veririz.', u_sgn: 'Adını bırak', u_sgn2: 'Haber ver', u_score: 'Skor', u_nm: 'Adın', u_sg: 'Listeye yaz', u_ml: 'E-posta', u_mk: 'Oyunun tamamı çıkınca bana bir kez yazın. Adresim yalnızca bunun için saklansın, kimseye gösterilmesin. Sildirmek için omersutcom@gmail.com adresine yazabilirim.', u_ms: 'Haber ver', u_me1: 'Bu bir e-posta adresine benzemiyor.', u_me2: 'Önce kutuyu işaretle.', u_me3: 'Kaydedilemedi. Tekrar dene.', u_mok: 'Teşekkürler. Oyun çıktığı gün haberin olacak.', u_how: 'Ne kadar derine gireceksin?', u_take: 'Gir', u_beast: 'Yaratıklar', i_rest: 'Dinlen', i_read: 'Oku', i_sit: 'Otur', u_hf: 'Nasıl dövüşür:', u_kl: 'Öldürülen', u_bk: 'Kim olduğunu öğrenmek için yaratığı öldür.', u_nw: 'Yaratıklar kitabına eklendi', u_src: "Ses: Dante, Shakespeare, Byron, Homeros, Vergilius, Rilke, Coleridge, Kafka, Poe, Marlowe, Nietzsche, Kitabı Mukaddes. Uroboros: Descartes. Erysikhthon: Ovidius ve Dante. Amphisbaina: Sophokles. Talos: Marcus Aurelius. Sisifos: Homeros, Milton, Yeşaya. Prometheus: Aiskhylos. Koro: Markos, Nietzsche, Dostoyevski. Arez: İlyada. Cevaplar: Descartes, Shakespeare, Epikuros, Blake, Seneca, Milton, Shelley, Kierkegaard, Ibsen, Kitabı Mukaddes. Maskeler ve dinlenme: Epiktetos, Platon, Goethe, Pascal, Blake, Tennyson. Parçalar: Rig Veda, Enuma Eliş, Homeros, Herakleitos, Platon, Epikuros, Seneca, Pascal, Bhagavad Gita, Völuspá.", u_srcN: 'Telif süresi dolmuş eserler, bir kısmı kısaltıldı. Türkçeleri bize ait.', u_wear: 'Tak', u_w0: 'Bileklerine kadar. Darbeler az acıtır, düşmanlar acele etmez.', u_w1: 'Beline kadar. Birkaç kez düşer, yine kalkarsın.', u_w2: 'Boynuna kadar. Hiçbir hatan karşılıksız kalmaz.', u_howN: 'Bunu istediğin zaman ayarlardan değiştirebilirsin.', u_jump: 'Zıpla. Havadayken vurursan üstlerine inersin', u_next: 'Sıradaki hedef'
}};
/* everything else is read from the game's own lang.js under these names */
const ALIAS = { new: 'go', found: 'codex', mem: 'path', newQ: 'new', ptsN: 'pts', paused: 'paused', swap: 'rCls', first: 'lockN', who: 'cls', deadT: 'eclipsed', end: 'eEnd', play: 'eAgain', credT: 'credT' };

/* ================= icons =================
   24 grid, 1.75 stroke, butt caps, mitred joins, at most two shapes each. .f = filled part. */
const I = {
heart: '<path class="f" d="M12 20.5L3.6 11.8A4.9 4.9 0 0 1 12 6.6A4.9 4.9 0 0 1 20.400 11.800Z"/>',
foot: '<path class="f" d="M7.500 3.500C11 2 15.500 3.500 16 8C16.300 11 15 12.500 14.800 14.500H8.800C8.800 11 6 8.500 7.500 3.500Z"/><path class="f" d="M9 16.500H14.700C15 19 13.800 21 11.800 21S8.800 19 9 16.500Z"/>',
flask: '<path class="l" d="M6.900 13H17.100L18.600 16.800A2.700 2.700 0 0 1 16 20.500H8A2.700 2.700 0 0 1 5.400 16.800Z"/><path d="M8.500 3.500H15.500M10 3.500V9L5.400 16.800A2.700 2.700 0 0 0 8 20.500H16A2.700 2.700 0 0 0 18.600 16.800L14 9V3.500"/>',
strike: '<path d="M20 4L8.500 15.500"/><path d="M5 12L12 19M8.500 15.500L4.500 19.500"/>',
throw: '<path d="M4 20L15 9M12 5L19 12M15 9L20 4"/><path d="M3 11A9 9 0 0 1 7 5"/>',
heavy: '<path d="M12 2V15.500M6 10L12 16L18 10"/><path d="M3 20.500H21"/>',
parry: '<path d="M4.500 4.500H19.500V11.500C19.500 16 16.500 19 12 21.200C7.500 19 4.500 16 4.500 11.500Z"/>',
roll: '<path d="M19.500 12A7.500 7.500 0 1 1 15.500 5.350"/><path d="M12.500 6.800L16.200 5.700L15.200 2"/>',
jump: '<path d="M3.500 20.500C5 10 9 5 13.500 5C17 5 19 8 20 12.500"/><path d="M16 10.500L20.200 13.200L22 8.600"/>',
lock: '<circle class="f" cx="12" cy="12" r="2"/><path d="M4 8.500V4H8.500M15.500 4H20V8.500M20 15.500V20H15.500M8.500 20H4V15.500"/>',
pause: '<path d="M8.500 5V19M15.500 5V19"/>',
drag: '<path d="M8 7L3 12L8 17M16 7L21 12L16 17"/>',
/* one round thing, one line: carried by it, above it, up it */
stoic: '<circle cx="12" cy="10.700" r="6"/><path d="M1 14.200Q12 21.400 23 14.200"/>', plato: '<circle cx="12" cy="6.500" r="4"/><path d="M1.500 20H22.500"/>', absurd: '<circle cx="10.500" cy="8.600" r="4.500"/><path d="M1.500 20L22.500 7.500"/>',
};
/* the thumbs' own signs: heavier lines, one idea each */
const TI = { strike: '<path d="M20.500 3.500L9 15M20.500 3.500L19.700 7.600L10.400 16.900M20.500 3.500L16.400 4.300L7.100 13.600"/><path d="M5 12.500L11.500 19M7.600 16.400L3.500 20.500"/>', roll: '<path d="M3 17.500H8.500M2 12.500H7"/><path d="M11 18.500C15.500 18.500 19 15.500 19 11.500C19 8 16.500 5.500 13.500 5.500"/><path d="M16.800 2.500L13 5.600L16.600 9"/>', parry: '<path d="M12 3L19.500 5.800V11.500C19.500 16.200 16.400 19.600 12 21.500C7.600 19.600 4.500 16.200 4.500 11.500V5.800Z"/><path d="M8.500 12.200L11.200 14.900L16 9.300"/>', jump: '<path d="M6 13L12 7L18 13M6 18.500L12 12.500L18 18.500"/>', throw: '<path d="M3.500 20.500L14 10"/><path d="M11 5.500C14.500 3 19 3.500 20.500 5C20 8 18.500 11.500 15.800 13.200C15.600 10.500 13.600 8.500 11 8.200Z"/>', lock: '<circle cx="12" cy="12" r="6.500"/><path d="M12 2.500V7M12 17V21.500M2.500 12H7M17 12H21.500"/><circle class="f" cx="12" cy="12" r="1.600"/>', act: '<path d="M8 12.500V5.800A1.600 1.600 0 0 1 11.200 5.800V11M11.200 10.500V4.200A1.600 1.600 0 0 1 14.400 4.200V11M14.400 10.500V6A1.600 1.600 0 0 1 17.600 6V14.500C17.600 18.500 15.300 21 12 21C9 21 7.600 19.600 6 16.600L4.300 13.400A1.500 1.500 0 0 1 6.900 11.900L8 13.500"/>' };
export const icon = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
/* a planet's phase, 0 dark to 1 full: loading, special power and held buttons all use this one shape */
const phase = (f, r = 9) => { f = cl(f); const x = Math.abs(1 - 2 * f) * r, a = 12 - r, b = 12 + r; return f < .01 ? '' : `M12 ${a}A${r} ${r} 0 0 1 12 ${b}A${x.toFixed(2)} ${r} 0 0 ${f < .5 ? 0 : 1} 12 ${a}Z`; };
const planet = id => `<svg class="ic pl" id="${id}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.900"/><path class="f" d=""/></svg>`;

/* ================= input glyphs ================= */
const MOUSE = p => `<svg class="gm" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1.500A7 7 0 0 1 17 8.500V15.500A7 7 0 0 1 3 15.500V8.500A7 7 0 0 1 10 1.500Z"/>${p === 'l' ? '<path class="f" d="M9.200 3.200V10.500H4.700V8.500A5.300 5.300 0 0 1 9.200 3.200Z"/>' : p === 'r' ? '<path class="f" d="M10.800 3.200V10.500H15.300V8.500A5.300 5.300 0 0 0 10.800 3.200Z"/>' : '<path d="M10 5V10"/>'}</svg>`;
const STICK = s => `<svg class="gm sq" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><text x="12" y="16.200">${s}</text></svg>`;
const PSB = { x: '<path d="M7.500 7.500L16.500 16.500M16.500 7.500L7.500 16.500"/>', o: '<circle cx="12" cy="12" r="5"/>', s: '<path d="M7.500 7.500H16.500V16.500H7.500Z"/>', t: '<path d="M12 6.800L17.300 16H6.700Z"/>' };
const PS = s => `<svg class="gm sq ps" viewBox="0 0 24 24" aria-hidden="true"><circle class="d" cx="12" cy="12" r="11"/>${PSB[s]}</svg>`;
const key = s => `<kbd class="${s.length > 1 ? 'w' : ''}">${s}</kbd>`, face = s => `<b class="fc">${s}</b>`, sh = s => `<b class="sh">${s}</b>`;
const PADG = {
  xbox: { strike: sh('RB'), parry: sh('LB'), heavy: sh('RT'), throw: sh('LT'), roll: face('B'), run: STICK('L') + ' / ' + face('B'), tea: face('X'), art: face('Y'), jump: face('A'), act: face('A'), ok: face('A'), back: face('B'), lock: STICK('R'), move: STICK('L'), cam: STICK('R'), pause: sh('☰') },
  ps: { strike: sh('R1'), parry: sh('L1'), heavy: sh('R2'), throw: sh('L2'), roll: PS('o'), run: STICK('L') + ' / ' + PS('o'), tea: PS('s'), art: PS('t'), jump: PS('x'), act: PS('x'), ok: PS('x'), back: PS('o'), lock: STICK('R'), move: STICK('L'), cam: STICK('R'), pause: sh('☰') },
  nin: { strike: sh('R'), parry: sh('L'), heavy: sh('ZR'), throw: sh('ZL'), roll: face('A'), run: STICK('L') + ' / ' + face('A'), tea: face('Y'), art: face('X'), jump: face('B'), act: face('B'), ok: face('B'), back: face('A'), lock: STICK('R'), move: STICK('L'), cam: STICK('R'), pause: sh('+') }
};
const famOf = id => /054c|sony|dual ?s|playstation|ps[345]/i.test(id) ? 'ps' : /057e|nintendo|joy-?con|switch/i.test(id) ? 'nin' : 'xbox';
export const ACTIONS = ['move', 'cam', 'strike', 'heavy', 'throw', 'parry', 'roll', 'jump', 'run', 'tea', 'art', 'lock', 'act', 'pause'];

export function initUI(ctx) {
  const t = k => { const v = ctx.t(k); if (v !== k && v !== undefined) return v; const o = TEXT[ctx.set.lang]?.[k] ?? TEXT.en[k]; if (o !== undefined) return o; return k.startsWith('u_') ? ctx.t(ALIAS[k.slice(2)] || k.slice(2)) : k; };
  const still = matchMedia('(prefers-reduced-motion:reduce)'), B = document.body, ov = $('ov'), oc = $('oc');
  const sfx = (n, v, r) => ctx.sfx?.(n, v, r), cue = (n, o) => ctx.cue?.(n, o);
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  let back = null, screen = '';
  /* everything over the picture is made of the place it is in */
  const GR = initGrain($('gr'), { tr: () => ctx.set.lang === 'tr', mobile: () => inp.dev === 'touch' || innerWidth < 700 }), mat = () => ctx.mat?.() || 'sand', fsz = k => Math.max(18, Math.min(innerHeight * k, innerWidth * k * (B.classList.contains('portrait') ? 1.55 : .62)));
  /* ================= which device is in the hand ================= */
  const inp = { dev: 'kb', fam: 'xbox', mouse: 1, pad: null };
  let pb = [], held = 0, mv = 0, mvT = 0, rep = { d: '', t: 0 };
  function setDevice(d, o = {}) {
    const m = o.mouse ?? inp.mouse, f = o.fam ?? inp.fam; if (inp.dev === d && inp.mouse === m && inp.fam === f) return;
    const was = inp.dev; inp.dev = d; inp.mouse = m; inp.fam = f; B.dataset.dev = d; B.classList.toggle('touch', d === 'touch'); relabel(); if (screen === 'controls') controls(back, { still: 1 }); if (was !== d) ctx.onDevice?.(d);
  }
  function glyph(a) {
    if (inp.dev === 'touch') return a === 'move' ? STICK('') : a === 'cam' ? icon('drag') : a === 'art' ? '<svg class="ic pl" viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>' : a === 'tea' ? icon('flask', 'full') : I[a] ? icon(a) : '';
    if (inp.dev === 'pad') return PADG[inp.fam][a] || '';
    const m = inp.mouse; return { strike: m ? MOUSE('l') : key('J'), heavy: m ? key('Shift') + MOUSE('l') : key('K'), throw: key('G'), parry: m ? MOUSE('r') : key('L'), cam: m ? MOUSE('') : key('← →'), roll: key(t('u_space')), move: key('W A S D'), tea: key('R'), art: key('E'), run: key('Shift'), jump: key('C'), act: key('F'), lock: key('Q'), pause: key('Esc'), ok: key('Enter'), back: key('Esc') }[a] || '';
  }
  const gl = a => `<span class="gl" data-g="${a}" aria-label="${t('u_' + a)}">${glyph(a)}</span>`;
  /* every glyph on screen, open tips and cinematic moments included, is redrawn the moment the device changes */
  function relabel() { document.querySelectorAll('[data-g]').forEach(e => { e.innerHTML = glyph(e.dataset.g); }); }
  const fill = s => String(s).replace(/\{(\w+)\}/g, (m, a) => gl(a));

  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const n = performance.now(); if (n - mvT > 300) mv = 0; mvT = n; mv += Math.abs(e.movementX) + Math.abs(e.movementY); if (mv > 24) setDevice('kb', { mouse: 1 }); wake(); }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') setDevice('touch'); else setDevice('kb', { mouse: 1 }); wake(); }, true);
  addEventListener('keydown', e => { setDevice('kb', { mouse: !open() && /^(Key[JKL]|Arrow)/.test(e.code) ? 0 : inp.mouse }); wake(); }, true);
  if (matchMedia('(pointer:coarse)').matches) setDevice('touch'); B.dataset.dev = inp.dev;

  /* call once a frame. Returns null, or {move, look, down(i), up(i), pad} for the game; menus are driven from here */
  function poll(dt) {
    let g = null; try { g = [...(navigator.getGamepads?.() || [])].find(p => p && p.connected); } catch (e) { }
    if (!g) { pb = []; return null; }
    const b = g.buttons.map(x => x.pressed || x.value > .45), ax = [0, 1, 2, 3].map(i => g.axes[i] || 0), big = Math.max(...ax.map(Math.abs));
    held = big >= .35 ? held + dt : 0; const press = b.some((x, i) => x && !pb[i]);
    if (press || held >= .4) { setDevice('pad', { fam: famOf(g.id) }); wake(); }
    const was = pb, down = i => b[i] && !was[i], up = i => !b[i] && was[i]; pb = b; inp.pad = g;
    if (inp.dev !== 'pad') return null;
    const dz = v => Math.abs(v) < .18 ? 0 : (v - Math.sign(v) * .18) / .82;
    const wasOpen = open(); if (wasOpen) {
      const d = b[13] || ax[1] > .6 ? 'd' : b[12] || ax[1] < -.6 ? 'u' : b[14] || ax[0] < -.6 ? 'l' : b[15] || ax[0] > .6 ? 'r' : '';
      if (d !== rep.d) { rep = { d, t: .42 }; if (d) nav(d); } else if (d && (rep.t -= dt) <= 0) { rep.t = .11; nav(d); }
      if (down(0)) { ctx.wake?.(); nav('a'); } if (down(1)) nav('b');
    }
    return { busy: wasOpen, move: [dz(ax[0]), dz(ax[1])], look: [dz(ax[2]), dz(ax[3])], down, up, pad: g };
  }

  /* ================= screens ================= */
  let idleT = 0, last = null;
  const open = () => !ov.hidden, items = () => [...oc.querySelectorAll('button:not(:disabled)')].filter(b => b.offsetParent);
  const w = s => `<span data-t="${esc(s)}">${esc(s)}</span>`;               /* reserves the heavy width, so focus never moves the layout */
  function show(name, html, c = '', bk = null, o = {}) {
    screen = name; back = bk; oc.style.height = ''; oc.innerHTML = html; ov.className = 's-' + name + ' ' + c + (o.still ? '' : ' in'); ov.hidden = false; ov.scrollTop = 0; B.dataset.screen = name;
    oc.querySelectorAll('.st').forEach((e, i) => e.style.setProperty('--i', i));
    oc.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => { ctx.wake?.(); sfx('ui', .6); acts[b.dataset.do]?.(b); }));
    { let k = $('tbk'); if (!k) { k = document.createElement('button'); k.id = 'tbk'; k.tabIndex = -1; k.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>'; k.addEventListener('click', () => { sfx('ui', .6); const f = back; f && f(); }); document.body.append(k); } k.setAttribute('aria-label', t('u_back')); k.classList.toggle('on', !!bk && name !== 'menu' && name !== 'end'); }
    dress(); if (inp.dev !== 'touch') focus(typeof o.focus === 'string' ? oc.querySelector(o.focus) : null);
  }
  /* the words are type again, not grains: dress() has nothing left to do */
  function dress() {
  }
  let acts = {};
  /* the phone's own back key: a page closes, a run pauses, and only the first page lets the game go */
  window.__back = () => { if (screen === 'menu' || !window.__h?.ready) return false; if (open()) { if (back) { sfx('ui', .6); back(); } return true; } if (cineOn) { ctx.do.skip(); return true; } ctx.do.pause(); return true; };
  function close() { $('tbk')?.classList.remove('on'); if (ov.hidden) return; ov.hidden = true; screen = ''; delete B.dataset.screen; document.activeElement?.blur?.(); }
  function focus(e) { (e || oc.querySelector('.first') || items()[0])?.focus({ preventScroll: true }); }
  /* only a mouse that really moves takes the focus; a page opening under a resting cursor does not */
  oc.addEventListener('pointermove', e => { const b = e.pointerType === 'mouse' && (e.movementX || e.movementY) && e.target.closest('button:not(:disabled)'); if (b && document.activeElement !== b) { whMouse = 1; b.focus({ preventScroll: true }); whMouse = 0; } });
  oc.addEventListener('focusin', e => { if (e.target !== last && last) sfx('pick', .16); last = e.target; });
  function nav(a) {
    if (!open()) return false; const L = items(), e = document.activeElement, i = L.indexOf(e);
    if (screen === 'nb' && (a === 'l' || a === 'r')) { nbTurn?.(a === 'r' ? 1 : -1); return true; }
    if (a === 'b') { if (back) { sfx('ui', .5, .8); back(); } return true; }
    if (i < 0) { focus(); return true; }
    if (a === 'a') { e.click(); return true; }
    if ((a === 'l' || a === 'r') && e.dataset.s) { change(e.dataset.s, a === 'l' ? -1 : 1); return true; }
    const r = e.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let b = null, bd = 1e9;
    for (const o of L) { if (o === e) continue; const q = o.getBoundingClientRect(), dx = q.left + q.width / 2 - cx, dy = q.top + q.height / 2 - cy, m = a === 'd' ? dy : a === 'u' ? -dy : a === 'r' ? dx : -dx, s = a === 'd' || a === 'u' ? Math.abs(dx) : Math.abs(dy); if (m > 6) { const d = m + s * 2; if (d < bd) { bd = d; b = o; } } }
    if (!b && screen === 'menu') b = L[(i + (a === 'd' || a === 'r' ? 1 : L.length - 1)) % L.length]; if (screen === 'pause') b = L[(i + (a === 'r' || a === 'd' ? 1 : L.length - 1)) % L.length];
    if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } return true;
  }
  /* returns true when the interface used the key */
  function onKey(e) {
    if (!open()) return false; const c = e.code, d = { ArrowDown: 'd', KeyS: 'd', ArrowUp: 'u', KeyW: 'u', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' }[c];
    if (c === 'Tab') return true; if (d) nav(d); else if (c === 'Escape' || c === 'Backspace') { if (!e.repeat) nav('b'); } else if (c === 'Enter' || c === 'Space') { if (e.repeat) { e.preventDefault(); return true; } if (document.activeElement?.tagName === 'BUTTON') return true; nav('a'); } else return true;
    e.preventDefault(); return true;
  }
  /* after 18 s without input the menu words leave and only the shot remains */
  function wake() { idleT = 0; if (B.classList.contains('far')) { B.classList.remove('far'); cue('menu.idle'); } if ($('ttl')?.classList.contains('arr') && performance.now() - arrT > 250) $('ttl').classList.remove('arr'); if (cineOn) skT = 3; }
  const bt = (d, s, c = '') => `<button class="wd ${c}" data-do="${d}">${w(s)}</button>`;
  const foot = (x = '') => `<div class="ft st">${bt('back', t('u_back'), 'sm')}${x}</div>`;

  /* ---- main menu: EKPYR, the sun, SIS. The O is empty; the real sun of the scene belongs inside it ---- */
  const TITLE = `<h1 id="ttl" aria-label="Ekpyrosis"><span aria-hidden="true">${[...'EKPYR'].map((c, i) => `<i style="--d:${4 - i}">${c}</i>`).join('')}</span><svg id="sun" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46.500"/></svg><span aria-hidden="true">${[...'SIS'].map((c, i) => `<i style="--d:${i}">${c}</i>`).join('')}</span></h1>`;
  let arrived = 1, arrT = 0, leaving = 0;
  function sunAt() { const r = $('sun')?.getBoundingClientRect(); return r && r.width ? { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight, r: r.width / 2 / innerHeight } : null; }
  function menu(o = {}) {
    const s = ctx.save, h = s.story && s.chk >= 0; leaving = 0; acts = {
      cont: () => leave(ctx.do.resume), go: () => h ? askNew() : askHow(menu), wear: () => wear(menu), set: () => settings(menu), bst: () => beasts(null), nb: () => codex(menu), sgn: () => signCard()
    };
    const pd = PEND.get(), K_ = ctx.do.known(), mb = (d, k, c = '', n = '') => `<button class="wd ${c}" data-do="${d}"><span>${esc(t(k))}</span>${n ? `<small>${n}</small>` : ''}</button>`;
    show('menu', `<canvas id="mfx" aria-hidden="true"></canvas>${TITLE}<nav class="mn">${h ? mb('cont', 'u_cont', 'first') : ''}${mb('go', h ? 'u_new' : 'u_go', h ? '' : 'first')}${pd && !pd.done ? mb('sgn', pd.sg ? 'u_sgn2' : 'u_sgn') : ''}${mb('wear', 'u_wr')}${mb('bst', 'u_beast', '', `${K_.filter(x => x[1]).length}/${K_.length}`)}${mb('nb', 'u_nb', '', `${(s.leaf || []).length}/${ctx.leaves().length}`)}${mb('set', 'u_set')}</nav><aside class="rk st" aria-label="${t('u_rk')}"><h3>${t('u_rk')}</h3><ol class="lbd"></ol><p class="rk0">${t('u_rk0')}</p><p class="rkn" hidden></p></aside>`, '', null, { still: arrived }); wheelOn();
    if (!arrived && !still.matches) { arrived = 1; arrT = performance.now(); $('ttl').classList.add('arr'); setTimeout(() => $('ttl')?.classList.remove('arr'), 3600); cue('menu.arrive', { sun: sunAt() }); } else cue('menu.idle', { sun: sunAt() });
    ranks(oc.querySelector('.rk'), 5);
  }
  /* the sky wheel. Keys and the mouse wheel turn it; a hand that only hovers moves the sword */
  const screen_ = window.screen;
  let whA = 0, whV = 0, whS = 0, whN = 0, whMouse = 0, whT = 0; const md = { sun: 0, eye: 0, pap: 0, red: 0, gear: 0 };
  const EYE = Array.from({ length: 17 }, (_, i) => ({ x: (i * .618) % 1, y: .5 + .24 * ((i * .37) % 1), s: 1.2 + 2.6 * ((i * .73) % 1), p: i * 1.7 })), PAP = Array.from({ length: 22 }, (_, i) => ({ x: (i * .618) % 1, y: (i * .417) % 1, v: .02 + .03 * ((i * .31) % 1), s: 9 + 15 * ((i * .77) % 1), r: i }));
  function wheelOn() {
    const it = [...oc.querySelectorAll('.mn .wd')], nv = oc.querySelector('.mn'), id = ++whN, c = $('mfx'), x = c.getContext('2d'), P = Math.PI; let t0 = performance.now(), T = 0;
    whS = whA = Math.max(0, it.findIndex(e => e.classList.contains('first'))); whV = 0;
    it.forEach((e, i) => { e.addEventListener('focus', () => { if (!whMouse) whS = i; }); });
    const step = n => {
      if (id !== whN || screen !== 'menu' || !c.isConnected) return; requestAnimationFrame(step); const dt = Math.min(.04, Math.max(0, (n - t0) / 1000)); t0 = n; T += dt;
      const W = innerWidth, H = innerHeight, po = H > W, D = Math.min(1.5, devicePixelRatio || 1); if (c.width !== (W * D | 0) || c.height !== (H * D | 0)) { c.width = W * D | 0; c.height = H * D | 0; }
      whV += (95 * (whS - whA) - 15 * whV) * dt; whA += whV * dt;
      const R = po ? W * 1.02 : Math.max(W * .42, H * .62), cx = (po ? W * .44 : Math.max(W * .262, H * .40)) + R, cy = H * .60, n1 = it.length - 1, mid = n1 / 2, wc = mid + (whA - mid) * .42, st = Math.min(12.5 * P / 180, Math.asin(Math.min(.95, H * .285 / R)) / Math.max(1, n1 - mid * .58)), fi = it.indexOf(document.activeElement);
      nv.style.setProperty('--cx', cx + 'px'); nv.style.setProperty('--cy', cy + 'px'); nv.style.setProperty('--r', R + 'px');
      it.forEach((e, i) => { const d = i - wc, q = Math.abs(i - whA); e.style.setProperty('--a', -d * st + 'rad'); e.classList.toggle('cur_', i === whS); e.style.setProperty('--k', r3(1.18 - Math.min(1, q) * .34)); e.style.setProperty('--o', r3(Math.max(.34, 1 - q * .20))); });
      const k = (it[fi >= 0 ? fi : whS] || it[0]).dataset.do, w = { sun: k === 'go' || k === 'cont', eye: k === 'bst', pap: k === 'nb', red: k === 'wear', gear: k === 'set' }; for (const m in md) md[m] += ((w[m] ? 1 : 0) - md[m]) * Math.min(1, dt * 3.2);
      x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      /* the O takes fire */
      const s = $('sun').getBoundingClientRect(), ux = s.left + s.width / 2, uy = s.top + s.height / 2, ur = s.width / 2;
      if (md.sun > .01) { x.globalCompositeOperation = 'lighter'; const g = x.createRadialGradient(ux, uy, ur * .2, ux, uy, ur * 4.6); g.addColorStop(0, `rgba(255,140,50,${.85 * md.sun})`); g.addColorStop(.2, `rgba(255,95,25,${.5 * md.sun})`); g.addColorStop(1, 'rgba(255,60,10,0)'); x.fillStyle = g; x.beginPath(); x.arc(ux, uy, ur * 4.6, 0, 7); x.fill();
        for (let i = 0; i < 46; i++) { const an = i / 46 * 6.283 + T * .05, l = ur * (1.12 + .5 * Math.abs(Math.sin(i * 2.3 + T * 1.4)) * md.sun); x.strokeStyle = `rgba(255,${150 + i % 5 * 18},80,${.5 * md.sun})`; x.lineWidth = 1.2; x.beginPath(); x.moveTo(ux + Math.cos(an) * ur * 1.03, uy + Math.sin(an) * ur * 1.03); x.lineTo(ux + Math.cos(an + .05) * l, uy + Math.sin(an + .05) * l); x.stroke(); } x.globalCompositeOperation = 'source-over'; }
      /* the wheel: rings, ticks, and the coal that runs to where you stopped */
      x.save(); x.translate(cx, cy); const sa = -(whA - wc) * st, ro = whA * st + T * .012 * (1 + 14 * md.gear); x.strokeStyle = 'rgba(234,223,202,.20)'; x.lineWidth = 1; for (const q of [R - 15, R * .93, R * 1.62]) { x.beginPath(); x.arc(0, 0, q, P * .62, P * 1.42); x.stroke(); }
      for (let i = 0; i < 180; i++) { const an = i * P / 90 + ro, m = ((an % 6.2832) + 6.2832) % 6.2832; if (m < 1.95 || m > 4.45) continue; const b = i % 15 === 0, l = b ? 15 : i % 5 === 0 ? 9 : 4, ne = Math.max(0, 1 - Math.abs(m - P - sa) * 7); x.strokeStyle = `rgba(${234 + 21 * ne | 0},${223 - 60 * ne | 0},${202 - 120 * ne | 0},${.22 + .7 * ne})`; x.lineWidth = b ? 1.8 : 1; x.beginPath(); x.moveTo(Math.cos(an) * (R * .93 - l), Math.sin(an) * (R * .93 - l)); x.lineTo(Math.cos(an) * R * .93, Math.sin(an) * R * .93); x.stroke(); }
      const o9 = (ro * .35) % .31; for (let i = 0; i < 9; i++) { const an = 2.05 + i * .31 - o9, q = R * 1.62; x.fillStyle = 'rgba(255,196,124,.55)'; x.beginPath(); x.arc(Math.cos(an) * q, Math.sin(an) * q, i % 3 ? 1.6 : 3, 0, 7); x.fill(); }
      x.save(); x.rotate(sa); const sp = Math.min(1, Math.abs(whV) * .22), g2 = x.createRadialGradient(-R + 15, 0, 0, -R + 15, 0, 26 + 30 * sp); g2.addColorStop(0, 'rgba(255,214,150,.95)'); g2.addColorStop(.2, 'rgba(255,122,44,.6)'); g2.addColorStop(1, 'rgba(255,90,20,0)'); x.fillStyle = g2; x.beginPath(); x.arc(-R + 15, 0, 60, 0, 7); x.fill(); const tl = Math.max(-.5, Math.min(.5, whV * .10)); x.strokeStyle = `rgba(255,150,70,${.35 + .6 * sp})`; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, R - 15, P - Math.max(0, tl) - .03, P - Math.min(0, tl) + .03); x.stroke(); x.restore(); x.restore();
      /* something is looking */
      if (md.eye > .01) for (const e of EYE) { const b = Math.min(1, Math.max(0, Math.sin(T * .55 + e.p) * 3 + 1.6)) * (Math.sin(T * 1.9 + e.p * 3) > -.97 ? 1 : .05) * md.eye, X = W * (e.x < .5 ? .34 + .6 * e.x : .82 + .34 * (e.x - .5)), Y = H * e.y, z = 1.7 * e.s * H / 700; for (const o of [-1, 1]) { x.fillStyle = `rgba(255,${120 + 60 * e.x | 0},60,${.9 * b})`; x.beginPath(); x.ellipse(X + o * z * 2.6, Y, z, z * .5 * b, o * .22, 0, 7); x.fill(); x.fillStyle = `rgba(255,90,20,${.10 * b})`; x.beginPath(); x.arc(X + o * z * 2.6, Y, z * 3.4, 0, 7); x.fill(); } }
      /* pages looking for whoever wrote them */
      if (md.pap > .01) for (const e of PAP) { e.x -= e.v * dt * 1.5; if (e.x < -.05) e.x = 1.05; x.save(); x.translate(W * e.x, H * (e.y + .05 * Math.sin(T * .8 + e.r))); x.rotate(e.r + T * .4); x.scale(1, .35 + .65 * Math.abs(Math.cos(T * .9 + e.r))); x.fillStyle = `rgba(222,203,164,${.62 * md.pap})`; x.fillRect(-e.s * .36, -e.s * .5, e.s * .72, e.s); x.fillStyle = `rgba(60,34,18,${.5 * md.pap})`; for (let q = 0; q < 4; q++) x.fillRect(-e.s * .24, -e.s * .30 + q * e.s * .17, e.s * (.48 - .1 * (q % 2)), 1); x.restore(); }
      /* thread */
      if (md.red > .01) for (let i = 0; i < 7; i++) { x.strokeStyle = `rgba(${150 + 14 * i},${26 + 5 * i},22,${.5 * md.red})`; x.lineWidth = 1.2 + (i % 3) * .8; x.beginPath(); for (let q = 0; q <= 40; q++) { const v = q / 40, X = W * (1.02 - v * 1.05), Y = H * (.42 + .05 * i) + Math.sin(v * 7 + T * 1.1 + i * .7) * H * .055 * (.3 + v) + Math.sin(v * 17 - T * 1.7 + i) * 7; q ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    }; requestAnimationFrame(step);
  }
  { let y0 = null, s0 = 0; const O = $('ov'); O.addEventListener('touchstart', e => { y0 = screen === 'menu' ? e.touches[0].clientY : null; s0 = whS; }, { passive: true }); O.addEventListener('touchmove', e => { if (y0 === null || screen !== 'menu') return; const n = oc.querySelectorAll('.mn .wd').length; whS = Math.max(0, Math.min(n - 1, Math.round(s0 + (y0 - e.touches[0].clientY) / 52))); document.activeElement?.blur?.(); }, { passive: true }); }
  oc.addEventListener('wheel', e => { if (screen !== 'menu' || performance.now() - whT < 170) return; whT = performance.now(); const it = [...oc.querySelectorAll('.mn .wd')]; whS = Math.max(0, Math.min(it.length - 1, whS + Math.sign(e.deltaY))); it[whS].focus({ preventScroll: true }); }, { passive: true });
  /* what he wears: the change is on him, not on a card */
  function wear(bk) {
    let gone = 0; const say_ = i => { oc.querySelectorAll('.ot').forEach((e, j) => { e.classList.toggle('on', j === i); e.setAttribute('aria-pressed', j === i); }); }, sel = i => { if (gone || (ctx.set.out ?? 0) === i && oc.querySelector('.ot.on')) return; ctx.do.fit('set', i); say_(i); }, c = ctx.set.out ?? 0;
    acts = { back: bk, ot: b => { const i = +b.dataset.i; if ((ctx.set.out ?? 0) !== i) ctx.do.fit('set', i); say_(i); if (gone) return; gone = 1; b.classList.add('took'); sfx('lock', .5, 1.2); setTimeout(() => { if (screen === 'wear') bk(); }, still.matches ? 200 : 900); } };
    show('wear', `<h2 class="st">${t('u_wr')}</h2><div class="ots">${[0, 1, 2, 3, 4].map(i => `<button class="ot st${i === c ? ' on first' : ''}" data-do="ot" data-i="${i}" aria-pressed="${i === c}"><b>${t('o_' + i)}</b><em><span>${t('o_' + i + 'd')}</span></em></button>`).join('')}</div>`, 'pg', bk); cue('wear');
    oc.querySelectorAll('.ot').forEach((b, i) => b.addEventListener('focus', () => { if (inp.dev !== 'touch') sel(i); }));
  }
  /* everyone met so far, one at a time, in the dark, with the wheel behind them */
  function beasts(bk) {
    const K = ctx.do.known(), B_ = ctx.book(), live = !bk, f = ([...K].reverse().find(k => k[1] && k[0] !== 'you') || K.find(k => k[1]) || [''])[0]; let cur = null; const back = () => { if (live) { ctx.do.beast(null); menu(); } else bk(); };
    const sel = k => { if (k === cur) return; cur = k; oc.querySelectorAll('[data-b]').forEach(b => { b.classList.toggle('on', b.dataset.b === k); b.setAttribute('aria-pressed', b.dataset.b === k); }); const [n, q, s, h, f] = B_[k], c = K.find(x => x[0] === k)[2]; $('bst').innerHTML = `<div class="bt_"><h2>${esc(n)}</h2><q>${esc(q)}</q><cite>${esc(s)}</cite><p class="hf"><b>${t('u_hf').replace(/[:.]$/, '')}</b>${esc(f)}</p><p>${esc(h)}</p>${c ? `<span class="kc">${t('u_kl')} ${c}</span>` : ''}</div><div class="seal" style="background-image:url(img/${k}.webp)"></div>`; $('bst').classList.add('on'); if (live) ctx.do.beast(k); };
    acts = { back, b: b => sel(b.dataset.b) };
    show('beast', `<div id="bst" aria-live="polite" class="${live ? 'live' : ''}">${f ? '' : `<div class="bt_"><h2>${t('u_beast')}</h2><q>${t('u_bk')}</q></div>`}</div><nav class="bl st">${K.map(([k, y]) => y ? `<button data-do="b" data-b="${k}"><i style="background-image:url(img/${k}.webp)"></i>${esc(B_[k][0])}</button>` : `<span class="un" aria-label="${esc(t('u_unk'))}"><i></i>?</span>`).join('')}</nav><div class="ft">${bt('back', t('u_back'), 'sm')}</div>`, live ? 'pg' : 'pg dk', back, { focus: `[data-b=${f || 'x'}]` });
    oc.querySelectorAll('[data-b]').forEach(b => b.addEventListener('focus', () => sel(b.dataset.b))); f && sel(f);
  }
  /* what you are walking for, one line, then it is gone */
  let goT = 0; function goal(s) { let e = $('gol'); if (!e) { e = document.createElement('div'); e.id = 'gol'; e.setAttribute('role', 'status'); document.body.append(e); } e.textContent = s; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); clearTimeout(goT); goT = setTimeout(() => e.classList.remove('on'), 7200); }
  /* somebody new in the book */
  function news(k) { toast2('beast', ctx.book()[k][0], '', k); sfx('wake', .3, 1.3); }
  /* the letters go, the sun stays a moment longer, then it goes out */
  function leave(f) { if (leaving) return; leaving = 1; cue('menu.leave', { sun: sunAt() }); sfx('lock', .5, .6); if (still.matches || ctx.instant?.()) { close(); return f(); } ov.classList.add('go'); setTimeout(() => { ov.classList.remove('go'); close(); leaving = 0; f(); }, 1150); }
  function page(name, h, body, bk, c = '', o) { show(name, `<h2 class="st">${h}</h2>${body}${foot(o?.foot)}`, 'pg ' + c, bk, o); }
  function askNew() { acts = { yes: () => askHow(menu), back: menu }; page('new', t('u_newQ'), `<p class="st">${t('u_newT')}</p><nav class="col st">${bt('yes', t('u_yes'))}</nav>`, menu); }

  /* ---- how heavy the road should be: asked once, before the first step ---- */
  function askHow(bk) {
    let cur = -1; const go = () => { ctx.set.diff = cur; ctx.store(); ctx.apply('diff'); leave(ctx.do.newGame); };
    const sel = d => { if (d === cur) return; cur = d; oc.querySelector('.hw')?.style.setProperty('--d', d); oc.querySelectorAll('[data-d]').forEach(b => { b.classList.toggle('on', +b.dataset.d === d); b.setAttribute('aria-pressed', +b.dataset.d === d); }); const p = $('hwl'); p.classList.remove('on'); void p.offsetWidth; p.textContent = t('u_w' + d); p.classList.add('on'); cue('how', { d }); };
    acts = { back: bk, go, how: b => { const d = +b.dataset.d; if (d !== cur) return sel(d); if (inp.dev !== 'touch') go(); } };
    page('how', t('u_how'), `<div class="hw st">${[0, 1, 2].map(i => `<button class="wd" data-do="how" data-d="${i}" aria-describedby="hwl">${w(t('d' + i))}</button>`).join('')}</div><p id="hwl" aria-live="polite"></p><nav class="hgo st">${bt('go', t('u_take'))}</nav>`, bk, '', { focus: '[data-d="1"]' });
    oc.querySelectorAll('[data-d]').forEach(b => b.addEventListener('focus', () => sel(+b.dataset.d))); sel(1);
  }
  /* ---- settings: everything is heard or seen while the page is open ---- */
  const ONOFF = ['u_off', 'u_on'], OPT = { lang: { en: 'English', tr: 'Türkçe' }, gfx: ['u_g0', 'u_g1', 'u_g2', 'u_g3'], diff: ['u_d0', 'u_d1', 'u_d2'], mus: 10, sfx: 10, shk: 10, sens: 10, vib: ONOFF, sub: ONOFF };
  /* The page is the dying sun, already dark in the middle, and nine things still going round it.
     Each setting is one orbit; where its body stands on the arc is the value. */
  const KO = Object.keys(OPT), vals = k => Array.isArray(OPT[k]) ? OPT[k].map((_, i) => i) : typeof OPT[k] === 'number' ? null : Object.keys(OPT[k]);
  const pos = k => { const q = vals(k), v = ctx.set[k]; return q ? q.indexOf(v) / (q.length - 1) : v / OPT[k]; }, say = k => { const o = OPT[k], v = ctx.set[k]; return typeof o === 'number' ? String(v) : Array.isArray(o) ? t(o[v]) : o[v]; };
  const note = k => k === 'diff' ? t('u_n_d' + ctx.set.diff) : { gfx: 1, shk: 1, vib: 1, sub: 1, sens: 1 }[k] ? t('u_n_' + k) : '';
  let setB = menu, orb = null;
  function settings(bk, o = {}) {
    setB = bk; const mm = bk === menu; let n = 0; acts = { back: () => { caption(''); bk(); }, ctl: () => { caption(''); controls(() => settings(bk)); }, cred: () => { caption(''); credits(() => settings(bk)); }, wipe: b => { if (!n++) { b.innerHTML = w(t('u_sure')); dress(); return; } ctx.do.wipe(); } };
    show('settings', `<canvas id="orc" aria-hidden="true"></canvas><h2 class="st">${t('u_set')}</h2>${KO.map(k => `<button class="row" data-s="${k}" ${vals(k) ? '' : `role="slider" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${ctx.set[k]}"`}>${w(t('u_' + k))}</button><output class="ovl" data-v="${k}">${say(k)}</output>`).join('')}<div id="eye"><p class="nt" id="nt"></p><nav>${bt('back', t('u_back'), 'sm')}${bt('ctl', t('u_ctl'), 'sm')}${mm ? bt('cred', t('u_cred'), 'sm') + (ctx.save.story ? bt('wipe', t('u_wipe'), 'sm') : '') : ''}</nav></div>`, 'orb', acts.back, { ...o, focus: o.focus || '.row' });
    const first = !orb || !o.still; orb = { cur: first ? {} : orb.cur, fl: 0, sel: -1, t0: first ? performance.now() : 0, tr: first ? {} : orb.tr, dust: orb?.dust }; orbit();
    oc.querySelectorAll('.row').forEach((b, i) => { b.addEventListener('focus', () => { orb.sel = i; $('nt').textContent = note(b.dataset.s); oc.querySelectorAll('.ovl').forEach(e => e.classList.toggle('on', e.dataset.v === b.dataset.s)); if (b.dataset.s !== 'sub') caption(''); }); b.addEventListener('blur', () => { oc.querySelector(`.ovl[data-v=${b.dataset.s}]`)?.classList.remove('on'); }); b.addEventListener('click', () => { if (vals(b.dataset.s)) change(b.dataset.s, 1); }); });
    const c = $('orc'); let d = -1; const hit = e => { const g = orb.g, r = c.getBoundingClientRect(), x = e.clientX - r.left - g.cx, y = g.cy - (e.clientY - r.top), R = Math.hypot(x, y); let i = Math.round((g.r[0] - R) / g.p); if (y < 0 || i < 0 || i >= KO.length) return null; return { i, a: Math.atan2(x, y) }; }, at = (i, a) => { const k = KO[i], h = orb.g.th[i], f = cl((a + h) / (2 * h)), q = vals(k); put(k, q ? q[Math.round(f * (q.length - 1))] : Math.round(f * OPT[k])); };
    c.addEventListener('pointerdown', e => { const h = hit(e); if (!h) return; oc.querySelector(`.row[data-s=${KO[h.i]}]`).focus({ preventScroll: true }); if (Math.abs(h.a) < orb.g.th[h.i] + .06) { d = h.i; c.setPointerCapture(e.pointerId); at(d, h.a); } });
    c.addEventListener('pointermove', e => { const h = hit(e); c.style.cursor = h ? 'pointer' : ''; if (d < 0) return; const g = orb.g, r = c.getBoundingClientRect(); at(d, Math.atan2(e.clientX - r.left - g.cx, Math.max(1, g.cy - (e.clientY - r.top)))); }); for (const q of ['pointerup', 'pointercancel']) c.addEventListener(q, () => d = -1);
    c.addEventListener('wheel', e => { ov.scrollTop += e.deltaY; }, { passive: true });
    $('nt').textContent = note('lang'); if (inp.dev === 'touch') orb.sel = -1; cue('menu.settings');
  }
  /* geometry: every orbit shares one centre far below, so the labels fall into a fan by themselves */
  function orbit() {
    const W = innerWidth, H = innerHeight, po = B.classList.contains('portrait'), N = KO.length, fs = parseFloat(getComputedStyle(B).fontSize), top = po ? Math.max(92, H * .13) : (H < 480 ? 44 : Math.max(58, H * .115)), p = po ? cl((H * .74 - top) / N, 46, 62) : H < 480 ? cl((H * .84 - top) / N, 25, 40) : cl((H * .70 - top) / N, 34, 58), R = po ? W * 1.02 : cl(W * .30, 250, 520), T0 = top + N * p + (po ? 6 : 10), cx = W / 2, cy = T0 + R, HH = Math.max(H, T0 + (po ? 210 : 170));
    const r = KO.map((_, i) => cy - top - (i + .5) * p), hw = po ? W / 2 - 26 : Math.min(W / 2 - fs * 11, fs * 21), t0 = Math.asin(Math.min(.8, hw / r[0])), th = r.map(x => po ? Math.asin(hw / x) : t0); orb.g = { W, H: HH, cx, cy, R, p, r, th, po, T0 };
    oc.style.height = HH + 'px'; const c = $('orc'), dpr = Math.min(2, devicePixelRatio || 1); c.width = W * dpr; c.height = HH * dpr; c.style.height = HH + 'px'; orb.dpr = dpr;
    KO.forEach((k, i) => { const b = oc.querySelector(`.row[data-s=${k}]`), v = oc.querySelector(`.ovl[data-v=${k}]`), x = Math.sin(th[i]) * r[i], y = cy - Math.cos(th[i]) * r[i]; if (po) { b.style.cssText = `left:${cx - x}px;top:${y - fs * 1.62 - 6}px`; v.style.cssText = `right:${W - cx - x}px;top:${y - fs * 1.62 - 6}px`; } else { b.style.cssText = `right:${W - (cx - x) + 18}px;top:${y - 20}px`; v.style.cssText = `left:${cx + x + 18}px;top:${y - 20}px`; } });
    $('eye').style.top = T0 + (po ? 26 : 30) + 'px'; $('eye').style.width = (po ? W - 48 : R * 1.12) + 'px';
  }
  addEventListener('resize', () => { if (screen === 'settings' && orb) setTimeout(() => { if (screen === 'settings') orbit(); }, 30); });
  const RAY = Array.from({ length: 170 }, (_, i) => [(i / 170 - .5) * 2.5 + (Math.sin(i * 91.7) * .5) * .02, .25 + Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1), 1 + Math.abs(Math.sin(i * 78.233) * 3), i * 1.7]);
  /* drawn by the frame loop while the page is open */
  function drawOrb(dt) {
    const c = $('orc'); if (!c || !orb?.g) return; const { cx, cy, R, r, th, W, H, p, po } = orb.g, x = c.getContext('2d'), mv = !still.matches, now = performance.now() / 1000, in_ = still.matches ? 1 : cl((performance.now() - orb.t0) / 1300), e = 1 - (1 - in_) ** 3; orb.fl *= Math.exp(-2.6 * dt);
    x.setTransform(orb.dpr, 0, 0, orb.dpr, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'butt';
    /* corona */
    x.globalCompositeOperation = 'lighter'; const pw = (.75 + .08 * Math.sin(now * .7) * mv + orb.fl * .5) * e; let g = x.createRadialGradient(cx, cy, R * .985, cx, cy, R * 1.34); g.addColorStop(0, `rgba(255,190,120,${.50 * pw})`); g.addColorStop(.10, `rgba(225,112,44,${.27 * pw})`); g.addColorStop(.40, `rgba(140,48,20,${.10 * pw})`); g.addColorStop(1, 'rgba(60,16,8,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * 1.34, Math.PI, 0); x.fill();
    for (const [a, l, wd, f] of RAY) { const L = R * (.05 + .20 * l * l) * (1 + .22 * Math.sin(now * .35 + f) * mv + orb.fl * .5) * e, s = Math.sin(a), k = Math.cos(a), x0 = cx + s * R, y0 = cy - k * R, x1 = cx + s * (R + L), y1 = cy - k * (R + L); if (x0 < -40 || x0 > W + 40) continue; const q = x.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, `rgba(255,176,104,${.20 * pw})`); q.addColorStop(1, 'rgba(190,70,30,0)'); x.fillStyle = q; x.beginPath(); x.moveTo(x0 - k * wd * 1.6, y0 - s * wd * 1.6); x.lineTo(x1, y1); x.lineTo(x0 + k * wd * 1.6, y0 + s * wd * 1.6); x.fill(); }
    x.globalCompositeOperation = 'source-over'; x.fillStyle = '#060303'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); x.strokeStyle = `rgba(255,214,166,${.85 * e})`; x.lineWidth = 1.4; x.beginPath(); x.arc(cx, cy, R, -Math.PI, 0); x.stroke();
    /* ash that climbs away from it */
    if (mv) { orb.dust ||= Array.from({ length: 46 }, () => ({ a: (Math.random() - .5) * 1.7, r: Math.random(), v: .02 + Math.random() * .05, s: .5 + Math.random() * 1.1 })); for (const d of orb.dust) { d.r += d.v * dt; d.a += .012 * dt; if (d.r > 1) { d.r = 0; d.a = (Math.random() - .5) * 1.7; } const q = R + d.r * (r[0] - R + 60); x.fillStyle = `rgba(230,170,120,${.5 * Math.sin(d.r * Math.PI) * e})`; x.fillRect(cx + Math.sin(d.a) * q, cy - Math.cos(d.a) * q, d.s, d.s); } }
    KO.forEach((k, i) => {
      const f0 = pos(k), sel = orb.sel === i, h = th[i], up = -Math.PI / 2, ee = cl(e * 1.6 - i * .06), q = vals(k), n = q ? q.length : 11; let f = orb.cur[k] ?? .5; f += (f0 - f) * (mv ? 1 - Math.exp(-13 * dt) : 1); orb.cur[k] = f; const a = up - h + 2 * h * f, hot = orb.tr[k] = (orb.tr[k] || 0) + ((sel ? 1 : 0) - (orb.tr[k] || 0)) * (1 - Math.exp(-11 * dt));
      x.lineWidth = 1; x.strokeStyle = `rgba(216,204,188,${.30 + .2 * hot})`; x.beginPath(); x.arc(cx, cy, r[i], up - h * ee, up + h * ee); x.stroke();
      /* what the body has already travelled */
      const c0 = [216, 204, 188], c1 = [255, 176, 97], mix = c0.map((v, j) => Math.round(v + (c1[j] - v) * hot)).join(','); x.lineWidth = 1.5 + 1.6 * hot; const s0 = up - h * ee; if (a > s0) { const gr = x.createLinearGradient(cx + Math.cos(s0) * r[i], 0, cx + Math.cos(a) * r[i] + .1, 0); gr.addColorStop(0, `rgba(${mix},${.12 + .1 * hot})`); gr.addColorStop(1, `rgba(${mix},${.62 + .38 * hot})`); x.strokeStyle = gr; x.beginPath(); x.arc(cx, cy, r[i], s0, a); x.stroke(); }
      /* the places where it may stand */
      if (q || hot > .05) for (let j = 0; j < n; j++) { const b = up - h + 2 * h * j / (n - 1), l = q ? 4 : 2.5; if (Math.abs(b - up) > h * ee + .001) continue; x.strokeStyle = `rgba(216,204,188,${q ? .55 + .4 * hot : .6 * hot})`; x.lineWidth = 1; x.beginPath(); x.moveTo(cx + Math.cos(b) * (r[i] - l), cy + Math.sin(b) * (r[i] - l)); x.lineTo(cx + Math.cos(b) * (r[i] + l), cy + Math.sin(b) * (r[i] + l)); x.stroke(); }
      /* the body: dark, lit only from below, where the last light is */
      const px = cx + Math.cos(a) * r[i], py = cy + Math.sin(a) * r[i], s = (4.6 + (i * 5 % 3) * .7) + 4.2 * hot; if (hot > .05) { const gg = x.createRadialGradient(px, py, s * .6, px, py, s * 4.2); gg.addColorStop(0, `rgba(255,150,70,${.42 * hot})`); gg.addColorStop(1, 'rgba(255,120,50,0)'); x.fillStyle = gg; x.beginPath(); x.arc(px, py, s * 4.2, 0, 7); x.fill(); }
      x.save(); x.translate(px, py); x.rotate(a + Math.PI / 2); x.fillStyle = '#0b0605'; x.beginPath(); x.arc(0, 0, s, 0, 7); x.fill(); const lg = x.createLinearGradient(0, -s * .35, 0, s); lg.addColorStop(0, `rgba(${mix},0)`); lg.addColorStop(1, `rgba(${mix},1)`); x.fillStyle = lg; x.beginPath(); x.arc(0, 0, s, 0, 7); x.fill(); x.strokeStyle = `rgba(${mix},.9)`; x.lineWidth = 1.1; x.beginPath(); x.arc(0, 0, s, .12, Math.PI - .12); x.stroke(); if (i % 4 === 1) { x.strokeStyle = `rgba(${mix},.7)`; x.beginPath(); x.ellipse(0, 0, s * 1.9, s * .5, -.35, 0, 7); x.stroke(); } x.restore();
    });
  }
  function change(k, d) { const o = OPT[k], v = ctx.set[k]; if (typeof o === 'number') put(k, cl(v + d, 0, o)); else { const q = vals(k); put(k, q[(q.indexOf(v) + d + q.length) % q.length]); } }
  function put(k, v) {
    if (ctx.set[k] === v) return; ctx.set[k] = v; ctx.store(); ctx.apply(k); if (orb) orb.fl = 1; if (k === 'lang') { document.documentElement.lang = v; const top = ov.scrollTop; settings(setB, { still: 1, focus: '[data-s=lang]' }); ov.scrollTop = top; sfx('pick', .5); return; }
    const b = oc.querySelector(`.row[data-s=${k}]`), q = oc.querySelector(`.ovl[data-v=${k}]`); if (b) { q.textContent = say(k); if (b.getAttribute('role')) b.setAttribute('aria-valuenow', v); $('nt').textContent = note(k); }
    sfx('pick', .5); if (k === 'shk' && v) jolt(v / 10); if (k === 'sub') caption(v ? t('u_n_sub') : ''); ctx.preview?.(k, v);
  }
  function jolt(a) { if (still.matches) return; oc.animate([{ transform: 'none' }, { transform: `translateY(${10 * a}px)` }, { transform: `translateY(${-4 * a}px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
  function controls(bk, o) { acts = { back: bk }; page('controls', t('u_ctl'), `<dl class="ctl st">${ACTIONS.filter(a => glyph(a)).map(a => `<div><dt>${gl(a)}</dt><dd>${t('u_' + a)}</dd></div>`).join('')}</dl><p class="nt st">${t('u_ctlN')}</p>`, bk, 'wide', o); }
  function credits(bk) {
    acts = { back: bk }; const Q = ['prologue', 'dust', 'rise', 'kneel', 'end', 'dead1', 'dead2', 'dead3', 'dead4', 'dead5'].map(k => t('q_' + k)).filter(q => q && q.t);
    page('credits', t('u_cred'), `<p class="st">${t('u_credT')}</p><h3 class="st qh">${t('u_words')}</h3><dl class="qs st">${Q.map(q => `<div><dt>${esc(q.t)}</dt><dd>${src(q)}</dd></div>`).join('')}<div><dt>${t('u_src')}</dt><dd>${t('u_srcN')}</dd></div></dl>`, bk, 'wide');
  }

  /* ---- finds ---- */
  const SIG = k => { const a = { first: 'M8 34L22 8L36 34M14 26H30', blood: 'M22 6C30 18 33 23 33 28A11 11 0 0 1 11 28C11 23 14 18 22 6Z', parry: 'M8 10L34 36M36 10L10 36M22 16L22 6', leaf: 'M12 6H32V38L22 32L12 38ZM17 14H27M17 20H27', bells: 'M12 30C14 26 14 22 14 18A8 8 0 0 1 30 18C30 22 30 26 32 30ZM19 34A3 3 0 0 0 25 34', park: 'M6 36H16V28H24V20H32V10H40', sword: 'M22 4L26 26H18ZM12 27H32M22 27V40', night: 'M30 8A15 15 0 1 0 36 30A12 12 0 0 1 30 8Z', angel: 'M5 22C12 11 32 11 39 22C32 33 12 33 5 22ZM22 17A5 5 0 1 0 22 27A5 5 0 1 0 22 17', c7: 'M8 34C6 20 14 12 22 12S38 20 36 34M14 14L10 4M30 14L34 4M22 12V3', own: 'M22 6A16 16 0 1 0 22 38A16 16 0 1 0 22 6M22 12V32', all: 'M8 8H16V36H8ZM18 8H26V36H18ZM29 9L36 8L39 35L32 36Z' }[k] || 'M22 6L38 22L22 38L6 22Z'; return `<svg viewBox="0 0 44 44" fill="none" stroke="#ffb868" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="${a}"/></svg>`; };
  let nbT = 'leaf', nbI = { leaf: 0, rec: 0, ach: 0 }, nbTurn = null;
  function codex(bk, id, o = {}) {
    const s_ = ctx.save, M = s_.mem || [], all = ctx.mems.map(m => m.id), T_ = ctx.texts(), L = ctx.leaves(), R = (s_.leaf || []).filter(i => L[i]), A = s_.ach || [], AL = ctx.deeds;
    const list = { leaf: R, rec: all.filter(k => M.includes(k)), ach: [0] };
    if (typeof id === 'number') { nbT = 'leaf'; nbI.leaf = Math.max(0, R.indexOf(id)); } else if (id) { nbT = 'rec'; nbI.rec = Math.max(0, list.rec.indexOf(id)); }
    const rom = n => ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'][n] || n + 1, tot = { leaf: L.length, rec: all.length, ach: AL.length }, got = { leaf: R.length, rec: list.rec.length, ach: A.length };
    const deeds = q => `<ul class="dd_">${q.map(k => `<li class="${A.includes(k) ? 'ok' : ''}">${SIG(k)}<b>${t('ac_' + k)}</b><span>${t('ac_' + k + '_d')}</span></li>`).join('')}</ul>`;
    const spread = () => { const k = nbT, n = nbI[k], e = list[k][n];
      if (k === 'ach') return [deeds(AL.slice(0, 6)), deeds(AL.slice(6))];
      if (e === undefined) return [`<div class="bl_"><i>${rom(0)}</i></div>`, `<div class="qt_ em_"><p>${t(k === 'leaf' ? 'nb_e1' : 'nb_e2')}</p></div>`];
      if (k === 'leaf') { const q = L[e]; return [`<div class="bl_"><i>${rom(n)}</i><p>${esc(q[3])}</p></div>`, `<div class="qt_"><p>${esc(q[0])}</p><b>${esc(q[1])}</b><small>${esc(q[2])}</small></div>`]; }
      return [`<div class="bl_ pic"><img alt="" src="data:image/webp;base64,${window.HART?.[e] || ''}"></div>`, `<div class="qt_"><p>${esc(T_[e][1])}</p><b>${esc(T_[e][0])}</b><small>${esc(T_[e][2] || '')}</small></div>`]; };
    const foot_ = () => `${nbT === 'ach' ? '' : `${got[nbT] ? nbI[nbT] + 1 : 0} / ${tot[nbT]}`}`;
    const put = dir => { const b = $('bk_'), [l, r] = spread(), L0 = b.querySelector('.pl_'), R0 = b.querySelector('.pr2'); oc.querySelectorAll('.rb_').forEach(e => { e.classList.toggle('on', e.dataset.k === nbT); e.setAttribute('aria-pressed', e.dataset.k === nbT); }); oc.querySelectorAll('.ar_').forEach(e => { const n = nbI[nbT] + +e.dataset.d; e.disabled = nbT === 'ach' || n < 0 || n >= list[nbT].length; });
      b.querySelectorAll('.tn_').forEach(e => e.remove());
      if (!dir || still.matches) { L0.innerHTML = l; R0.innerHTML = r; } else { const f = document.createElement('div'); f.className = 'tn_ ' + (dir > 0 ? 'nx' : 'pv'); f.innerHTML = dir > 0 ? `<div class="pg_ a">${R0.innerHTML}</div><div class="pg_ b">${l}</div>` : `<div class="pg_ a">${L0.innerHTML}</div><div class="pg_ b">${r}</div>`; if (dir > 0) R0.innerHTML = r; else L0.innerHTML = l; b.append(f); sfx('cloth', .5, 1.15); f.addEventListener('animationend', () => { L0.innerHTML = l; R0.innerHTML = r; f.remove(); }, { once: true }); }
      $('nbn').textContent = foot_(); };
    nbTurn = d => { const n = nbI[nbT] + d; if (nbT === 'ach' || n < 0 || n >= list[nbT].length || $('bk_')?.querySelector('.tn_')) return; nbI[nbT] = n; put(d); };
    acts = { back: bk, rb: e => { if (e.dataset.k === nbT) return; const K = ['leaf', 'rec', 'ach'], d = K.indexOf(e.dataset.k) > K.indexOf(nbT) ? 1 : -1; nbT = e.dataset.k; put(d); }, ar: e => nbTurn(+e.dataset.d) };
    show('nb', `<div class="bkw"><nav class="rbs">${['leaf', 'rec', 'ach'].map(k => `<button class="rb_" data-do="rb" data-k="${k}">${t('nb_' + k)}</button>`).join('')}</nav><div id="bk_" aria-live="polite"><div class="pg_ pl_"></div><div class="pg_ pr2"></div><div class="cv_"></div></div><div class="bf_"><button class="ar_ first" data-do="ar" data-d="-1" aria-label="${t('u_back')}">\u2190</button><span id="nbn"></span><button class="ar_" data-do="ar" data-d="1" aria-label="+">\u2192</button></div></div><div class="ft">${bt('back', t('u_back'), 'sm')}</div>`, 'pg', bk, { ...o, focus: `.rb_[data-k=${nbT}]` }); put(0);
    let x0 = null; const b = $('bk_'); b.addEventListener('pointerdown', e => { x0 = e.clientX; }); b.addEventListener('pointerup', e => { if (x0 === null) return; const d = x0 - e.clientX, r = b.getBoundingClientRect(); x0 = null; nbTurn(Math.abs(d) > 40 ? Math.sign(d) : e.clientX > r.left + r.width / 2 ? 1 : -1); });
  }

  /* ---- who stands up ---- */
  /* a few hundred stars wander over the dark side of the page and settle into the sign of the face that is chosen: a tear, an eye with rays, a face in two halves */
  const SGN = (() => { const line = (l, x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) { const k = i / Math.max(1, n - 1); l.push([x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]); } }, arc = (l, cx, cy, rx, ry, a, b, n) => { for (let i = 0; i < n; i++) { const q = a + (b - a) * i / Math.max(1, n - 1); l.push([cx + Math.cos(q) * rx, cy + Math.sin(q) * ry]); } }, pi = Math.PI;
    const tear = []; arc(tear, 0, .34, .5, .5, -.18 * pi, 1.18 * pi, 70); line(tear, .41, .06, 0, -.92, 34); line(tear, -.41, .06, 0, -.92, 34); arc(tear, 0, .36, .26, .27, .12 * pi, .55 * pi, 14); arc(tear, 0, .3, .98, .72, .12 * pi, .88 * pi, 30);
    const eye = []; arc(eye, 0, .52, .98, .86, 1.2 * pi, 1.8 * pi, 44); arc(eye, 0, -.52, .98, .86, .2 * pi, .8 * pi, 44); arc(eye, 0, 0, .23, .23, 0, 2 * pi, 26); arc(eye, 0, 0, .06, .06, 0, 2 * pi, 6); for (let i = 0; i < 12; i++) { const q = i / 12 * 2 * pi; if (Math.abs(Math.sin(q)) < .3) continue; const s = i % 2 ? .86 : 1; line(eye, Math.cos(q) * .62, Math.sin(q) * .56, Math.cos(q) * s, Math.sin(q) * s, 7); }
    const half = []; arc(half, 0, 0, .68, .92, 0, 2 * pi, 76); for (let i = 0; i < 26; i++) { const y = -.92 + 1.84 * i / 25; half.push([Math.sin(y * 5.2) * .07, y]); } arc(half, -.3, -.2, .15, .09, pi, 2 * pi, 12); arc(half, .3, -.16, .15, .09, 0, pi, 12); arc(half, -.02, .3, .36, .26, .08 * pi, .5 * pi, 16); arc(half, -.02, .74, .36, .22, 1.08 * pi, 1.5 * pi, 14); for (let i = 0; i < 24; i++) { const y = -.7 + 1.4 * i / 23, w_ = .68 * Math.sqrt(1 - (y / .92) ** 2); half.push([.14 + (w_ - .2) * Math.abs(Math.sin(i * 7.7)), y]); }
    return { stoic: tear, plato: eye, absurd: half }; })();
  let sig = 'stoic', sgR = 0;
  function stars_(now_) {
    const c = $('sig'); if (!c) return; cancelAnimationFrame(sgR); const N = 230, R = i => Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1, S = Array.from({ length: N }, (_, i) => ({ x: R(i) * 2 - 1, y: R(i + 500) * 2 - 1, a: R(i + 900) * 6.28, v: .5 + R(i + 300), s: .5 + R(i + 700) * 1.1 })), x = c.getContext('2d'); let k0 = null, t0 = 0, last = performance.now();
    const go = n => {
      if (!c.isConnected || screen !== 'class') return; const dt = Math.min(.05, (n - last) / 1000); last = n; const r = c.getBoundingClientRect(), W = c.offsetWidth, H = c.offsetHeight, d = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(W * d)) { c.width = W * d; c.height = H * d; }
      const key = now_(); if (key !== k0) { k0 = key; t0 = n; } const T = SGN[key], u = Math.min(H * .40, W * .24), cx = W / 2, cy = H / 2, age = still.matches ? 9 : (n - t0) / 1000; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) { const s = S[i], q = T[i], g = q ? cl((age - .12 - (i % 17) * .028) / 1.15) : 0; s.a += (R(i) - .5) * dt; if (s.f === undefined) { s.px = cx + s.x * W * .5; s.py = cy + s.y * H * .5; s.f = 1; }
        const tx = q ? cx + q[0] * u : cx + s.x * W * .62, ty = q ? cy + q[1] * u : cy + s.y * H * .5, wob = q ? .7 : 9, X = tx + Math.cos(s.a + n * .0006 * s.v) * wob, Y = ty + Math.sin(s.a * 1.7 + n * .0008 * s.v) * wob, k = still.matches ? 1 : 1 - Math.exp(-dt * (q ? .8 + 5.2 * g : 1.1)); const vx = (X - s.px) * k, vy = (Y - s.py) * k, sw = q ? (1 - g) * 26 * dt : 0; s.px += vx + Math.cos(s.a * 3 + n * .002) * sw; s.py += vy + Math.sin(s.a * 3 + n * .002) * sw;
        const tw = .62 + .38 * Math.sin(n * .0021 * s.v + s.a * 5), al = q ? (.38 + .57 * g) * tw : .22 * tw, z = s.s * (q ? 1 : .8) * Math.max(1, H / 230); x.fillStyle = q && g > .5 ? `rgba(255,${214 - (i % 5) * 9},${160 - (i % 5) * 14},${al})` : `rgba(234,226,210,${al})`; x.beginPath(); x.arc(s.px, s.py, z, 0, 7); x.fill(); if (q && i % 11 === 0) { x.fillStyle = `rgba(255,190,120,${.10 * al})`; x.beginPath(); x.arc(s.px, s.py, z * 5, 0, 7); x.fill(); } }
      sgR = requestAnimationFrame(go); }; sgR = requestAnimationFrame(go);
  }
  function classCard(cb) {
    let cur = null; const go = () => { acts = {}; sfx('wake', .8, 1.1); cb(); };
    const sel = c => { if (c === cur) return; cur = c; oc.querySelectorAll('[data-c]').forEach(b => { b.classList.toggle('on', b.dataset.c === c); b.setAttribute('aria-pressed', b.dataset.c === c); }); const p = $('hwl'); p.classList.remove('on'); void p.offsetWidth; p.innerHTML = `${esc(t(c + 'T'))}<small>${esc(t(c + 'A'))}</small>`; p.classList.add('on'); cue('class', { c }); sig = c; };
    acts = { go, pick: b => { if (b.dataset.c !== cur) return sel(b.dataset.c); if (inp.dev !== 'touch') go(); } };
    show('class', `<canvas id="sig" aria-hidden="true"></canvas><h2 class="st">${t('u_choose')}</h2><div class="hw st">${['stoic', 'plato', 'absurd'].map(c => `<button class="wd" data-do="pick" data-c="${c}" aria-describedby="hwl">${w(t(c))}</button>`).join('')}</div><p id="hwl" aria-live="polite"></p><nav class="hgo st">${bt('go', t('u_wear'))}</nav>`, 'pg', null, { focus: `[data-c=${ctx.save.cls || 'stoic'}]` });
    oc.querySelectorAll('[data-c]').forEach(b => { b.addEventListener('focus', () => sel(b.dataset.c)); b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') sel(b.dataset.c); }); }); sel(ctx.save.cls || 'stoic'); stars_(() => sig);
  }
  /* ---- memories: four phases of one planet, laid on the line of a bent back ---- */
  const PRE = { stoic: 'st', plato: 'pl', absurd: 'ab' }, PT = [[7, 66], [35, 36], [63, 22], [92, 30]];
  function stars(bk, id, o = {}) {
    const s = ctx.save, p = PRE[s.cls], has = n => s.nodes.includes(n), N = [0, 1, 2, 3].map(i => p + i), can = i => !has(N[i]) && s.pts > 0 && (!i || has(N[i - 1]));
    acts = { back: bk, node: b => { const i = +b.dataset.n; if (can(i)) { s.pts--; s.nodes.push(N[i]); ctx.store(); sfx('wake', .7, 1.3); stars(bk, i, { still: 1 }); } else sfx('pick', .5, .7); } };
    const st = id ?? Math.max(0, N.findIndex(n => !has(n)));
    page('mem', t(s.cls), `<p class="pts st">${t(s.pts ? s.pts === 1 ? 'u_pts1' : 'u_ptsX' : 'u_pts0').replace('{n}', `<b>${s.pts}</b>`)}</p><div class="arc st"><svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 78C14 58 28 38 46 27S80 18 100 36"/></svg>${N.map((n, i) => `<button class="nd ${has(n) ? 'has' : can(i) ? 'can' : ''}" data-do="node" data-n="${i}" style="left:${PT[i][0]}%;top:${PT[i][1] / .8}%" aria-label="${esc(t('n_' + n))}"><svg class="ic pl" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.900"/><path class="f" d="${phase(has(n) ? 1 : can(i) ? .22 : 0)}"/></svg></button>`).join('')}</div><div id="nx" class="st" aria-live="polite"></div>`, bk, 'wide', { ...o, focus: `[data-n="${st}"]` });
    const nx = i => { const n = N[i]; $('nx').innerHTML = `<h3>${t('n_' + n)}</h3><p>${t('d_' + n)}</p><p class="nt">${has(n) ? t('u_got') : can(i) ? (inp.dev === 'touch' ? '' : gl('ok') + ' ') + t('u_learn') : i && !has(N[i - 1]) ? t('u_first') : t('u_need')}</p>`; };
    oc.querySelectorAll('.nd').forEach(b => b.addEventListener('focus', () => nx(+b.dataset.n))); nx(st);
  }
  /* ---- rest, pause, end ---- */
  const total = () => { const l = ctx.save.lv; return l.b + l.n + l.k; }, cost = k => k === 's' ? 240 + 220 * ctx.save.lv.s : 55 + 30 * total(), cap_ = k => k === 's' ? 3 : 10;
  function restCard(o = {}) {
    const s = ctx.save; acts = { back: () => { close(); ctx.do.leaveRest(); }, mem: () => stars(restCard), swap: () => classCard(() => { ctx.store(); ctx.do.faceOn(); restCard(); }), book: () => codex(restCard), beast: () => beasts(restCard), set: () => settings(restCard), menu: ctx.do.toMenu,
      feed: b => { const k = b.dataset.k, c = cost(k); if (s.lv[k] >= cap_(k) || s.dust < c) { sfx('pick', .4, .6); return; } s.dust -= c; s.lv[k]++; if (k !== 's' && total() % 3 === 0) s.pts++; ctx.store(); ctx.do.fed(k); sfx('wake', .7, 1 + s.lv[k] * .05); restCard({ still: 1, focus: `[data-k=${k}]` }); } };
    show('rest', `<div class="hrt st"><span class="gt" data-t="${s.dust} ${t('u_dust').toLocaleLowerCase(ctx.set.lang)}">${s.dust}</span></div><div class="feeds st">${['n', 'k', 's'].map((k, i) => { const n = ['breath', 'force', 'water'][i], full = s.lv[k] >= cap_(k), c = cost(k); return `<button class="feed wd ${full ? 'full' : s.dust < c ? 'poor' : ''}" data-do="feed" data-k="${k}">${w(t('u_' + n))}<canvas class="vn" data-v="${s.lv[k] / cap_(k)}" data-i="${i}"></canvas><small>${full ? t('u_max') : c}</small><i>${t('u_' + n + 'N')}</i></button>`; }).join('')}</div><nav class="rl st">${bt('back', t('u_up'), 'first')}${bt('book', t('u_book'))}${bt('set', t('u_set'))}${bt('menu', t('u_leave'))}</nav>`, 'pg fire', acts.back, o); cue('rest');
    oc.querySelectorAll('.vn').forEach(c => { const W = c.clientWidth || 200, H = 13, q = Math.min(2, devicePixelRatio || 1), v = +c.dataset.v, i = +c.dataset.i; c.width = W * q; c.height = H * q; const x = c.getContext('2d'), a = GR.vein(W, H, GR.PAL.COLD, 200 + i), b = GR.vein(W, H, GR.PAL.LIFE, 200 + i); x.globalAlpha = .5; x.drawImage(a, 0, 0, c.width, c.height); x.globalAlpha = 1; const u = Math.max(.012, v); for (let r = 0; r < 7; r++) { const e = Math.min(1, u + (GR.nz(r * 37, i * 9) - .5) * .03); x.drawImage(b, 0, b.height * r / 7, b.width * e, b.height / 7, 0, c.height * r / 7, c.width * e, c.height / 7 + .5); } });
  }
  /* the pause is a sundial: you push the blade into the sand and its shadow picks the hour */
  let dial = null;
  function pauseCard(o = {}) {
    const go = () => { close(); ctx.do.unpause(); }, s = ctx.save, K = ctx.do.known(), n = K.filter(k => k[1]).length, c = (k, a, b) => `<div><b>${a}<small>/${b}</small></b><span>${t(k)}</span></div>`; acts = { back: go, bst: () => beasts(pauseCard), book: () => codex(pauseCard), ctl: () => controls(pauseCard), set: () => settings(pauseCard), menu: ctx.do.toMenu };
    show('pause', `<nav class="pz st">${[['back', 'u_cont'], ['bst', 'u_beast'], ['book', 'u_nb'], ['ctl', 'u_ctl'], ['set', 'u_set'], ['menu', 'u_leave']].map(([d, k]) => bt(d, t(k), d === 'back' ? 'first' : '')).join('')}</nav><section class="pr_ st"><h2 class="sr">${t('u_paused')}</h2>${ctx.goal() ? `<p class="pgo_"><small>${t('u_now')}</small>${esc(ctx.goal())}</p>` : ''}<div class="cnt">${c('u_beast', n, K.length)}${c('nb_leaf', (s.leaf || []).length, ctx.leaves().length)}${c('bl_t2', (s.bells || []).length, 3)}${c('nb_ach', (s.ach || []).length, ctx.deeds.length)}</div><div class="seen">${K.map(([k, y]) => y ? `<i style="background-image:url(img/${k}.webp)"></i>` : '<i class="no"></i>').join('')}</div></section>`, 'pg', go, o); cue('pause'); sfx('lock', .5, .7);
  }
  /* ---- what the world tells you: something was written down ---- */
  function toast2(k, a, b, img) { let r = $('nt2'); if (!r) { r = document.createElement('div'); r.id = 'nt2'; r.setAttribute('role', 'status'); document.body.append(r); } while (r.children.length > 2) r.firstChild.remove(); const e = document.createElement('div'); e.className = 'tst'; const ic = k === 'ach' ? SIG((ctx.save.ach || []).at(-1)) : k === 'bell' ? SIG('bells') : k === 'mem' ? SIG('leaf') : ''; e.innerHTML = `<i${img ? ` style="background-image:url(img/${img}.webp)"` : ''}>${ic}</i><small>${t('n_' + k)}</small><b>${esc(a)}</b>${b ? `<span>${esc(b)}</span>` : ''}`; r.append(e); setTimeout(() => { e.classList.add('off'); setTimeout(() => e.remove(), 700); }, 5600); }
  let lfT = 0, lfI = 0; function leaf(q, i) { let e = $('lfp'); if (!e) { e = document.createElement('button'); e.id = 'lfp'; e.tabIndex = -1; document.body.append(e); e.addEventListener('click', () => ctx.do.notebook(lfI)); } lfI = typeof i === 'number' ? i : q[4] || i; e.innerHTML = `<b>${esc(q[1])}</b><small>${t('n_leaf')}${inp.dev === 'touch' ? '' : ' <kbd>N</kbd>'}</small>`; e.classList.add('on'); clearTimeout(lfT); lfT = setTimeout(() => e.classList.remove('on'), 6200); }
  addEventListener('keydown', e => { if (e.code === 'KeyN' && !e.repeat && !open() && e.target.tagName !== 'INPUT') ctx.do.notebook($('lfp')?.classList.contains('on') ? lfI : undefined); });
  /* a word in the corner, only when it is needed */
  let hiT = 0; const HI = { strike: 'tt_strike', parry: 'h_parry', roll: 'tt_roll', jump: 'tt_jump', throw: 'tt_throw', art: 'h_art', tea: 'h_tea', lock: 'h_lock', heavy: 'h_heavy' };
  function hint(a) { if (!HI[a]) return; tut({ k: a, p: 0, tx: t(HI[a]) }); clearTimeout(hiT); hiT = setTimeout(() => { if ($('tut')?._k === a) tut(null); }, 5200); }
  const TA = { move: 'move', run: 'run', strike: 'strike', roll: 'roll', jump: 'jump', throw: 'throw' };
  function tut(o) { let e = $('tut'); if (!e) { e = document.createElement('div'); e.id = 'tut'; e.setAttribute('role', 'status'); e.innerHTML = '<span></span><b></b><i></i>'; document.body.append(e); } if (!o) { e.classList.remove('on'); e._k = ''; return; } if (e._k !== o.k || e._d !== inp.dev) { e._k = o.k; e._d = inp.dev; e.firstChild.textContent = o.tx || t('tt_' + o.k); e.children[1].innerHTML = o.k === 'move' ? (inp.dev === 'kb' ? '<span class="gl"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>' : '') : gl(TA[o.k] || o.k); } e.style.setProperty('--p', o.p || 0); e.classList.toggle('ok', !!o.ok); e.classList.add('on'); }
  let tgK = '', tgT = 0, ulR = 0; function hud2(s, dt) {
    let g = $('tgt'); if (!g) { g = document.createElement('div'); g.id = 'tgt'; g.innerHTML = '<b><span></span></b><div><i></i><u></u></div><s></s>'; document.body.append(g); const q = document.createElement('div'); q.id = 'ult'; q.innerHTML = '<i></i><b></b>'; document.body.append(q); }
    const T = s.tgt; if (T && shown) { if (tgK !== T.id) { tgK = T.id; g.querySelector('span').textContent = T.name; } g.style.setProperty('--h', r3(T.hp / T.mhp)); g.style.setProperty('--l', r3(T.hp / T.mhp)); g.style.setProperty('--p', r3(T.footing)); tgT = .9; } else tgT -= dt; g.classList.toggle('on', tgT > 0 && shown);
    const q = $('ult'), p = Math.min(1, s.power || 0); q.style.setProperty('--p', r3(p)); $('pe')?.style.setProperty('--p', r3(p)); q.classList.toggle('on', shown && s.hasPower && !s.own); const rd = p >= 1; if (rd !== ulR || q._d !== inp.dev) { ulR = rd; q._d = inp.dev; q.classList.toggle('rdy', rd); q.querySelector('b').innerHTML = `${t('ul_r')} ${gl('art')}`; if (rd) sfx('wake', .35, 1.6); } }
  function layDial() {
    const W = innerWidth, H = innerHeight, po = B.classList.contains('portrait'), cx = W / 2, cy = H * (po ? .74 : .80), rx = po ? W * .33 : Math.min(W * .34, H * .74), ry = po ? H * .40 : H * .56; dial.g = { W, H, cx, cy, rx, ry }; dial.an = [-1.22, -.62, 0, .62, 1.22];
    oc.querySelectorAll('.hr').forEach((b, i) => { const a = dial.an[i], k = po ? [.86, .98, 1.0, .98, .86][i] : 1; b.style.left = cx + Math.sin(a) * rx * k + 'px'; b.style.top = cy - Math.cos(a) * ry * k + 'px'; });
    const c = $('sd'), q = Math.min(1.5, devicePixelRatio || 1); c.width = W * q; c.height = H * q; dial.q = q;
    /* wind-combed sand, seen from the height of your own eyes */
    const s = 3, w = Math.ceil(W / s), h = Math.ceil(H / s), g = document.createElement('canvas'); g.width = w; g.height = h; const X = g.getContext('2d'), I = X.createImageData(w, h), P = I.data, hf = (x, y) => { const z = 1 + (h - y) / h * 1.5, u = (x - w / 2) * z, v = (y - h) * z * 1.35, n = GR.nz(u * .30 + 400, v * .30 + 900), m = GR.nz(u * .9 + 70, v * .9), d = Math.hypot((x * s - cx) / rx, (y * s - cy) / ry), fl = Math.min(1, Math.max(0, (Math.abs(d - .98) - .10) / .10)); return Math.sin((v * .34 + u * .10 + n * 13) ) * .55 * fl * (.35 + .65 * Math.min(1, Math.max(0, (d - .28) * 4))) + m * .5 + n * 1.2 + (d < .10 ? (.10 - d) * 9 : 0); };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = hf(x, y), l = (a - hf(x - 1, y - 1)) * 1.5, k = Math.max(0, .52 + l * .55 + (Math.random() - .5) * .10), vg = Math.max(.0, 1 - Math.hypot((x / w - .5) * 1.05, (y / h - .60) * .98) ** 2 * 2.5), i = (y * w + x) * 4; P[i] = 142 * k * vg + 7; P[i + 1] = 80 * k * vg + 4; P[i + 2] = 48 * k * vg + 3; P[i + 3] = 255; } X.putImageData(I, 0, 0); dial.bg = g;
  }
  addEventListener('resize', () => { if (screen === 'pause' && dial) setTimeout(() => screen === 'pause' && layDial(), 30); });
  function drawDial(dt) {
    const c = $('sd'); if (!c || !dial?.g) return; const { W, H, cx, cy, rx, ry } = dial.g, x = c.getContext('2d'), tt = performance.now() / 1000, st_ = Math.min(dt, .033); dial.v += ((dial.to - dial.a) * 46 - dial.v * 9.5) * st_; dial.a += dial.v * st_; if (still.matches) dial.a = dial.to; const a = dial.a; x.setTransform(dial.q, 0, 0, dial.q, 0, 0); x.imageSmoothingEnabled = true; x.globalAlpha = 1; x.drawImage(dial.bg, 0, 0, W, H);
    /* low sun from the side the shadow leaves */ const lx = cx - Math.sin(a) * W * .5, ly = cy + Math.cos(a) * H * .35, g = x.createRadialGradient(lx, ly, 0, lx, ly, Math.max(W, H) * .8); g.addColorStop(0, 'rgba(255,170,96,.34)'); g.addColorStop(.5, 'rgba(220,110,50,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalCompositeOperation = 'lighter'; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    /* hours scratched with the point */ for (let i = 0; i <= 24; i++) { const b = -1.5 + i / 24 * 3, big = i % 4 === 0, r0 = .60, r1 = big ? .68 : .635, X0 = cx + Math.sin(b) * rx * r0, Y0 = cy - Math.cos(b) * ry * r0, X1 = cx + Math.sin(b) * rx * r1, Y1 = cy - Math.cos(b) * ry * r1; x.lineCap = 'round'; x.strokeStyle = 'rgba(20,8,4,.72)'; x.lineWidth = big ? 4 : 2.4; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X1, Y1); x.stroke(); x.strokeStyle = 'rgba(255,190,130,.28)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(X0 + 2, Y0 + 1.6); x.lineTo(X1 + 2, Y1 + 1.6); x.stroke(); }
    /* the shadow: blade, guard, grip, pommel, laid along the ground */ const L = 1.06, px = (r, off = 0) => { const ex = Math.sin(a) * rx, ey = -Math.cos(a) * ry, l = Math.hypot(ex, ey), nx = -ey / l, ny = ex / l; return [cx + ex * r + nx * off, cy + ey * r + ny * off]; }, U = Math.min(W, H) / 700, poly = Q => { x.beginPath(); Q.forEach((q, i) => { const p = px(...q); i ? x.lineTo(...p) : x.moveTo(...p); }); x.closePath(); x.fill(); };
    for (const [bl, al] of [[9, .30], [3, .55], [0, .5]]) { x.save(); x.shadowColor = 'rgba(12,4,2,1)'; x.shadowBlur = bl * dial.q; x.fillStyle = `rgba(14,5,3,${al})`; poly([[0, -2 * U], [.70, -9 * U], [.70, 9 * U], [0, 2 * U]]); poly([[.70, -34 * U], [.735, -34 * U], [.735, 34 * U], [.70, 34 * U]]); poly([[.735, -6.5 * U], [L - .06, -7 * U], [L - .06, 7 * U], [.735, 6.5 * U]]); poly([[L - .06, -11 * U], [L, -11 * U], [L, 11 * U], [L - .06, 11 * U]]); x.restore(); }
    /* the sword itself, coming toward you out of the ground */ const sx = cx - Math.sin(a) * 10, B0 = H + 60, w0 = 5 * U, w1 = 44 * U, ex = cx + 34 * U; const bg = x.createLinearGradient(cx - w1, 0, cx + w1, 0); bg.addColorStop(0, '#17110f'); bg.addColorStop(.44, '#6d5d50'); bg.addColorStop(.5, '#e8cfae'); bg.addColorStop(.56, '#4a3b32'); bg.addColorStop(1, '#120c0a'); x.save(); x.shadowColor = 'rgba(8,3,2,.9)'; x.shadowBlur = 22; x.fillStyle = bg; x.beginPath(); x.moveTo(cx - w0, cy + 3); x.lineTo(cx + w0, cy + 3); x.lineTo(ex + w1, B0); x.lineTo(ex - w1, B0); x.closePath(); x.fill(); x.restore(); x.strokeStyle = `rgba(255,206,150,${.35 + .3 * Math.max(0, Math.sin(a + .6))})`; x.lineWidth = 1.4; x.beginPath(); x.moveTo(cx - w0, cy + 3); x.lineTo(ex - w1, B0); x.stroke();
    /* pushed-up rim where it went in */ x.fillStyle = 'rgba(16,6,3,.8)'; x.beginPath(); x.ellipse(cx, cy + 4, 15 * U, 6 * U, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(196,118,72,.55)'; x.beginPath(); x.ellipse(cx + Math.sin(a) * -4, cy + 9, 22 * U, 7 * U, 0, 0, Math.PI); x.fill();
    for (let i = 0; i < 40; i++) { const u = (tt * (.05 + GR.nz(i * 7, 3) * .08) + i * .137) % 1, X = W * (1.05 - u * 1.15), Y = H * ((i * .381) % 1) + Math.sin(tt * .7 + i) * 9; x.globalAlpha = .5 * Math.sin(u * Math.PI); x.fillStyle = i % 5 ? '#c98a5c' : '#ffd9a8'; x.fillRect(X, Y, 1.6, 1.6); } x.globalAlpha = 1;
  }
  const tm = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  /* whoever skips the form at the end finds it again in the main menu, until an address is left */
  const PEND = { k: 'ekp_pend', get() { try { return JSON.parse(localStorage.getItem(this.k)); } catch (e) { return null; } }, set(v) { try { v ? localStorage.setItem(this.k, JSON.stringify(v)) : localStorage.removeItem(this.k); } catch (e) { } } };
  function signCard() { const p = PEND.get(); if (!p) return menu(); acts = { back: menu }; show('sign', `<h2 class="st">${t(p.sg ? 'u_sgn2' : 'u_sgn')}</h2><p id="dm" class="st">${t('u_dm')}</p><section id="brd" class="st"></section>${foot()}`, 'pg', menu); board(p); }
  function endCard(st, line) {
    if (!PEND.get()?.done) PEND.set({ score: st.score, time: st.time, kills: st.kills, n: st.n, diff: st.diff, deaths: st.deaths });
    acts = { again: ctx.do.again, back: ctx.do.toMenu };
    show('end', `<h2 class="st">${t('u_end')}</h2>${line ? quote(line, 'st') : ''}${st.ans?.length ? `<div class="anl st">${st.ans.map(a => `<p>${esc(a[0])} <i>${esc(a[1])}${/[?!.]$/.test(a[1]) ? '' : '.'}</i></p>`).join('')}</div>` : ''}<dl class="sts st">${[['time', tm(st.time)], ['pars', st.parries], ['falls', st.deaths], ['kills', st.kills], ['book', st.found], ['score', st.score]].map(q => `<div><dt>${t('u_' + q[0])}</dt><dd>${q[1]}</dd></div>`).join('')}</dl><p id="dm" class="st">${t('u_dm')}</p><section id="brd" class="st"></section><nav class="rowb st">${bt('again', t('u_play'), 'first')}${bt('back', t('u_leave'))}</nav>`, 'pg', ctx.do.toMenu); cue('end'); board(st);
  }
  /* the list of those who got this far. It lives on the server when there is one, otherwise on this machine */
  /* API: a small script that keeps the sheet. GET gives the list, POST adds one line. Without it the list stays on this machine */
  const API = /*API*/'https://script.google.com/macros/s/AKfycbzjwc-wCyn4qmljYgVfHKuUMgJljFgPX2IvRTnnDEzkouh_lWjRS-RnzVc7vLvMoU7K/exec'/*END*/;
  const LB = { k: 'ekp_board', me: 'ekp_me', loc() { try { return JSON.parse(localStorage.getItem(this.k)) || []; } catch (e) { return []; } }, name(v) { try { if (v) localStorage.setItem(this.me, v); return v || localStorage.getItem(this.me) || ''; } catch (e) { return v || ''; } },
    keep(r) { const l = this.loc(); l.push(r); l.sort((a, b) => b.s - a.s); try { localStorage.setItem(this.k, JSON.stringify(l.slice(0, 20))); } catch (e) { } }, c: null, at: 0,
    async top() { if (!API) return this.loc(); if (this.c && Date.now() - this.at < 45000) return this.c; const r = await fetch(API + '?n=20', { signal: AbortSignal.timeout?.(12000) }), j = await r.json(); if (!Array.isArray(j.top)) throw 0; this.at = Date.now(); this.n = j.n; return this.c = j.top; },
    async send(o) { const r = await fetch(API, { method: 'POST', body: JSON.stringify(o), headers: { 'Content-Type': 'text/plain' }, signal: AbortSignal.timeout?.(20000) }), j = await r.json(); if (!j.ok) throw new Error(j.why || 'no'); this.c = j.top || null; this.at = Date.now(); return j; } };
  /* how far people get: one line per browser and step, no name, no id. Not in the Android app, not for those who ask not to be counted */
  const on = API && !window.APP && !window.__notest && !navigator.webdriver && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1';
  function count(c, o = {}) { if (!on) return; try { const k = 'ekp_c', l = JSON.parse(localStorage.getItem(k) || '{}'); if (/[?&]say=0/.test(location.search)) l.off = 1; if (!l.off && (c === 'out' || !l[c])) { const h = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }, H = location.hostname; const m_ = JSON.stringify({ c, w: /itch/.test(H) ? 'itch.io' : H, r: h(document.referrer).slice(0, 30), l: ctx.set.lang, m: matchMedia('(pointer:coarse)').matches ? 1 : 0, ...o }); if (c !== 'out' || !navigator.sendBeacon?.(API, m_)) fetch(API, { method: 'POST', mode: 'no-cors', keepalive: true, body: m_ }).catch(() => { }); if (c !== 'out') l[c] = 1; } localStorage.setItem(k, JSON.stringify(l)); } catch (e) { } }
  function ranked(L, rows, n, mine) { L.textContent = ''; rows.slice().sort((a, b) => b.s - a.s).slice(0, n).forEach(r => { const li = document.createElement('li'); if (mine && r.n === mine.n && +r.s === +mine.s) li.className = 'mine'; for (const x of [clean(r.n), tm(+r.t || 0), String(+r.s || 0)]) { const q = document.createElement('span'); q.textContent = x; li.append(q); } L.append(li); }); }
  async function ranks(el, n) { if (!el) return; const L = el.querySelector('.lbd'), z = el.querySelector('.rk0'), go = r => { if (!el.isConnected) return; ranked(L, r, n); z.hidden = r.length > 0; }; go(LB.c || LB.loc()); const tell = () => { const q = el.querySelector('.rkn'), a = LB.n; if (q && a && a[0] >= 50) { q.textContent = t('u_cnt').replace('#', a[0]).replace('#', a[1]); q.hidden = false; } }; tell(); if (API) try { go(await LB.top()); tell(); } catch (e) { } }
  const clean = s => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18);
  async function board(st) {
    const el = $('brd'); if (!el) return; let sent = 0, mine = null;
    el.innerHTML = `${API ? `<p class="ld">${t(st.sg ? 'u_ld2' : 'u_ld')}</p>` : ''}<form class="bf" autocomplete="on" novalidate><label>${t('u_nm')}<input id="bn" name="nickname" maxlength="18" spellcheck="false" autocomplete="nickname"></label>${API ? `<label>${t('u_ml')} ${st.sg ? '' : `<small>${t('u_opt')}</small>`}<input id="be" name="email" type="email" maxlength="80" autocomplete="email" inputmode="email"></label><label class="ck"><input id="bc" type="checkbox"><span>${t('u_mk')}</span></label>` : ''}${bt('sign', t(st.sg ? 'u_ok' : 'u_sg'))}<p id="bs" role="status"></p></form><ol class="lbd"></ol>`;
    const L = el.querySelector('.lbd'), S = v => { const q = $('bs'); if (q) q.textContent = v; };
    el.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => { sfx('ui', .6); acts[b.dataset.do]?.(b); })); $('bn').value = LB.name();
    el.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') { e.stopPropagation(); if (e.key === 'Enter' && e.target.type !== 'checkbox') { e.preventDefault(); acts.sign(); } } }); el.querySelector('form').addEventListener('submit', e => e.preventDefault());
    ranked(L, LB.loc(), 6); if (API) LB.top().then(r => el.isConnected && !mine && ranked(L, r, 6)).catch(() => { });
    acts.sign = async () => {
      if (sent) return; const n = clean($('bn').value), e = $('be')?.value.trim() || ''; if (!n) { S(t('u_me0')); $('bn').focus(); return; }
      if (e && !/^\S+@\S+\.\S{2,}$/.test(e)) { S(t('u_me1')); $('be').focus(); return; } if (st.sg && !e) { S(t('u_me1')); $('be').focus(); return; } if (e && !$('bc').checked) { S(t('u_me2')); $('bc').focus(); return; }
      sent = 1; LB.name(n); mine = { n, s: st.score, t: Math.floor(st.time) }; let rows = null;
      if (API) { S(t('u_wait')); try { rows = (await LB.send({ ...mine, k: st.kills, m: st.n, d: st.diff, x: st.deaths, l: ctx.set.lang, ...(e ? { e, ok: 1 } : {}) })).top; } catch (q) { sent = 0; S(t('u_me3')); return; } }
      if (!st.sg) LB.keep(mine); PEND.set(e ? { done: 1 } : API ? { score: st.score, time: st.time, kills: st.kills, n: st.n, diff: st.diff, deaths: st.deaths, sg: 1 } : null); if (!el.isConnected) return; el.querySelector('.bf').hidden = true; el.querySelector('.ld')?.remove(); const r = rows || LB.loc(); ranked(L, r.some(q => q.n === mine.n && +q.s === mine.s) ? r : [...r.slice(0, 5), mine], 6, mine); const p = document.createElement('p'); p.textContent = t(e ? 'u_mok' : 'u_sok'); el.prepend(p); oc.querySelector('[data-do="again"]')?.focus({ preventScroll: true });
    };
  }
  /* a question that waits in the corner */
  let akT = 0; function ask(q, o, pick) { let e = $('askc'); if (!e) { e = document.createElement('div'); e.id = 'askc'; e.setAttribute('role', 'group'); document.body.append(e); } clearTimeout(akT); if (!q) { if (!e.classList.contains('done')) e.classList.remove('on'); return; } e.className = ''; const K = inp.dev === 'pad' ? ['◀', '▶'] : ['1', '2']; e.innerHTML = `<p>${esc(q)}</p>${o.map((c, i) => `<button tabindex="-1" data-i="${i}">${inp.dev === 'touch' ? '' : `<kbd>${K[i]}</kbd>`}<b>${esc(c[0])}</b><small>${esc(c[1])}</small></button>`).join('')}`; e.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); pick(+b.dataset.i); })); requestAnimationFrame(() => e.classList.add('on')); }
  function askState(s) { const e = $('askc'); if (!e) return; e.classList.toggle('dim', s === 1); e.classList.toggle('gone', s === 2); }
  function askDone(n) { const e = $('askc'); if (!e) return; e.classList.add('done'); e.querySelectorAll('button')[n]?.classList.add('got'); akT = setTimeout(() => e.classList.remove('on', 'done'), 1700); }
  function choice(L, q) { acts = {}; L.forEach((c, i) => acts['c' + i] = () => { close(); c.run(); }); show('choice', `${q ? `<p class="ask st">${esc(q)}</p>` : ''}<nav class="chc st">${L.map((c, i) => c.sub ? `<div class="cq">${bt('c' + i, c.text)}<small>${esc(c.sub)}</small></div>` : bt('c' + i, c.text)).join('')}</nav>`, '', null); sk.hidden = true; }

  /* ================= film ================= */
  const shd = $('shd'), cap = $('cap'), sk = $('sk'), qte = $('qte'), ttl = $('card'), dead = $('dead'), epi = $('epi'); let cineOn = 0, skT = 0, Q = null, epT = 0, ttT = 0, deadT = 0;
  /* a line is a string, or {t, by, work?} as in lang.js: quotation, then author and work, small */
  const src = l => [l.by && esc(l.by), l.work && esc(l.work)].filter(Boolean).join(', '), quote = (l, c = '') => typeof l === 'string' ? `<blockquote class="${c}"><p>${esc(l)}</p></blockquote>` : `<blockquote class="${c}"><p>${esc(l.t ?? l.q)}</p></blockquote>`;
  let capG = null, capK = '';
  /* on a phone the words stay between the two thumbs */
  const midT = () => { if (inp.dev !== 'touch' || B.classList.contains('portrait') || cineOn) return null; const p = document.querySelector('#pad [data-a=throw]').getBoundingClientRect(), q = $('rng')?.getBoundingClientRect(), a = q && q.width ? Math.min(q.right, innerWidth * .27) + 12 : innerWidth * .24, z = p.width ? p.left - 12 : innerWidth * .68, H = innerHeight; return { size: Math.max(15.5, Math.min(24, H * .044)), wrap: z - a, x: (a + z) / 2 / innerWidth, y: 1 - 12 / H, ay: 1 }; };
  function caption(l) {
    const on = !!l && (ctx.set.sub || (l && l.force)), s = on ? (typeof l === 'string' ? l : l.t ?? l.q) : ''; if (s === capK && capG) return; capG?.end(); capG = null; capK = s; cap.textContent = s; if (!s) return;
    const po = B.classList.contains('portrait'); capG = GR.say({ text: s, mat: l.mat || mat(), style: 'quote', size: Math.max(21, fsz(.046)), wrap: Math.min(innerWidth * (po ? .86 : l.w || .62), 980), x: po ? .5 : l.x || .5, y: l.y && !po ? l.y : cineOn ? .775 : po ? .20 : .925, hold: 1e9, in: 1.1, out: .9, share: .7, ...(midT() || {}) });
  }
  function cinema(v) { cineOn = v; B.classList.toggle('cine', !!v); sk.hidden = !v; if (v) { skT = 3; sk.innerHTML = `${gl(inp.dev === 'pad' ? 'pause' : 'ok')}<span>${t('u_skip')}</span>`; $('tip').classList.remove('on'); } else { caption(''); qteEnd(); } }
  sk.addEventListener('click', () => ctx.do.skip());
  /* {over, name, sub, hold}: the letters come down like dust, each at its own time */
  let titG = null; const titleOff = () => { titG?.end?.(.5); titG = null; };
  function title(o) {
    const po = B.classList.contains('portrait'), m = o.mat || mat(), n = [...o.name].length, st = o.style === 'arez' ? 'arez' : 'big', k = st === 'arez' ? .23 : .13, s = (o.small ? .62 : 1) * Math.min(innerHeight * k, innerWidth * (po ? .92 : .80) / (n * .92)), y = o.y ?? .66, h = o.hold ?? 4.2; ttl.setAttribute('aria-label', o.name);
    if (o.over) GR.say({ text: o.over, mat: m, style: 'small', size: Math.max(17, s * .24), x: .5, y: y - s * .95 / innerHeight, hold: h, in: .8, share: .3 }); titG = GR.say({ text: o.name, latin: o.latin, mat: m, style: st, size: s, x: .5, y, hold: h, in: 1.3, out: 1.4 }); if (o.sub) GR.say({ text: o.sub, mat: m, style: 'small', size: Math.max(18, s * .20), x: .5, y: y + s * .92 / innerHeight, hold: h - .5, in: 1.5, share: .3 });
  }
  /* a line alone on black, for the start of a chapter */
  function epigraph(l, d = 5) { epi.innerHTML = quote(l); epi.className = 'on'; epT = d; }
  function qteStart(q) {
    Q = { ...q, m: q.mode || 'tap' }; qte.innerHTML = `<div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="g" cx="60" cy="60" r="44"/><circle class="tm" cx="60" cy="60" r="55" pathLength="100"/><circle class="f" cx="60" cy="60" r="47.500" pathLength="100"/></svg><span data-g="${q.act}">${glyph(q.act)}</span></div><p><b>${esc(q.word || '')}</b><small>${t('u_' + Q.m)}</small></p>`;
    qte.className = 'on ' + Q.m; qte.dataset.a = q.act; shd.className = 'on'; fitQte(); sfx('pick', .7);
  }
  /* keep the moment clear of the caption and the letterbox, whatever the window */
  function fitQte() { if (!Q) return; const h = innerHeight, bot = Math.min(cap.classList.contains('on') ? cap.getBoundingClientRect().top : h, h - parseFloat(getComputedStyle(B, '::after').height || 0)), top = parseFloat(getComputedStyle(B, '::before').height || 0), H = qte.offsetHeight, y = Math.max(top + 8, bot - H - 12); qte.style.top = y + 'px'; qte.style.left = `clamp(80px, ${Q.x ?? 50}%, calc(100% - 80px))`; }
  function qteStep(time, fillV) { if (!Q) return; qte.querySelector('.tm').style.strokeDashoffset = (cl(time) * 100).toFixed(1); qte.querySelector('.f').style.strokeDashoffset = (100 - cl(fillV) * 100).toFixed(1); }
  const qteWin = () => qte.classList.add('win'), qteEnd = () => { Q = null; qte.className = ''; shd.className = ''; };
  qte.addEventListener('pointerdown', e => { e.preventDefault(); if (Q) ctx.press(qte.dataset.a); }); for (const q of ['pointerup', 'pointercancel']) qte.addEventListener(q, () => ctx.rel(qte.dataset.a));
  function death(line) { const n = t('u_deadT'); dead.innerHTML = `<div class="big" aria-label="${n}">${[...n].map((c, i) => `<i aria-hidden="true" style="--x:${(i - (n.length - 1) / 2).toFixed(1)};--y:${((i * 5) % 7) / 7}">${c}</i>`).join('')}</div>${line ? quote(line) : ''}<button id="dgo">${gl('act')}<span>${t('u_again')}</span></button>`; dead.className = 'on'; deadT = 1; cue('death'); GR.clear(); const s = Math.min(innerHeight * .13, innerWidth * .105); deadG = [GR.say({ text: n, mat: 'ash', style: 'big', size: s, x: .5, y: .36, hold: 1e9, in: 2.2, out: .6 }), line ? GR.say({ text: line.t ?? line, mat: 'ash', style: 'quote', size: Math.max(20, fsz(.042)), wrap: Math.min(innerWidth * .84, 820), x: .5, y: .56, hold: 1e9, in: 2.8, out: .6, share: .7 }) : null]; }
  dead.addEventListener('click', () => ctx.do.revive());
  let deadG = [];
  const undead = () => { for (const g of deadG) g?.end(); deadG = []; dead.className = ''; deadT = 0; };

  /* ================= hud ================= */
  const hud = $('hud'), vit = $('vit'), bs = $('bs'), prm = $('prm'), tip = $('tip'), lkd = $('lkd'), bars = $('bars'), hurtE = $('hurt'), toastE = $('toast');
  const c = {}, set = (e, k, v) => { const id = e.id + k; if (c[id] !== v) { c[id] = v; e.style.setProperty(k, v); return 1; } return 0; }, r3 = v => cl(v).toFixed(3);
  let nearK = '', nearG = null; let shown = 0, vT = 0, tipT = 0, lagP = 1, lagB = 1, prev = {}, bossD = 0, bossDT = 0, tsT = 0, fbs = new Map();
  { $('flk').innerHTML = `<span id="fls"></span>${gl('tea')}`; $('pwr').innerHTML = planet('phs') + gl('art'); $('ich').innerHTML = icon('heart'); $('ics').innerHTML = icon('foot');
    document.querySelectorAll('#pad [data-a]').forEach(b => { const a = b.dataset.a; b.innerHTML = a === 'art' ? planet('phs2') : a === 'tea' ? icon('flask') + '<em></em>' : TI[a] ? `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${TI[a]}</svg>` + (a === 'jump' ? '<span></span>' : '') : icon(a); b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('dn'); if (ctx.set.vib) try { navigator.vibrate?.(a === 'strike' ? 8 : 12); } catch (q) { } if (a === 'jump' && b.classList.contains('act')) { b._a = 'act'; ctx.press('act'); return; } b._a = a; ctx.press(a); if (a === 'strike') hold(b); }); for (const q of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(q, () => { if (b.classList.contains('dn')) { b.classList.remove('dn'); if (a === 'strike') unhold(b); ctx.rel(b._a || a); } }); });
    $('bz').innerHTML = icon('pause'); $('bz').addEventListener('click', () => ctx.do.pause()); prm.addEventListener('pointerdown', e => { if (inp.dev === 'touch') { e.preventDefault(); ctx.press('act'); setTimeout(() => ctx.rel('act'), 120); } }); }
  /* the blow falls at once; kept under the thumb it is followed by the heavy one */
  function hold(b) { clearInterval(b._h); const t0 = performance.now(); b._h = setInterval(() => { const k = Math.min(1, Math.max(0, (performance.now() - t0 - 120) / 300)); b.style.setProperty('--hold', k); if (k >= 1) { clearInterval(b._h); ctx.press('heavy'); if (ctx.set.vib) try { navigator.vibrate?.(22); } catch (q) { } setTimeout(() => { ctx.rel('heavy'); b.style.setProperty('--hold', 0); }, 160); } }, 24); }
  function unhold(b) { clearInterval(b._h); b.style.setProperty('--hold', 0); }
  function hudOn(v) { shown = !!v; hud.classList.toggle('on', shown); $('pad').classList.toggle('on', shown); $('bz').hidden = !shown; if (shown) { vT = 3.500; labels(); } else { tipT = 0; tip.classList.remove('on'); } }
  const thE = [];
  function labels() { document.querySelectorAll('#pad [data-a]').forEach(b => b.setAttribute('aria-label', t('u_' + b.dataset.a))); $('bz').setAttribute('aria-label', t('u_pause')); }
  let lang0 = '', nrT = '', lkT = null;
  function hudT(s) { const j = document.querySelector('#pad [data-a=jump]'), n = s.near && shown ? (s.near.ic && s.near.ic !== 'pass' && t('i_' + s.near.ic)) || s.near.text || '' : null, k = n === null ? '' : 'x' + n; if (k !== nrT) { nrT = k; j.classList.toggle('act', !!k); j.querySelector('span').textContent = n || ''; j.querySelector('svg').innerHTML = k ? TI.act : TI.jump; } const L = !!s.lock; if (L !== lkT) { lkT = L; document.querySelector('#pad [data-a=lock]').classList.toggle('held', L); } }
  /* s: see HudState in HANDOFF.md */
  function update(dt, s) { if (inp.dev === 'touch') hudT(s);
    if (!s) GR.step(dt);
    if (lang0 !== ctx.set.lang) { lang0 = ctx.set.lang; document.documentElement.lang = lang0; labels(); relabel(); prev.near = 0; }
    if (screen === 'settings') drawOrb(dt); anchored(dt);
    if (screen === 'menu' && !B.classList.contains('far') && (idleT += dt) > 18) { B.classList.add('far'); cue('menu.far', { sun: sunAt() }); }
    if (cineOn) { skT -= dt; sk.classList.toggle('on', skT > 0); } if (ttT > 0 && (ttT -= dt) <= 0) ttl.className = 'off'; if (epT > 0 && (epT -= dt) <= 0) epi.className = ''; if (tsT > 0 && (tsT -= dt) <= 0) toastE.classList.remove('on');
    if (tipT > 0 && ttT <= 0 && (tipT -= dt) <= 0) tip.classList.remove('on'); if (!s) return;
    hud2(s, dt); GR.step(dt); const hp = s.hp / s.mhp, st = s.sta / s.msta, full = Math.min(1, s.power); lagP = hp > lagP ? hp : Math.max(hp, lagP - dt * .45);
    if (Math.abs(hp - (prev.hp ?? hp)) > .002 || st < .55 || s.flasks !== prev.fl || s.near || (full >= 1) !== (prev.pw >= 1) || full > (prev.pw ?? full) + .04) vT = 3.500; if (s.combat || hp < .35) vT = Math.max(vT, 2); vT -= dt;
    vit.classList.toggle('on', vT > 0); vit.classList.toggle('low', hp < .35 && hp > 0); hurtE.classList.toggle('low', shown && hp < .3 && hp > 0);
    set(hud, '--hp', r3(hp)); set(hud, '--hl', r3(lagP)); set(hud, '--st', r3(st)); set(hud, '--w', (s.mhp / 100).toFixed(2));
    if (prev.fl !== s.flasks || prev.fm !== s.maxFlasks) { $('fls').innerHTML = Array.from({ length: s.maxFlasks }, (_, i) => icon('flask', i < s.flasks ? 'full' : '')).join(''); const e = document.querySelector('#pad [data-a=tea]'); e.classList.toggle('no', !s.flasks); e.querySelector('svg').classList.toggle('full', s.flasks > 0); e.querySelector('em').textContent = s.flasks; $('flk').classList.toggle('no', !s.flasks); }
    const ph = Math.round(full * 40); if (prev.ph !== ph || prev.hp0 !== s.hasPower) { const d = phase(full); for (const id of ['phs', 'phs2']) $(id).querySelector('path').setAttribute('d', d); $('pwr').hidden = !s.hasPower; const rd = full >= 1; for (const e of [$('pwr'), $('pe')]) { e.classList.toggle('rdy', rd); } $('pe').hidden = !s.hasPower; prev.hp0 = s.hasPower; }
    if (hp < prev.hp - .002) { vit.classList.remove('hit'); void vit.offsetWidth; vit.classList.add('hit'); }
    prev = { ...prev, hp, fl: s.flasks, fm: s.maxFlasks, ph, pw: full };
    /* boss: red is life, pale is footing, and both run out. The same two bars as yours */
    const b = s.boss; bs.classList.toggle('on', !!b?.on && shown); if (b?.on) { const h = b.hp / b.mhp; if (prev.bn !== b.name + b.epithet) { prev.bn = b.name + b.epithet; $('bnm').innerHTML = `${esc(b.name)}${b.epithet ? ` <small>${esc(b.epithet)}</small>` : ''}`; lagB = h; prev.bh = h; } if (h < prev.bh - .0005) { bossD += (prev.bh - h) * b.mhp; bossDT = 1.600; } prev.bh = h; if (bossDT > 0) { bossDT -= dt; $('bdm').textContent = Math.round(bossD); if (bossDT <= 0) bossD = 0; } $('bdm').classList.toggle('on', bossDT > 0); lagB = h > lagB ? h : bossDT > 1 ? lagB : Math.max(h, lagB - dt * .3); set(bs, '--bh', r3(h)); set(bs, '--bl', r3(lagB)); set(bs, '--bp', r3(b.footing)); bs.classList.toggle('brk', !!b.broken); }
    /* the target mark; when a stance is broken it asks for the blow */
    const L = shown && s.lock; lkd.style.display = L ? '' : 'none'; if (L) { lkd.style.transform = `translate(${L.x * innerWidth}px,${L.y * innerHeight}px)`; if (prev.lb !== !!L.broken) { prev.lb = !!L.broken; lkd.classList.toggle('brk', prev.lb); } }
    { const T_ = s.thr || []; for (let i = 0; i < 3; i++) { let e = thE[i]; if (!e) { e = thE[i] = document.createElement('i'); e.className = 'thr'; document.body.append(e); } const q = T_[i]; e.classList.toggle('on', !!q && shown); if (q) { e.classList.toggle('red', !!q.r); e.style.transform = `translate(-50%,-50%) rotate(${(-q.a).toFixed(3)}rad) translateY(-34vmin) scale(${(.7 + .5 * q.k).toFixed(2)})`; } } }
    for (const f of s.foes || []) { let e = fbs.get(f.id); if (!e) { e = document.createElement('div'); e.className = 'fb'; e.innerHTML = '<i></i><u></u>'; bars.append(e); fbs.set(f.id, e); e._ = { h: 1, t: 0 }; } const q = e._; if (f.hp !== q.h || f.footing !== q.f) { if (f.hp < q.h || (q.f ?? 1) > f.footing) q.t = 3; q.h = f.hp; q.f = f.footing; e.style.setProperty('--h', r3(f.hp)); e.style.setProperty('--p', r3(f.footing)); } q.t -= dt; const on = shown && f.on && f.hp > 0 && (q.t > 0 || f.locked || f.aw); if (q.on !== on) { q.on = on; e.classList.toggle('on', on); } if (on) e.style.transform = `translate(${f.x * innerWidth}px,${f.y * innerHeight}px)`; }
    { const q = $('ltk').getBoundingClientRect(), z = $('btk').getBoundingClientRect(), hh = innerHeight < 480 ? 11 : 15; GR.hud({ on: shown && vT > 0, hp: cl(hp), st: cl(st), dust: s.dust, pw: full, hasPw: false, fl: s.flasks, fm: inp.dev === 'touch' ? 0 : s.maxFlasks, box: { x: q.left + hh * 1.9, y: q.top, w: q.width, h: hh }, boss: { on: !!b?.on && shown && !s.tgt, hp: b ? b.hp / b.mhp : 0, heat: b ? 1 - b.footing : 0, broken: b?.broken, name: b?.name, box: { x: z.left, y: z.top + 2, w: z.width, h: hh + 2 } } }); }
    if (s.near && shown && s.near.at && inp.dev !== 'touch') { if (nearK !== s.near.key) { nearK = s.near.key; nearG?.end(.4); sign('act', { at: s.near.at, t: 1e9, mat: 'ember', ic: s.near.ic || 'pass', tx: s.near.ic && s.near.ic !== 'pass' ? t('i_' + s.near.ic) : s.near.text }); nearG = sigs.get('act')?.g; } } else if (nearK) { nearK = ''; nearG = null; unsign('act'); }
    const nk = shown && s.near ? s.near.key + ctx.set.lang : ''; if (prev.near !== nk) { prev.near = nk; prm.classList.toggle('on', !!nk); if (nk) prm.innerHTML = /\{/.test(s.near.text) ? fill(s.near.text) : gl('act') + ' ' + s.near.text; }
  }
  /* angle: 0 = from ahead, clockwise, in radians. amount 0..1 */
  function hurt(angle = 0, amount = .5) { hurtE.style.setProperty('--a', angle + 'rad'); if (still.matches) return; hurtE.firstElementChild.animate([{ opacity: .35 + .5 * cl(amount) }, { opacity: 0 }], { duration: 420 + 380 * amount, easing: 'ease-out' }); }
  function showTip(s, d = 2.600) { const p = String(s).replace(/\{\w+\}/g, '').trim(); capG?.end(); capK = ''; capG = GR.say({ text: p, mat: mat(), style: '', size: Math.max(19, fsz(.036)), wrap: innerWidth * .7, x: .5, y: .82, hold: d, share: .5, ...(midT() || {}) }); return; tip.innerHTML = `<span>${fill(s)}</span>`; tip.classList.remove('on'); void tip.offsetWidth; tip.classList.add('on'); tipT = d; }
  /* ================= lessons without sentences =================
     A sign hangs on the thing it is about: on the blade that is coming, on the hand with the flask, on the ground under you.
     The drawing is the act, the small mark is the button. Doing it once is what makes it go. */
  const sigs = new Map(), sgE = $('sigs');
  const PA = { throw: ['M4 20L15 9M12 5L19 12M15 9L20 4', 'M3 11A9 9 0 0 1 7 5'], strike: ['M20 4L8.5 15.5', 'M5 12L12 19M8.5 15.5L4.5 19.5'], heavy: ['M12 2V15.5M6 10L12 16L18 10', 'M3 20.5H21'], parry: ['M4.5 4.5H19.5V11.5C19.5 16 16.5 19 12 21.2C7.5 19 4.5 16 4.5 11.5Z'], roll: ['M19.5 12A7.5 7.5 0 1 1 15.5 5.35', 'M12.5 6.8L16.2 5.7L15.2 2'], jump: ['M3.5 20.5C5 10 9 5 13.5 5C17 5 19 8 20 12.5', 'M16 10.5L20.2 13.2L22 8.6'], lock: ['M4 8.5V4H8.5M15.5 4H20V8.5M20 15.5V20H15.5M8.5 20H4V15.5', 'M10 12A2 2 0 1 0 14 12A2 2 0 1 0 10 12Z'], tea: ['M8.5 3.5H15.5M10 3.5V9L5.4 16.8A2.7 2.7 0 0 0 8 20.5H16A2.7 2.7 0 0 0 18.6 16.8L14 9V3.5', 'M7 14.5H17'], art: ['M4 12A8 8 0 1 0 20 12A8 8 0 1 0 4 12Z', 'M12 0V2M12 22V24M0 12H2M22 12H24M3.5 3.5L5 5M19 19L20.5 20.5M3.5 20.5L5 19M19 5L20.5 3.5'], act: ['M12 3C9 8 6 10 6 14.5A6 6 0 0 0 18 14.5C18 10 15 8 12 3Z'] };
  /* the button itself, drawn by the same hand: a mouse with one side burning, a key, a round pad button */
  function mark(c, a) {
    const d = inp.dev, box = (s, X) => { c.font = `700 20px "Sofia Sans Semi Condensed","Ysabeau Office",sans-serif`; const w = Math.max(30, c.measureText(s).width + 16); c.lineWidth = 2; c.strokeRect(X + 1, 7, w, 28); c.fillText(s, X + 1 + (w - c.measureText(s).width) / 2, 28); return X + w + 8; }, mouse = (X, r) => { c.lineWidth = 2; c.stroke(new Path2D(`M${X + 13} 2A12 12 0 0 1 ${X + 25} 14V28A12 12 0 0 1 ${X + 1} 28V14A12 12 0 0 1 ${X + 13} 2Z`)); c.fill(new Path2D(r ? `M${X + 15} 5A9 9 0 0 1 ${X + 22} 14V19H${X + 15}Z` : `M${X + 11} 5A9 9 0 0 0 ${X + 4} 14V19H${X + 11}Z`)); return X + 32; }, disc = (X, s, p) => { c.lineWidth = 2; c.beginPath(); c.arc(X + 17, 21, 16, 0, 7); c.stroke(); if (p) { c.save(); c.translate(X + 5, 9); c.stroke(new Path2D(p)); c.restore(); } else { c.font = `700 20px "Sofia Sans Semi Condensed","Ysabeau Office",sans-serif`; c.fillText(s, X + 17 - c.measureText(s).width / 2, 28); } return X + 40; };
    if (d === 'pad') { const f = inp.fam, i = { act: 0, jump: 0, roll: 1, tea: 2, art: 3 }[a]; if (i !== undefined) return f === 'ps' ? disc(0, '', ['M6 6L18 18M18 6L6 18', 'M5 12A7 7 0 1 0 19 12A7 7 0 1 0 5 12Z', 'M6 6H18V18H6Z', 'M12 5L19 17H5Z'][i]) : disc(0, (f === 'nin' ? 'BAYX' : 'ABXY')[i]); if (a === 'lock') return disc(0, 'R'); return box({ xbox: { strike: 'RB', parry: 'LB', heavy: 'RT', throw: 'LT' }, ps: { strike: 'R1', parry: 'L1', heavy: 'R2', throw: 'L2' }, nin: { strike: 'R', parry: 'L', heavy: 'ZR', throw: 'ZL' } }[f][a] || '', 0); }
    if (a === 'strike') return inp.mouse ? mouse(0, 0) : box('J', 0); if (a === 'parry') return inp.mouse ? mouse(0, 1) : box('L', 0); if (a === 'heavy') return inp.mouse ? mouse(box('Shift', 0), 0) : box('K', 0);
    return box({ roll: t('u_space'), jump: 'C', act: 'F', tea: 'R', art: 'E', lock: 'Q', throw: 'G' }[a] || '', 0);
  }
  const ICP = { rest: ['M12 3C9 8 6 10 6 14.5A6 6 0 0 0 18 14.5C18 10 15 8 12 3Z', 'M4 22H20'], read: ['M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20C15 18 18 18 21 19V5C18 4 15 4 12 6V20'], sit: ['M4 13H20M6 13V20M18 13V20M4 8H20'], pass: ['M6 21V4H18V21M3 21H21M14.5 12.5V13'] };
  function sign(a, o) {
    for (const k of [...sigs.keys()]) unsign(k); const tch = inp.dev === 'touch', c0 = document.createElement('canvas').getContext('2d'), mw = tch ? 0 : mark(c0, a), tx = o.tx || '', tw = tx ? (c0.font = '600 19px "Ysabeau Office",Georgia,serif', c0.measureText(tx).width + 14) : 0, g = GR.say({ mat: o.mat || (/hot/.test(o.c || '') ? 'ember' : mat()), size: 40, w: 62 + (tch ? 0 : 26 + mw) + tw, h: 62, icx: 30, icy: 32, draw: c => { c.save(); c.translate(4, 6); c.scale(2.2, 2.2); c.lineWidth = 1.55; c.lineJoin = 'miter'; for (const p of (o.ic && ICP[o.ic]) || PA[a] || []) c.stroke(new Path2D(p)); c.restore(); if (!tch) { c.globalAlpha = .7; c.fillRect(62, 31, 16, 1.6); c.globalAlpha = 1; c.save(); c.translate(84, 10); mark(c, a); c.restore(); } if (tx) { c.font = '600 19px "Ysabeau Office",Georgia,serif'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(tx, 62 + (tch ? 0 : 26 + mw) + 8, 32); } }, at: o.at, ax: tch ? .5 : .30, ay: .5, hold: o.t ?? 5, in: .38, out: .7, ring: o.ring, share: .4 });
    if (tch) document.querySelector(`#pad [data-a=${a === 'heavy' ? 'strike' : a === 'act' ? 'jump' : a}]`)?.classList.add('call'); sigs.set(a, { g, t: (o.t ?? 5) + .4 });
  }
  function unsign(a) { document.querySelector(`#pad [data-a=${a === 'heavy' ? 'strike' : a === 'act' ? 'jump' : a}]`)?.classList.remove('call'); const s = sigs.get(a); if (!s) return; sigs.delete(a); s.g.end(); }
  /* ================= names =================
     Nobody here is introduced twice in the same hand. The way a name is written is what is wrong with its owner. */
  let nmG = null; const NM = {half:'sand',turn:'sand',dry:'sand',type:'signal',cut:'bronze',lag:'sand',hush:'light'};
  function name(o) { nmG?.end(.5); const s = o.style === 'hush' ? fsz(.09) : Math.max(27, Math.min(60, fsz(.062))); nmG = GR.say({ text: o.text, style: o.style, mat: NM[o.style] || mat(), size: s, at: o.at, x: .5, y: o.y ?? .27, ay: o.at ? .9 : .5, hold: o.t ?? 3.4, in: o.style === 'turn' ? 1.9 : o.style === 'type' ? .7 : 1.15, out: 1.1 }); }
  function anchored(dt) { for (const [a, s] of sigs) if ((s.t -= dt) <= 0) unsign(a); }
  function toast(a, b = '') { const po = B.classList.contains('portrait'), s = Math.max(20, fsz(.040)); toastE.textContent = a + ' ' + b; if (a) GR.say({ text: a, mat: 'ember', style: 'big', size: s * 1.15, x: .5, y: po ? .20 : .17, hold: b ? 5 : 2.4, share: .4 }); if (b) GR.say({ text: b, mat: mat(), style: 'quote', size: s, wrap: Math.min(innerWidth * .84, 820), x: .5, y: (po ? .20 : .17) + s * 1.9 / innerHeight, hold: 5, in: 1.6, share: .6 }); return; toastE.innerHTML = `<small>${esc(a)}</small>${b ? `<span>${esc(b)}</span>` : ''}`; toastE.classList.remove('on'); void toastE.offsetWidth; toastE.classList.add('on'); tsT = 3.600; }
  function load(v, err) { $('ldp').querySelector('path').setAttribute('d', phase(v)); if (err) $('ldm').textContent = err; if (v >= 1 && !err) $('ld').classList.add('off'); }
  addEventListener('resize', fitQte);
  $('ldp').innerHTML = '<svg class="ic pl" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.900"/><path class="f" d=""/></svg>';

  /* two quick taps are two blows, never a closer look */
  { const ok = e => e.target.closest?.('input,textarea,select'); let tE = 0; for (const n of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) document.addEventListener(n, e => { if (!ok(e)) e.preventDefault(); }, { passive: false }); document.addEventListener('touchend', e => { const n = performance.now(); if (!ok(e) && n - tE < 420 && e.cancelable) { e.preventDefault(); const b = e.target.closest?.('button:not(:disabled)'); if (b && open()) b.click(); } tE = n; }, { passive: false }); document.addEventListener('touchmove', e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); }
  /* lying down */
  { const L = $('lie'), tr = ctx.set.lang === 'tr'; L.querySelector('b').textContent = tr ? 'Telefonu yan çevir' : 'Turn your phone sideways'; L.querySelector('button').textContent = tr ? 'Dik oynamak istiyorum' : 'Play upright anyway'; L.querySelector('button').addEventListener('click', () => B.classList.add('upr')); let done = 0; addEventListener('pointerup', async e => { if (done || e.pointerType !== 'touch' || B.classList.contains('upr') || e.target.closest?.('#lie button')) return; done = 1; try { await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }); await screen_.orientation?.lock?.('landscape'); } catch (_) { } }, true); }
  return { count, ask, askState, askDone, hint, note: toast2, leaf, tut, news, goal, beasts, menu, settings, controls, credits, codex, classCard, stars, restCard, pauseCard, endCard, choice, close, open, nav, onKey,
    hud: hudOn, update, tip: showTip, tipOff: () => { tipT = 0; tip.classList.remove('on'); }, toast, hurt, load,
    sign, unsign, name, paint: () => GR.paint(), fonts: () => GR.ready(), clearNames: () => { capK = ''; capG = null; GR.clear(); nmG?.end(.4); nmG = null; for (const a of [...sigs.keys()]) unsign(a); }, cinema, caption, title, titleOff, epigraph, death, undead, skipHint: v => { sk.hidden = !v; }, qte: { start: qteStart, step: qteStep, win: qteWin, end: qteEnd },
    input: { poll, set: setDevice, glyph, fill, get dev() { return inp.dev; }, get family() { return inp.fam; }, get pad() { return inp.pad; } }, sunAt, tone: v => { B.dataset.tone = v; }, get screen() { return screen; } };
}
