# Push Notification Web Test App

A simple web application to test Firebase Cloud Messaging (FCM) for web push notifications.

## Features

- ✅ Firebase Cloud Messaging integration
- ✅ PWA support (installable web app)
- ✅ Service Worker for background notifications
- ✅ Foreground and background message handling
- ✅ Token display and copy functionality
- ✅ TypeScript support
- ✅ Modern UI with Vite

## Setup

### 1. Install Dependencies

```bash
yarn install
```

### 2. Configure Firebase

Create a `.env` file in the root directory (or copy from `.env.example`):

```bash
cp .env.example .env
```

Edit the `.env` file with your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
VITE_VAPID_KEY=your_vapid_key_here
```

**Where to find these values:**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings (gear icon)
4. Under "Your apps", select your web app or add a new one
5. Copy the config values
6. For VAPID key: Go to Project Settings > Cloud Messaging > Web configuration > Generate/Add key pair

### 3. Run the App

```bash
# Development mode
yarn dev

# Build for production
yarn build

# Preview production build
yite preview
```

## Usage

### 1. Start the Development Server

```bash
yarn dev
```

The app will be available at `http://localhost:5173`

### 2. Request Notification Permission

Click the "Request Notification Permission" button in the browser.

### 3. Copy Your Registration Token

After granting permission, your FCM registration token will be displayed. Click "Copy Token" to copy it.

### 4. Test with Your Server

Use the copied token in your `bic-notifications-service` to send a push notification:

```typescript
await this._messaging.sendEachForMulticast({
  tokens: ['your-copied-token-here'],
  notification: {
    title: 'Test Notification',
    body: 'This is a test from your server!',
  },
  webpush: {
    notification: {
      title: 'Test Notification',
      body: 'This is a test from your server!',
    },
  },
});
```

## Integration with Your Existing Server

Your existing server at `bic-notifications-service` already supports web push through the `WebpushConfig` in the Firebase provider. Just make sure to:

1. Use the web registration token in your `tokens` array
2. Include the `webpush` configuration in your message payload

The server implementation at `/apps/push/src/providers/push/firebase.provider.ts` already handles web push through the `_getBaseMessage` method.

## Service Worker

The app uses a service worker (`src/firebase-messaging-sw.js`) to handle background notifications. This is automatically registered when the app loads.

## PWA Support

This app is configured as a Progressive Web App (PWA), which means:

- It can be installed on user's devices
- It works offline (when built with service worker)
- It provides a native app-like experience

## Project Structure

```
push-notification/
├── src/
│   ├── firebase/
│   │   ├── config.ts          # Firebase initialization
│   │   ├── token.ts            # Token retrieval
│   │   └── messaging.ts        # Message handlers
│   ├── firebase-messaging-sw.js  # Service worker for background messages
│   ├── main.ts                # Application entry point
│   └── style.css              # Application styles
├── index.html                 # Main HTML file
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── vite.config.ts             # Vite configuration
└── .env.example               # Environment variables template
```

## Troubleshooting

### Token Not Generated

- Make sure you've granted notification permissions
- Check the browser console for errors
- Verify VAPID key is correctly set in `.env`

### Notifications Not Received

- Check that the token is valid (not expired)
- Verify the server is sending with `webpush` configuration
- Make sure the service worker is registered (check browser DevTools > Application > Service Workers)

### Build Errors

- Ensure all dependencies are installed: `yarn install`
- Check that TypeScript config is valid
- Verify Firebase environment variables are set

## Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Opera

Not supported in Safari (Safari doesn't support FCM).

