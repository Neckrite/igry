if (location.protocol === 'https:' && navigator.serviceWorker) navigator.serviceWorker.register('sw.js').catch(() => { });
document.getElementById('how').hidden = !(/iPhone|iPad|Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) || navigator.standalone === true;
// тот же выбор языка, что в lang.js
if ((navigator.languages?.length ? navigator.languages : [navigator.language || '']).map(l => /^(ru|be|kk)\b/i.test(l) ? 'ru' : /^en\b/i.test(l) ? 'en' : '').find(Boolean) !== 'ru') { document.documentElement.lang = 'en'; document.title = 'Two games'; for (const e of document.querySelectorAll('[data-en]')) e.textContent = e.dataset.en; document.querySelector('footer a').href = 'privacy-en.html'; }
