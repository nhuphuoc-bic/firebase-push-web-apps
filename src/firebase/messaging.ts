import { getMessaging, onMessage } from 'firebase/messaging';

export function setupForegroundMessageHandler(messaging: ReturnType<typeof getMessaging>) {
  onMessage(messaging, (payload) => {
    console.log('Message received in foreground:', payload);
    
    // Create a notification if permission is granted
    if ('Notification' in window && Notification.permission === 'granted') {
      const notificationTitle = payload.notification?.title || 'New Message';
      const notificationOptions = {
        body: payload.notification?.body || 'You have a new message',
        icon: payload.notification?.icon || '/icon-192x192.png',
        badge: '/badge-72x72.png',
        tag: payload.messageId || 'default',
        data: payload.data,
      };

      new Notification(notificationTitle, notificationOptions);
    }

    return payload;
  });
}

