// Keep installs up to date. Never persist save data or private audio.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  if (!request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(request, {cache: 'no-cache'}).catch(() => new Response(
    '<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>殘響樂章</title><body style="background:#21182f;color:#f3e7ff;font:18px system-ui;text-align:center;padding:12vh 1em"><h2>無名輪迴・殘響樂章</h2><p>目前無法連線，請確認網路後重新開啟遊戲。</p><p><a style="color:#e4c2ff" href="./">重新連線</a></p></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
