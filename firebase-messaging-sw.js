importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

firebase.initializeApp({
  apiKey: "AIzaSyB0JOl_2Ey-hCQtI6BThqjDO0CcNfARvtg",
  authDomain: "task-92f1e.firebaseapp.com",
  projectId: "task-92f1e",
  storageBucket: "task-92f1e.appspot.com", // ✅ fixed
  messagingSenderId: "650395109589",
  appId: "1:650395109589:web:9858ab03b24b4b81127a5c"
});

const messaging = firebase.messaging();

// ✅ Handle background messages properly
messaging.onBackgroundMessage((payload) => {
  console.log('🕒 Background message received:', payload);
  const { title, body } = payload.notification;
  self.registration.showNotification(title, {
    body,
    icon: 'icon-192x192.png' // ✅ better icon
  });
});
