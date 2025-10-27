# Quick Setup Guide

## Step 1: Create Environment File

Create a `.env` file in the root directory:

```bash
touch .env
```

Edit `.env` and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
VITE_VAPID_KEY=your_vapid_key_here
```

### Where to Find Firebase Config Values

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (or create a new one)
3. Click the gear icon (⚙️) > Project Settings
4. Scroll down to "Your apps" section
5. Click on Web app (or create one)
6. Copy the configuration values
7. For VAPID key: Go to Project Settings > Cloud Messaging > Web Push certificates > Generate new key pair

### Important Notes

- The VAPID key is different from the FCM server key
- You can only generate ONE VAPID key per Firebase project
- If you already have a VAPID key, use that one
- The VAPID key is used for web push notifications only

## Step 2: Install Dependencies

```bash
yarn install
```

If you don't have yarn:

```bash
npm install
```

## Step 3: Run the App

```bash
yarn dev
```

Or with npm:

```bash
npm run dev
```

The app will start at `http://localhost:5173`

## Step 4: Test Push Notifications

1. Open the app in your browser
2. Click "Request Notification Permission"
3. Allow notifications when prompted
4. Copy your registration token
5. Use this token in your server code

## Testing with Your Server

In your `bic-notifications-service`, send a test notification:

```typescript
// In your Firebase provider or worker service
await this._messaging.sendEachForMulticast({
  tokens: ['your-copied-token-from-browser'],
  notification: {
    title: 'Test from Server',
    body: 'This is a test notification!',
  },
  webpush: {
    notification: {
      title: 'Test from Server',
      body: 'This is a test notification!',
    },
    fcmOptions: {
      link: '/',
    },
  },
});
```

## Troubleshooting

### "VAPID key is not configured"
- Make sure your `.env` file exists
- Check that VITE_VAPID_KEY is set correctly
- Restart the dev server after changing .env

### "No registration token available"
- Check that notification permissions are granted
- Open browser console for detailed errors
- Make sure VAPID key is correct

### Notifications not received
- Verify the token is correct in server
- Check browser console for errors
- Ensure service worker is registered (DevTools > Application > Service Workers)
- Try in Chrome (Safari doesn't support FCM)

