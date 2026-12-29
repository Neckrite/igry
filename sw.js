const C = 'igry3-49e4cd0bbe8c', F = {"./":"c8bbbaffbaec","art/card-klyaksa.webp":"f998ce868a34","art/card-lasso.webp":"cdbcc3116ad7","art/card-obzhory.webp":"d6c3d8a0cbfa","art/icon-klyaksa.png":"2083f01cd52e","art/icon-lasso.png":"a51d1b6f7c0b","art/icon-obzhory.png":"a9fe0a53de5a","art/ob-abc.webp":"74cdfdecf32d","art/ob-back.webp":"7cffe0038de7","art/ob-bugs.webp":"573e9fc8b28c","art/ob-cards.webp":"fb22788cbb13","art/ob-critters.webp":"bcdb22a9b803","art/ob-dino.webp":"69307345e675","art/ob-extra.webp":"e94ddbc0de0e","art/ob-fest.webp":"eaa012f9ea5d","art/ob-food.webp":"bfb005eed394","art/ob-forest.webp":"2fb9b3cf0e97","art/ob-garden.webp":"13cbd095173d","art/ob-glyphs.webp":"982a8bee651c","art/ob-hats.webp":"f66c1d042dce","art/ob-monster.webp":"7ae31b37e4ce","art/ob-pet.webp":"f4051838a276","art/ob-safari.webp":"eda356d0f29d","art/ob-sea.webp":"0c5bf9a8d90e","art/ob-space.webp":"61b0c4e78829","art/ob-sweet.webp":"d3d302ce764d","art/ob-t_beach.webp":"312b11bc6542","art/ob-t_candy.webp":"6635bf71a77b","art/ob-t_circus.webp":"c5813b82912d","art/ob-t_forest.webp":"6a9318fb3420","art/ob-t_galaxy.webp":"36ec726a2ee8","art/ob-t_garden.webp":"2383710a4a54","art/ob-t_jungle.webp":"ffc48b5508bd","art/ob-t_meadow.webp":"3cc255eb8aae","art/ob-t_monster.webp":"ef0403f6fe03","art/ob-t_party.webp":"9e97fbc0e1bf","art/ob-t_pumpkin.webp":"32db3820b708","art/ob-t_rainbow.webp":"d1d1ef351f7b","art/ob-t_savanna.webp":"a25417fad6d6","art/ob-t_volcano.webp":"c311aee8930a","art/ob-t_winter.webp":"02ba5266a761","art/ob-ui.webp":"327a77f4c5b8","art/ob-w56.webp":"4fad25a0b306","art/ob-w57.webp":"ee6c0aedd7f4","art/ob-w67.webp":"13a119c2713f","art/ob-w68.webp":"251b29bb9773","art/ob-w78.webp":"95c079f6a741","art/ob-wear.webp":"3e77de20510f","art/ob-winter.webp":"bf00f70d6e61","boot.js":"ed902fa67562","common.css":"be3e4e7bd501","fonts/dela-cyrillic.woff2":"6054d5dce068","fonts/dela-latin.woff2":"ff448d1575af","fonts/golos-cyrillic.woff2":"ef32457ecf53","fonts/golos-latin.woff2":"74dcae960c89","fonts/rubik.woff":"a4bc743c59cf","fonts/slab.woff":"374e57ab1f0f","index.html":"c8bbbaffbaec","index.js":"406e7d3ac044","klyaksa.css":"c06b70d36ed7","klyaksa.en.webmanifest":"b6a6077629e3","klyaksa.html":"c31f55b70130","klyaksa.js":"fb1d5fded918","klyaksa.webmanifest":"4d7b10bf8a61","lasso.en.webmanifest":"6456faa41f79","lasso.html":"99f2192f5ea4","lasso.js":"863f97560d0b","lasso.webmanifest":"4a2b978ddbb6","licenses-klyaksa.txt":"e137f97ee12c","licenses-lasso.txt":"57fe77dccd02","licenses-obzhory.txt":"f062ccbeb29d","music/klyaksa.js":"cbba22552034","music/lasso.js":"27c1bf556de9","music/obzhory.js":"2b7204945c1b","obzhory.en.webmanifest":"66797345fe29","obzhory.html":"8fe80c3896ad","obzhory.js":"2f04c97f0e8b","obzhory.webmanifest":"ffe52cb3cbc2","privacy-klyaksa-en.html":"87f907ed8a66","privacy-klyaksa.html":"7cf2f5604a5a","privacy-lasso-en.html":"174121d3318d","privacy-lasso.html":"49be21571612","privacy-obzhory-en.html":"c5fbc4d8744e","privacy-obzhory.html":"d4a26c85a59f"};
// Игра всегда открывается из последней версии, скачанной целиком. Новая докачивается рядом, по файлу, с того же места после обрыва,
// и включается только полной; тогда страницы получают 'fresh' и сами перезапускаются в меню
const has = async (n, u) => !!await (await caches.open(n)).match(u), names = async () => (await caches.keys()).filter(n => /^igry[0-9]?-/.test(n) && n !== C).reverse();
// полный ли кэш: метка ready, а у версий до неё - первые две (они ставились только целиком) или все 41 файл
const whole = async n => await has(n, 'ready') || /^igry-(70a8|40f1)/.test(n) || !/^igry3/.test(n) && (await (await caches.open(n)).keys()).length >= 41;
let ready, busy;
const isReady = async () => ready ||= await has(C, 'ready');
const pick = async () => { if (await isReady()) return C; for (const n of await names()) if (await whole(n)) return n; };
const sum = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-1', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 12);
// файл берём из любой прошлой копии, если он не менялся (в том числе из недокачанной), и только иначе из сети
const take = async u => {
  for (const n of await names()) { const r = await (await caches.open(n)).match(u); if (!r) continue; const b = await r.arrayBuffer(); if (await sum(b) === F[u]) return [b, r]; }
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 45000);
  try { const r = await fetch(u, { cache: 'reload', signal: stop.signal }), b = await r.arrayBuffer(); if (r.ok && await sum(b) === F[u]) return [b, r]; throw new Error(u); } finally { clearTimeout(t); }
};
const fill = () => busy ||= (async () => {
  if (await isReady()) return; const c = await caches.open(C), q = Object.keys(F); let miss = 0;
  await Promise.all([1, 2].map(async () => { for (let u; u = q.shift();) if (!await c.match(u)) try { const [b, r] = await take(u); await c.put(u, new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } })); } catch { miss++; } }));
  if (miss) return; await c.put('ready', new Response('1')); ready = true; for (const n of await names()) await caches.delete(n);
  for (const w of await clients.matchAll({ type: 'window' })) w.postMessage('fresh');
})().catch(() => { }).finally(() => { busy = null; });
addEventListener('install', () => { skipWaiting(); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('message', e => e.waitUntil(fill()));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(pick().then(async n => n && await (await caches.open(n)).match(e.request, { ignoreSearch: true }) || fetch(e.request)).catch(() => fetch(e.request))); e.waitUntil(fill());
});
