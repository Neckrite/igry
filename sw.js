const C = 'igry2-3586fdce5b', F = ["./","art/card-lasso.webp","art/card-obzhory.webp","art/icon-lasso.png","art/icon-obzhory.png","art/ob-abc.webp","art/ob-back.webp","art/ob-cards.webp","art/ob-critters.webp","art/ob-dino.webp","art/ob-extra.webp","art/ob-food.webp","art/ob-glyphs.webp","art/ob-pet.webp","art/ob-sea.webp","art/ob-space.webp","art/ob-sweet.webp","art/ob-ui.webp","art/ob-w56.webp","art/ob-w57.webp","art/ob-w67.webp","art/ob-w68.webp","art/ob-w78.webp","common.css","fonts/rubik.woff","fonts/slab.woff","index.html","index.js","lasso.en.webmanifest","lasso.html","lasso.js","lasso.webmanifest","licenses.txt","music/lasso.js","music/obzhory.js","obzhory.en.webmanifest","obzhory.html","obzhory.js","obzhory.webmanifest","privacy-en.html","privacy.html"];
// новая версия включается сразу, файлы докачиваются потом: один сорванный файл не держит игрока на старой. Старый кэш живёт, пока новый не собран целиком
let ready, busy; const isReady = async () => ready ||= !!await (await caches.open(C)).match('ready');
const fill = () => busy ||= (async () => {
  if (await isReady()) return; const c = await caches.open(C), q = [...F];
  await Promise.all([1, 2, 3, 4].map(async () => { for (let u; u = q.shift();) if (!await c.match(u)) { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(u); await c.put(u, r); } }));
  await c.put('ready', new Response('1')); ready = true; for (const n of await caches.keys()) if (/^igry2?-/.test(n) && n !== C) await caches.delete(n);
})().catch(() => { }).finally(() => { busy = null; });
// пока кэш не собран: сеть, без сети - прошлая версия целиком. shortcut: при зависшей сети ждём её таймаут
const net = async q => {
  try { const r = await fetch(q.url, { cache: 'no-cache' }); if (r.ok) return r; } catch { }
  for (const n of [...(await caches.keys()).filter(n => /^igry2?-/.test(n) && n !== C).reverse(), C]) { const r = await (await caches.open(n)).match(q, { ignoreSearch: true }); if (r) return r; }
  return Response.error();
};
addEventListener('install', () => { skipWaiting(); });
// версии до 1.2.1 (кэш igry-) не умеют перезапускаться сами: перезапускаем их отсюда. navigate не ждём, иначе activate заблокирует сам себя
addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).some(n => n.startsWith('igry-')); await clients.claim();
  if (old) for (const w of await clients.matchAll({ type: 'window' })) if (w.navigate) w.navigate(w.url).catch(() => { });
})()));
addEventListener('message', e => e.waitUntil(fill()));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(isReady().then(async ok => ok && await (await caches.open(C)).match(e.request, { ignoreSearch: true }) || net(e.request))); e.waitUntil(fill());
});
