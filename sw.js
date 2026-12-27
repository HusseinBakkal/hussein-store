/* Service Worker لمتجر حسين عيسى — إشعارات الجهاز الحقيقية (Android • iPhone PWA • PC) */
const FIREBASE_DB_URL = 'https://hussein-store-2455d-default-rtdb.firebaseio.com';

self.addEventListener('install', function () {
    self.skipWaiting();
});

self.addEventListener('activate', function (event) {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('message', function (event) {
    const data = event && event.data;
    if (!data || data.type !== 'SHOW_STORE_NOTIFICATION') return;
    const title = data.title || 'متجر حسين عيسى';
    const options = {
        body: data.body || '',
        icon: data.icon || './icon.png',
        badge: data.badge || './icon.png',
        tag: data.tag || ('hi_notif_' + Date.now()),
        renotify: true,
        requireInteraction: false,
        vibrate: [200, 100, 200],
        dir: 'rtl',
        lang: 'ar',
        data: {
            url: data.url || './index.html',
            productId: data.productId || ''
        }
    };
    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('push', function (event) {
    let payload = {};
    try {
        payload = event.data ? event.data.json() : {};
    } catch (e) {
        payload = { body: event.data ? event.data.text() : '' };
    }
    const title = payload.title || '🔔 إشعار جديد من متجر حسين عيسى';
    const body = payload.body || 'اضغط لفتح المتجر ومشاهدة العرض الجديد';
    event.waitUntil(
        self.registration.showNotification(title, {
            body: body,
            icon: payload.icon || './icon.png',
            badge: './icon.png',
            tag: payload.tag || ('hi_push_' + Date.now()),
            renotify: true,
            vibrate: [200, 100, 200],
            dir: 'rtl',
            lang: 'ar',
            data: { url: payload.url || './index.html', productId: payload.productId || '' }
        })
    );
});

self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url) || './index.html';
    const productId = (event.notification.data && event.notification.data.productId) || '';
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
            for (let i = 0; i < clientList.length; i++) {
                const client = clientList[i];
                if ('focus' in client) {
                    if (productId) {
                        try { client.postMessage({ type: 'OPEN_PRODUCT_FROM_NOTIF', productId: productId }); } catch (e) {}
                    }
                    return client.focus();
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(targetUrl);
            }
        })
    );
});
