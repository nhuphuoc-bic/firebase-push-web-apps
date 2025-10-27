import './style.css';
import { initializeFirebase, getFirebaseMessaging } from './firebase/config';
import { requestPermission, getRegistrationToken } from './firebase/token';
import { setupForegroundMessageHandler } from './firebase/messaging';

// UI Elements
const app = document.querySelector<HTMLDivElement>('#app')!;
let tokenElement: HTMLElement | null = null;
let permissionButton: HTMLButtonElement | null = null;
let copyTokenButton: HTMLButtonElement | null = null;
let statusElement: HTMLElement | null = null;

let registrationToken: string | null = null;

function getUIElements() {
  tokenElement = document.getElementById('token-display');
  permissionButton = document.getElementById('request-permission') as HTMLButtonElement;
  copyTokenButton = document.getElementById('copy-token') as HTMLButtonElement;
  statusElement = document.getElementById('status');
}

function displayToken(token: string) {
  if (!tokenElement || !copyTokenButton) {
    getUIElements();
  }
  if (tokenElement && copyTokenButton) {
    tokenElement.textContent = token;
    tokenElement.classList.remove('hidden');
    copyTokenButton.classList.remove('hidden');
  }
}

function updateStatus(message: string, type: 'success' | 'error' | 'info') {
  if (!statusElement) {
    getUIElements();
  }
  if (statusElement) {
    statusElement.textContent = message;
    statusElement.className = `status ${type}`;
  }
}

function setupEventListeners() {
  if (!permissionButton || !copyTokenButton) return;
  
  // Request permission button
  permissionButton.addEventListener('click', async () => {
    try {
      const permission = await requestPermission();
      
      if (permission === 'granted') {
        updateStatus('Notification permission granted!', 'success');
        
        // Get messaging instance
        const messaging = getFirebaseMessaging();
        
        // Setup foreground message handler
        setupForegroundMessageHandler(messaging);
        
        // Get and display token
        registrationToken = await getRegistrationToken(messaging);
        
        if (registrationToken) {
          displayToken(registrationToken);
          updateStatus('Token retrieved successfully!', 'success');
        } else {
          updateStatus('Failed to retrieve token. Please check browser console.', 'error');
        }
      } else {
        updateStatus('Notification permission denied', 'error');
      }
    } catch (error) {
      console.error('Error requesting permission:', error);
      updateStatus(`Error: ${(error as Error).message}`, 'error');
    }
  });

  
  // Copy token button
  copyTokenButton.addEventListener('click', () => {
    if (registrationToken) {
      navigator.clipboard.writeText(registrationToken).then(() => {
        updateStatus('Token copied to clipboard!', 'success');
      }).catch((error) => {
        console.error('Error copying token:', error);
        updateStatus('Failed to copy token', 'error');
      });
    }
  });
}

// Initialize Firebase
try {
  initializeFirebase();
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase:', error);
}

// Check if service worker is supported
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/firebase-messaging-sw.js', { scope: '/' })
    .then((registration) => {
      console.log('Service Worker registered:', registration);
    })
    .catch((error) => {
      console.error('Service Worker registration failed:', error);
    });
}

// Display initial UI
app.innerHTML = `
  <div class="container">
    <h1>🔥 Firebase Push Notification Test</h1>
    <p class="description">
      Test your Firebase Cloud Messaging integration for web apps
    </p>
    
    <div class="card">
      <h2>Step 1: Request Permission</h2>
      <button id="request-permission" class="btn btn-primary">
        Request Notification Permission
      </button>
    </div>

    <div id="status" class="status hidden"></div>

    <div class="card">
      <h2>Step 2: Copy Your Token</h2>
      <p>Use this token in your server to send push notifications to this device:</p>
      <code id="token-display" class="token-display hidden">No token available yet</code>
      <button id="copy-token" class="btn btn-secondary hidden">
        Copy Token
      </button>
    </div>

    <div class="card">
      <h2>📱 PWA Support</h2>
      <p>This app can be installed as a Progressive Web App (PWA). Look for the install button in your browser.</p>
    </div>
  </div>
`;

// Get UI elements after HTML is rendered
getUIElements();

// Setup event listeners
setupEventListeners();

