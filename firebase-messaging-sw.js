importScripts('https://www.gstatic.com/firebasejs/12.12.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.12.1/firebase-messaging-compat.js');

const firebaseConfig = {
    apiKey: "AIzaSyCAOIDThJkh-RnfZUKzzbbckOHr7gyoycI",
    authDomain: "formlogin-6ea7a.firebaseapp.com",
    projectId: "formlogin-6ea7a",
    storageBucket: "formlogin-6ea7a.firebasestorage.app",
    messagingSenderId: "432466680460",
    appId: "1:432466680460:web:c72e2629ac3709c122b9a9"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: 'https://cdn-icons-png.flaticon.com/512/2950/2950536.png' // Ek default wallet icon
  });
});
