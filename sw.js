const CACHE = 'scum-hunter-v2';

const FILES = [
    './',
    'index.html',
    'home.html',
    'check.html',
    'check-history.html',
    'verified.html',
    'scam-alerts.html',
    'courses.html',
    'course.html',
    'my-courses.html',
    'pricing.html',
    'payment.html',
    'wallet.html',
    'report.html',
    'reports.html',
    'report-details.html',
    'learn.html',
    'scam-quiz.html',
    'leaderboard.html',
    'about.html',
    'contact.html',
    'faq.html',
    'settings.html',
    'notifications.html',
    'profile.html',
    'admin.html',
    'manifest.json',
    'app.js',
    'stk.js',
    'style.css',
    'icon.png'
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE).then(c => c.addAll(FILES))
    );
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(ks => Promise.all(
            ks.map(k => k !== CACHE ? caches.delete(k) : null)
        ))
    );
    self.clients.claim();
});

self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('index.html')))
    );
});
