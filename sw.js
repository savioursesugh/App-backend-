// Progressive Web App Service Worker
const CACHE_NAME = 'connectsphere-pro-v1';
const urlsToCache = [
    '/', '/index.html', '/styles.css', '/script.js', '/colors.css'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});

// Push notifications
self.addEventListener('push', event => {
    const options = {
        body: event.data ? event.data.text() : 'New activity on ConnectSphere!',
        icon: '/icon-192.png',
        badge: '/badge.png',
        vibrate: [100, 50, 100],
        data: { date: new Date().toISOString() }
    };
    event.waitUntil(self.registration.showNotification('ConnectSphere', options));
});
