// ไว้ให้ติดตั้งเป็นแอปได้เท่านั้น ไม่เก็บแคช (แก้หน้าแล้วได้ของใหม่ทันที)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
