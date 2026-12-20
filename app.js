// Mamin vodič: prezentacija. Bez zavisnosti, radi i bez interneta (osim slajda sa demoom uživo).
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const smanjenoKretanje = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PREZENTER = new URLSearchParams(location.search).has('prezenter');

  // ---------- ikone ----------
  function ikone(root = document) {
    $$('svg.ik[data-ik]', root).forEach(s => {
      s.setAttribute('viewBox', '0 0 24 24');
      s.setAttribute('aria-hidden', 'true');
      s.innerHTML = (window.IKONE || {})[s.dataset.ik] || '';
    });
  }
  const ik = n => `<svg class="ik" data-ik="${n}"></svg>`;

  // ---------- slajdovi ----------
  const stage = $('#stage');
  const slajdovi = $$('.slide');
  slajdovi.forEach((s, i) => {
    const okvir = document.createElement('div');
    okvir.className = 'slide-okvir';
    okvir.dataset.n = i + 1;
    s.before(okvir); okvir.append(s);
    $$('.a', s).forEach((el, j) => el.style.setProperty('--i', j));
    okvir.addEventListener('click', () => { if (document.body.classList.contains('pregled')) { pregled(false); idi(i); } });
  });
  let tren = 0;

  // ---------- tok kroz 5 odeljaka: šina sa koracima ----------
  const koraci = [['Danas', 'house'], ['Prati', 'history'], ['Pitaj', 'message-circle'], ['Otkrij', 'compass'], ['Zajednica', 'users']];
  $$('.slide.tok').forEach(s => {
    const k = +s.dataset.korak;
    const sina = document.createElement('nav');
    sina.className = 'sina';
    sina.setAttribute('aria-label', 'Odeljci aplikacije');
    sina.innerHTML = koraci.map(([n, i], j) =>
      `<span class="${j < k ? 'bio' : j === k ? 'sada' : ''}"><i>${ik(i)}</i>${n}</span>`).join('');
    sina.style.setProperty('--f', k / 4);
    s.append(sina);
  });

  // ---------- logotipi (slajd Partneri) ----------
  const brendovi = [['Chicco','chicco.svg'],['Zepter','zepter.svg'],['Violeta Double Care','violeta.png'],['Uriage','uriage.svg'],['Apivita','apivita.png'],['Pregnacare','pregnacare.png'],['Jonex Pharm apoteke','jonex.svg'],['Frida','frida.svg'],['PharmaS','pharmas.svg'],['Farmegra','farmegra.png'],['Azeta Bio','azeta.png'],['Cumlaude Lab','cumlaude.svg'],['Waya','waya.png'],['Nosko','nosko.svg'],['Nativa','nativa.png'],['4U Pharma','4u-pharma.png'],['Alpen Pharma Group','alpen.png'],['Biosave','biosave.svg'],['MVE','mve.png']];
  $('#logotipi').innerHTML = brendovi.map(([n, f]) => `<div class="logo"><img src="assets/brendovi/${f}" alt="${n}" loading="lazy"></div>`).join('');

  // ---------- uvertira: 20 aplikacija razbacano oko pitanja ----------
  // prave aplikacije koje mame koriste danas (ikone iz App Store kataloga, assets/aplikacije/)
  const aplikacije = [
    ['Flo', 'flo'], ['Clue', 'clue'], ['Ovia', 'ovia'], ['Premom', 'premom'], ['Pregnancy+', 'pregnancy-plus'], ['What to Expect', 'what-to-expect'], ['BabyCenter', 'babycenter'],
    ['Sprout', 'sprout'], ['Full Term', 'full-term'],
    ['Huckleberry', 'huckleberry'], ['Wonder Weeks', 'wonder-weeks'],
    ['Solid Starts', 'solid-starts'], ['Kinedu', 'kinedu'],
    ['BabySparks', 'babysparks'], ['Baby Daybook', 'baby-daybook'], ['Glow Baby', 'glow-baby'], ['Bebbo', 'bebbo'], ['Peanut', 'peanut'], ['Viber', 'viber'], ['ChatGPT', 'chatgpt']];
  // položaji (centar pločice na sceni 1920×1080) i nagib, ručno raspoređeni oko pitanja
  const mesta = [[170,170,-9],[440,135,7],[705,185,-4],[965,130,10],[1225,185,-7],[1490,140,5],[1755,175,-11],
    [300,390,6],[1625,395,-6],[140,590,-12],[1790,585,9],[330,780,-5],[1600,775,8],
    [175,955,8],[445,930,-10],[715,960,5],[985,935,-6],[1250,965,11],[1510,925,-4],[1765,950,7]];
  const uv = $('.uv-aplikacije');
  if (uv) uv.innerHTML = aplikacije.map(([n, f], j) => {
    const [x, y, r] = mesta[j];
    return `<div class="uv-app" style="left:${x}px;top:${y}px;--r:${r}deg;--dx:${960 - x}px;--dy:${560 - y}px;--j:${j};--k:${(j * 7) % 20}"><div class="uv-in"><img src="assets/aplikacije/${f}.jpg" alt=""><span>${n}</span></div></div>`;
  }).join('');

  // ---------- admin panel (slajd Kako smo radili): izmišljeni redovi, namerno zamagljeni ----------
  const traka = $('.pr-traka');
  if (traka) {
    const imena = ['jelena','milica','ana','marija','jovana','ivana','tamara','sanja','katarina','nevena','dragana','teodora','sara','mina','aleksandra','nina','maja','bojana','tijana','vesna'];
    const dom = ['gmail.com','yahoo.com','hotmail.com','outlook.com','icloud.com'];
    let x = 7; const sl = () => (x = (x * 9301 + 49297) % 233280) / 233280; // stalni „slučajni“ niz
    const red = j => {
      const ime = imena[Math.floor(sl() * imena.length)], br = Math.floor(sl() * 90 + 10);
      const kom = sl() > .25;
      return `<div class="pr-red"><span><i>${ime[0].toUpperCase()}</i><em>${ime}.${br}@${dom[Math.floor(sl() * dom.length)]}</em></span><span class="ok">${ik('check')}</span><span>${kom ? ik('message-square-heart') : ''}</span></div>`;
    };
    const redovi = Array.from({ length: 80 }, (_, j) => red(j)).join('');
    traka.innerHTML = redovi + redovi; // dva puta, da prelistavanje ide bez prekida
  }

  ikone();

  // ---------- brojanje (samo za velike brojke na slajdu) ----------
  const fmt = n => Math.round(n).toLocaleString('de-DE'); // tačka za hiljade, kao u srpskom
  function brojanje(slajd) {
    $$('[data-broj]', slajd).forEach(el => {
      const cilj = +el.dataset.broj, suf = el.dataset.sufiks || '';
      if (smanjenoKretanje || PREZENTER) { el.textContent = fmt(cilj) + suf; return; }
      const t0 = performance.now(), traj = 1400;
      const korak = t => {
        const p = Math.min(1, (t - t0) / traj), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(cilj * e) + suf;
        if (p < 1) requestAnimationFrame(korak);
      };
      requestAnimationFrame(korak);
    });
  }

  // ---------- demo uživo ----------
  const iframe = $('#demo-iframe');
  function ucitajDemo(silom) {
    if (PREZENTER) return;
    const tel = $('#demo-tel');
    tel.classList.toggle('bez-mreze', !navigator.onLine);
    if (!navigator.onLine) return;
    if (silom || !iframe.getAttribute('src')) iframe.src = iframe.dataset.src + (silom ? '?v=' + Date.now() : '');
  }
  $('#demo-osvezi')?.addEventListener('click', () => ucitajDemo(true));
  addEventListener('online', () => { if (slajdovi[tren].id === 's-demo') ucitajDemo(true); });
  addEventListener('offline', () => $('#demo-tel')?.classList.add('bez-mreze'));

  // ---------- navigacija ----------
  function idi(n, posalji = true) {
    n = Math.max(0, Math.min(slajdovi.length - 1, n));
    const bio = tren; tren = n;
    // između dva odeljka tok ide naniže (ili naviše kad se vraća)
    const oba = slajdovi[bio].classList.contains('tok') && slajdovi[n].classList.contains('tok');
    stage.dataset.smer = oba ? (n > bio ? 'dole' : 'gore') : '';
    if (bio !== n) slajdovi[n].dataset.faza = n < bio ? koraka(slajdovi[n]) : 0;
    slajdovi.forEach((s, i) => s.classList.toggle('active', i === n));
    primeniFazu(slajdovi[n]);
    // video u telefonu: svira samo na aktivnom slajdu, uvek od početka
    $$('video', stage).forEach(v => { if (!slajdovi[n].contains(v)) v.pause(); });
    if (!smanjenoKretanje && !document.body.classList.contains('pregled')) $$('video', slajdovi[n]).filter(v => !v.closest('.pr-scena')).forEach(v => { v.currentTime = 0; v.play().catch(() => {}); });
    if (bio !== n || !slajdovi[n].dataset.videno) { brojanje(slajdovi[n]); slajdovi[n].dataset.videno = 1; }
    $('#k-broj').textContent = `${n + 1} / ${slajdovi.length}`;
    $('#napredak').style.width = `${(n / (slajdovi.length - 1)) * 100}%`;
    history.replaceState(null, '', `${location.search}#${n + 1}`);
    // demo se učitava slajd ranije, da bude spreman
    const idDemo = slajdovi.findIndex(s => s.id === 's-demo');
    if (idDemo >= 0 && n >= idDemo - 1 && n <= idDemo) ucitajDemo(false);
    osveziPrezentera();
    if (posalji) posaljiDrugom({ tip: 'slajd', n });
  }
  // slajd sa data-koraka ima korake unutar sebe (uvertira: klik skuplja aplikacije u logo)
  function primeniFazu(s) {
    const f = +(s.dataset.faza || 0);
    $$('[data-k]', s).forEach(el => {
      const k = +el.dataset.k;
      el.classList.toggle('vidi', k <= f);
      el.classList.toggle('sada', k === f);
    });
    // veliki broj u sceni broji kad se scena pojavi
    $$('.sada [data-broj-k]', s).forEach(el => {
      const cilj = +el.dataset.brojK;
      if (smanjenoKretanje || PREZENTER) { el.textContent = cilj; return; }
      const t0 = performance.now();
      const korak = t => { const p = Math.min(1, (t - t0) / 1300); el.textContent = Math.round(cilj * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(korak); };
      requestAnimationFrame(korak);
    });
    $$('.pr-scena video', s).forEach(v => {
      if (v.closest('.sada') && s.classList.contains('active') && !smanjenoKretanje) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
    });
  }
  function postaviKorak(s, f) {
    s.dataset.faza = f;
    primeniFazu(s);
    if (posaljiKorak) posaljiDrugom({ tip: 'korak', n: tren, f });
    osveziPrezentera();
  }
  let posaljiKorak = true;
  const faza = s => +(s.dataset.faza || 0), koraka = s => +(s.dataset.koraka || 0);
  const napred = () => { const s = slajdovi[tren]; if (faza(s) < koraka(s)) postaviKorak(s, faza(s) + 1); else idi(tren + 1); };
  const nazad = () => { const s = slajdovi[tren]; if (faza(s) > 0) postaviKorak(s, faza(s) - 1); else idi(tren - 1); };

  // ---------- skaliranje ----------
  function skaliraj() {
    if (document.body.classList.contains('pregled')) {
      const ps = (Math.min(innerWidth, 2400) - 80 - 3 * 26) / 4 / 1920;
      document.documentElement.style.setProperty('--ps', ps);
      stage.style.transform = '';
      return;
    }
    if (PREZENTER) {
      const w = innerWidth * 0.58 - 60, h = innerHeight - 130;
      const s = Math.min(w / 1920, h / 1080);
      stage.style.transform = `scale(${s})`;
      $('#p-desno').style.left = `${40 + 1920 * s + 30}px`;
      return;
    }
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  addEventListener('resize', skaliraj);

  // ---------- pregled svih slajdova ----------
  function pregled(ukljuci = !document.body.classList.contains('pregled')) {
    document.body.classList.toggle('pregled', ukljuci);
    $$('.slide-okvir').forEach((o, i) => o.classList.toggle('tren', i === tren));
    skaliraj();
    if (ukljuci) $$('.slide-okvir')[tren].scrollIntoView({ block: 'center' });
  }

  // ---------- ceo ekran ----------
  function ceoEkran() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }

  // ---------- prezenter ----------
  let prezProzor = null;
  function posaljiDrugom(poruka) {
    try {
      if (PREZENTER && window.opener) window.opener.postMessage({ mv: 1, ...poruka }, '*');
      else if (prezProzor && !prezProzor.closed) prezProzor.postMessage({ mv: 1, ...poruka }, '*');
    } catch (e) { /* prozor zatvoren */ }
  }
  addEventListener('message', e => {
    const d = e.data; if (!d || !d.mv) return;
    if (d.tip === 'slajd') idi(d.n, false);
    if (d.tip === 'korak') { if (tren !== d.n) idi(d.n, false); posaljiKorak = false; postaviKorak(slajdovi[d.n], d.f); posaljiKorak = true; }
    if (d.tip === 'spreman' && !PREZENTER) { posaljiDrugom({ tip: 'slajd', n: tren }); posaljiDrugom({ tip: 'korak', n: tren, f: faza(slajdovi[tren]) }); }
  });
  function otvoriPrezentera() {
    if (PREZENTER) return;
    prezProzor = window.open(`${location.pathname}?prezenter#${tren + 1}`, 'mv-prezenter', 'width=1280,height=760');
  }
  let start = Date.now();
  function osveziPrezentera() {
    if (!PREZENTER) return;
    const s = slajdovi[tren], sl = slajdovi[tren + 1];
    $('#p-naslov').textContent = `${tren + 1} / ${slajdovi.length} · ${s.dataset.naslov}`;
    $('#p-sledeci').textContent = faza(s) < koraka(s) ? (s.id === 's-uvertira' ? (faza(s) === 0 ? 'Klik: iskaču aplikacije' : 'Klik: aplikacije se skupljaju u logo') : `Klik: korak ${faza(s) + 1} od ${koraka(s)}`) : sl ? sl.dataset.naslov : 'Kraj prezentacije';
    $('#p-beleske').innerHTML = $('.notes', s)?.innerHTML || '<p>Nema beležaka.</p>';
  }
  if (PREZENTER) {
    document.body.classList.add('prezenter');
    document.title = 'Prezenter · Mamin vodič';
    $('#p-napred').addEventListener('click', napred);
    $('#p-nazad').addEventListener('click', nazad);
    $('#p-reset').addEventListener('click', () => { start = Date.now(); });
    const dv = n => String(n).padStart(2, '0');
    setInterval(() => {
      const t = Math.floor((Date.now() - start) / 1000);
      $('#p-proteklo').textContent = `${dv(Math.floor(t / 60))}:${dv(t % 60)}`;
      const d = new Date(); $('#p-sat').textContent = `${dv(d.getHours())}:${dv(d.getMinutes())}`;
    }, 500);
    posaljiDrugom({ tip: 'spreman' });
  }

  // ---------- tastatura i miš ----------
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (document.body.classList.contains('pregled')) {
      if (k === 'Escape' || k === 'o' || k === 'O') pregled(false);
      return;
    }
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) {
      if (k === 'Enter' && e.target.closest('button, a')) return;
      e.preventDefault(); napred();
    } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); nazad(); }
    else if (k === 'Home') idi(0);
    else if (k === 'End') idi(slajdovi.length - 1);
    else if (k === 'f' || k === 'F') ceoEkran();
    else if (k === 'p' || k === 'P') otvoriPrezentera();
    else if (k === 'o' || k === 'O' || k === 'g' || k === 'G') pregled(true);
    else if (k === '?') $('#pomoc').classList.toggle('vidi');
    else if (k === 'Escape') $('#pomoc').classList.remove('vidi');
  });
  let misT;
  addEventListener('mousemove', () => {
    document.body.classList.add('mis');
    clearTimeout(misT); misT = setTimeout(() => document.body.classList.remove('mis'), 2200);
  });
  $('#k-napred').addEventListener('click', napred);
  $('#k-nazad').addEventListener('click', nazad);
  $('#k-ceo').addEventListener('click', ceoEkran);
  $('#k-prez').addEventListener('click', otvoriPrezentera);
  $('#k-pregled').addEventListener('click', () => pregled(true));

  // ---------- start ----------
  skaliraj();
  const izHasha = parseInt(location.hash.slice(1), 10);
  idi(Number.isFinite(izHasha) ? izHasha - 1 : 0, false);
  if (!PREZENTER && !sessionStorage.getItem('mv-pomoc')) {
    $('#pomoc').classList.add('vidi'); sessionStorage.setItem('mv-pomoc', 1);
    setTimeout(() => $('#pomoc').classList.remove('vidi'), 6000);
  }
})();
