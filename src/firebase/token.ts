import { getToken, type Messaging } from 'firebase/messaging';

export async function requestPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    throw new Error('This browser does not support notifications');
  }

  return Notification.requestPermission();
}

export async function getRegistrationToken(messaging: Messaging): Promise<string | null> {
  try {
    const vapidKey = import.meta.env.VITE_VAPID_KEY;
    
    if (!vapidKey || vapidKey === 'your_vapid_key_here') {
      throw new Error('VAPID key is not configured in .env file');
    }

    const currentToken = await getToken(messaging, { vapidKey });
    
    if (currentToken) {
      return currentToken;
    } else {
      console.log('No registration token available. Request permission to generate one.');
      return null;
    }
  } catch (error) {
    console.error('An error occurred while retrieving token. ', error);
    throw error;
  }
}

