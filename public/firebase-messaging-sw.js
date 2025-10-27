// Service Worker for Firebase Cloud Messaging Background Messages
// This handles push notifications when the app is in the background or closed

// Handle background messages from FCM
self.addEventListener('push', (event) => {
  console.log('[Service Worker] Push received:', event);

  let notificationTitle = 'New Notification';
  let notificationOptions = {
    body: 'You have a new message',
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    tag: 'default-notification',
    requireInteraction: false,
  };

  if (event.data) {
    try {
      const data = event.data.json();
      console.log('[Service Worker] Push data:', data);
      
      // Extract notification details
      if (data.notification) {
        notificationTitle = data.notification.title || notificationTitle;
        notificationOptions = {
          ...notificationOptions,
          body: data.notification.body || notificationOptions.body,
          icon: data.notification.icon || notificationOptions.icon,
          image: data.notification.image,
          badge: data.notification.badge || notificationOptions.badge,
          tag: data.notification.tag || notificationOptions.tag,
          requireInteraction: data.notification.requireInteraction || false,
        };
      }
      
      // Add custom data
      if (data.data) {
        notificationOptions.data = data.data;
      }
      
      // Add click action if provided
      if (data.fcmOptions?.link) {
        notificationOptions.data = {
          ...notificationOptions.data,
          click_action: data.fcmOptions.link,
        };
      }
    } catch (error) {
      console.error('[Service Worker] Error parsing push data:', error);
    }
  }

  event.waitUntil(
    self.registration.showNotification(notificationTitle, notificationOptions)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('[Service Worker] Notification clicked:', event);
  event.notification.close();

  const clickAction = event.notification.data?.click_action || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Check if there's an open window
        for (const client of clientList) {
          if (client.url.includes(self.location.origin) && 'focus' in client) {
            return client.focus();
          }
        }

        // If no window is open, open a new one
        if (clients.openWindow) {
          return clients.openWindow(clickAction);
        }
      })
  );
});

// Handle notification close
self.addEventListener('notificationclose', (event) => {
  console.log('[Service Worker] Notification closed:', event);
});
