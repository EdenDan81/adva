// נדרש כדי ש-Chrome יציע "התקנה". לא שומר שום מידע, רק מעביר הלאה.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
