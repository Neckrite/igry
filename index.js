if (location.protocol === 'https:' && navigator.serviceWorker) navigator.serviceWorker.register('sw.js').catch(() => { });
document.getElementById('how').hidden = !(/iPhone|iPad|Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) || navigator.standalone === true;
