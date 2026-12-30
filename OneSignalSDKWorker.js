/* OneSignal + متجر حسين عيسى — Service Worker موحّد لإشعارات شاشة القفل والجهاز */
try {
    importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
} catch (e) {}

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
