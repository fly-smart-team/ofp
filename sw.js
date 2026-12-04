/* 종료: 기존 설치본의 저장 내용을 지우고 스스로 해제합니다. (202612041452) */
const VERSION = 'ofpx-202612041452';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
