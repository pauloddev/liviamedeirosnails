/* >>> PREENCHA AQUI <<< */
const VIDEOS = Array.from({length: 8}, (_, i) => `assets/videos/${i + 1}`);  // cada item: .mp4 + .jpg (capa)

document.querySelectorAll('[data-wa]').forEach(a => {
  const url = `https://wa.me/${WHATSAPP}?text=${a.dataset.wa}`;
  if (WHATSAPP) a.href = url;
  else a.onclick = e => { e.preventDefault(); window.open(url, '_blank', 'noopener') };
});

/* carrossel: vídeo da vez em destaque, laterais em blur */
(() => {
  const flow = document.querySelector('.flow'), dots = document.querySelector('.dots');
  let cur = 0, seen = false, sound = false, x = null, swiped = false;
  const S = VIDEOS.map((src, i) => {
    const d = document.createElement('div'); d.className = 'slide';
    d.innerHTML = `<video data-src="${src}.mp4" poster="${src}.jpg" playsinline loop muted preload="none"></video><span class="snd">🔇 toque para ouvir</span>`;
    d.onclick = () => {
      if (swiped) return;
      if (i !== cur) return go(i);
      sound = !sound; play();
    };
    flow.appendChild(d); dots.appendChild(document.createElement('i')); return d;
  });
  function play() {
    S.forEach((s, i) => {
      const v = s.querySelector('video');
      if (i !== cur || !seen) return v.pause();
      if (!v.src) v.src = v.dataset.src;
      v.muted = !sound;
      v.play().catch(() => {});
      s.querySelector('.snd').textContent = sound ? '🔊 som ligado' : '🔇 toque para ouvir';
    });
  }
  function go(n) {
    const t = S.length; cur = (n + t) % t;
    S.forEach((s, i) => {
      s.className = 'slide' + (i === cur ? ' on' : i === (cur + 1) % t ? ' next' : i === (cur - 1 + t) % t ? ' prev' : '');
      dots.children[i].className = i === cur ? 'on' : '';
    });
    play();
  }
  document.querySelectorAll('#videos .nav button').forEach(b => b.onclick = () => go(cur + +b.dataset.d));
  flow.addEventListener('pointerdown', e => { x = e.clientX; swiped = false });
  flow.addEventListener('pointerup', e => {
    if (x !== null && Math.abs(e.clientX - x) > 40) { swiped = true; go(cur + (e.clientX < x ? 1 : -1)) }
    x = null;
  });
  flow.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() }, {threshold: .4}).observe(flow);
  go(0);
})();

/* partículas douradas */
(() => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const c = document.getElementById('sparks'), x = c.getContext('2d'); let W, H;
  const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight }; rs(); addEventListener('resize', rs);
  const P = Array.from({length: 18}, () => ({x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .6, v: Math.random() * .25 + .08}));
  (function f() {
    x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(176,128,60,.4)';
    P.forEach(p => { p.y -= p.v; if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W } x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.28); x.fill() });
    requestAnimationFrame(f);
  })();
})();

/* setinhas das avaliações */
(() => {
  const box = document.querySelector('.reviews'), cards = [...box.children];
  const pos = c => c.offsetLeft - cards[0].offsetLeft - (box.clientWidth - c.offsetWidth) / 2;
  document.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
    const mid = box.getBoundingClientRect().left + box.clientWidth / 2;
    const dist = c => { const r = c.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - mid) };
    const cur = cards.indexOf(cards.reduce((a, c) => dist(c) < dist(a) ? c : a));
    const n = (cur + +b.dataset.r + cards.length) % cards.length;
    box.scrollTo({left: pos(cards[n]), behavior: 'smooth'});
  });
})();
