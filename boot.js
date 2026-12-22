// Запуск: если игра не стартовала, экран не остаётся пустым, а говорит, что случилось. Игра после первого кадра ставит window.BOOTED
(() => {
  const ru = (navigator.languages?.length ? navigator.languages : [navigator.language || '']).map(l => /^(ru|be|kk)\b/i.test(l) ? 1 : /^en\b/i.test(l) ? 2 : 0).find(Boolean) === 1, errs = []; let box;
  const show = async bad => {
    if (window.BOOTED || !bad && errs.length) return;
    if (!box) { box = document.createElement('div'); box.style.cssText = 'position:fixed;inset:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px;text-align:center;font:600 18px/1.45 system-ui,sans-serif;color:#1d2b4f;background:#eef3fc'; document.body.append(box); }
    const p = document.createElement('p'); p.style.margin = '0'; p.textContent = bad ? (ru ? 'Игра не запустилась. Прогресс цел. Пришли этот экран автору.' : 'The game did not start. Your progress is safe. Please send this screen to the author.') : (ru ? 'Загружается, подожди немного' : 'Loading, please wait'); box.replaceChildren(p); if (!bad) return;
    const info = document.createElement('p'); info.style.cssText = 'margin:0;font:13px/1.5 monospace;word-break:break-word;user-select:text'; let kept = ''; try { for (const n of await caches.keys()) kept += ' ' + n + ':' + (await (await caches.open(n)).keys()).length; } catch (e) { kept = ' ' + e.message; }
    info.textContent = [...errs.slice(0, 4), document.readyState + (navigator.onLine ? ' online' : ' offline') + (navigator.serviceWorker?.controller ? ' sw' : '') + (window.sessionStorage?.getItem('rescue') ? ' rescue' : ''), kept, await navigator.storage?.estimate?.().then(q => (q.usage / 1e6).toFixed(1) + '/' + (q.quota / 1e6 | 0) + ' MB').catch(() => '') || '', navigator.userAgent.replace(/^Mozilla\/5\.0 /, '')].join(' | ');
    const b = document.createElement('button'); b.textContent = ru ? 'Попробовать ещё раз' : 'Try again'; b.style.cssText = 'font:inherit;padding:14px 24px;border:0;border-radius:14px;color:#fff;background:#2b5fd0'; b.onclick = () => location.reload(); box.append(info, b);
  };
  const fail = m => { errs.push(m); show(true); };
  addEventListener('error', e => { if (e.target !== window && !/SCRIPT/.test(e.target.tagName)) return; if (/music\//.test(e.target.src || '')) return; fail(e.target.src ? 'no file ' + e.target.src.split('/').pop() : e.message + ' ' + (e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno); }, true);
  addEventListener('unhandledrejection', e => { if (!window.BOOTED) fail('promise ' + (e.reason?.message || e.reason)); });
  // телефон застрял на прежнем загрузчике, а тот ждёт сеть: один раз снимаем его и ставим свежий, он откроет последнюю целую версию. Прогресс лежит в localStorage и не затрагивается
  const sw = location.protocol !== 'file:' && navigator.serviceWorker;
  if (sw) {
    sw.addEventListener('controllerchange', () => { if (!window.BOOTED && sessionStorage.getItem('rescue') === '1') { sessionStorage.setItem('rescue', '2'); location.reload(); } });
    if (!sw.controller) sw.register('sw.js').catch(() => { });
    else setTimeout(async () => { if (window.BOOTED || sessionStorage.getItem('rescue')) return; sessionStorage.setItem('rescue', '1'); const r = await sw.getRegistration(); if (await r?.unregister()) location.reload(); }, 9000);
  }
  setTimeout(() => show(false), 4000); setTimeout(() => { if (!window.BOOTED) show(true); }, 25000);
  const done = setInterval(() => { if (window.BOOTED) { clearInterval(done); box?.remove(); } }, 200);
})();
