const C = 'igry3-64ae803032', F = ["./","art/card-lasso.webp","art/card-obzhory.webp","art/icon-lasso.png","art/icon-obzhory.png","art/ob-abc.webp","art/ob-back.webp","art/ob-cards.webp","art/ob-critters.webp","art/ob-dino.webp","art/ob-extra.webp","art/ob-food.webp","art/ob-glyphs.webp","art/ob-pet.webp","art/ob-sea.webp","art/ob-space.webp","art/ob-sweet.webp","art/ob-ui.webp","art/ob-w56.webp","art/ob-w57.webp","art/ob-w67.webp","art/ob-w68.webp","art/ob-w78.webp","boot.js","common.css","fonts/rubik.woff","fonts/slab.woff","index.html","index.js","lasso.en.webmanifest","lasso.html","lasso.js","lasso.webmanifest","licenses.txt","music/lasso.js","music/obzhory.js","obzhory.en.webmanifest","obzhory.html","obzhory.js","obzhory.webmanifest","privacy-en.html","privacy.html"];
// Игра всегда открывается из последней версии, скачанной целиком. Новая докачивается рядом, по файлу, с того же места после обрыва,
// и включается только полной; тогда страницы получают 'fresh' и сами перезапускаются в меню
const has = async (n, u) => !!await (await caches.open(n)).match(u), names = async () => (await caches.keys()).filter(n => /^igry[0-9]?-/.test(n) && n !== C).reverse();
// полный ли кэш: метка ready, а у версий до неё - первые две (они ставились только целиком) или все 41 файл
const whole = async n => await has(n, 'ready') || /^igry-(70a8|40f1)/.test(n) || !/^igry3/.test(n) && (await (await caches.open(n)).keys()).length >= 41;
let ready, busy;
const isReady = async () => ready ||= await has(C, 'ready');
const pick = async () => { if (await isReady()) return C; for (const n of await names()) if (await whole(n)) return n; };
const fill = () => busy ||= (async () => {
  if (await isReady()) return; const c = await caches.open(C), q = [...F];
  await Promise.all([1, 2].map(async () => { for (let u; u = q.shift();) if (!await c.match(u)) { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(u); await c.put(u, r); } }));
  await c.put('ready', new Response('1')); ready = true; for (const n of await names()) await caches.delete(n);
  for (const w of await clients.matchAll({ type: 'window' })) w.postMessage('fresh');
})().catch(() => { }).finally(() => { busy = null; });
addEventListener('install', () => { skipWaiting(); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('message', e => e.waitUntil(fill()));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(pick().then(async n => n && await (await caches.open(n)).match(e.request, { ignoreSearch: true }) || fetch(e.request)).catch(() => fetch(e.request))); e.waitUntil(fill());
});
