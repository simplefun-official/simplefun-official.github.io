(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const con = document.getElementById('console');
setTimeout(() => con.classList.add('on'), reduce ? 0 : 1500);
con.addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (!b) return; con.classList.add('on'); con.classList.toggle('color', b.dataset.k === 'a'); });
addEventListener('keydown', e => { const k = e.key.toLowerCase();
  if (k === 'arrowright') location.href = con.querySelector('.dpad .r').getAttribute('href');
  else if (k === 'arrowleft') location.href = con.querySelector('.dpad .l').getAttribute('href');
  else if (k === 'a') con.classList.add('color'); else if (k === 'b') con.classList.remove('color'); });
const io = new IntersectionObserver(es => es.forEach(en => { const v = en.target; if (en.isIntersecting) { if (!reduce) v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 });
document.querySelectorAll('video[data-auto]').forEach(v => io.observe(v));
const sc = document.getElementById('sc');
addEventListener('scroll', () => { const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight); sc.textContent = String(Math.round(p*1000)*10).padStart(6, '0'); }, { passive: true });

})();
