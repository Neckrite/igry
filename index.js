if (location.protocol !== 'file:' && navigator.serviceWorker) {
  let had = !!navigator.serviceWorker.controller; const sw = navigator.serviceWorker, look = () => sw.getRegistration().then(r => r?.update()).catch(() => { });
  const fill = () => sw.ready.then(r => r.active.postMessage('fill')); sw.register('sw.js').then(look, () => { }); fill(); sw.addEventListener('controllerchange', fill); sw.addEventListener('message', e => { if (e.data === 'fresh') { if (had) location.reload(); had = true; } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); });
}
document.getElementById('how').hidden = !(/iPhone|iPad|Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) || navigator.standalone === true;
// тот же выбор языка, что в lang.js
if ((navigator.languages?.length ? navigator.languages : [navigator.language || '']).map(l => /^(ru|be|kk)\b/i.test(l) ? 'ru' : /^en\b/i.test(l) ? 'en' : '').find(Boolean) !== 'ru') { document.documentElement.lang = 'en'; document.title = 'Three games'; for (const e of document.querySelectorAll('[data-en]')) e.textContent = e.dataset.en; for (const a of document.querySelectorAll('footer a')) a.href = a.href.replace('.html', '-en.html'); }
