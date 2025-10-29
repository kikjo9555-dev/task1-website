self.addEventListener("install", e => {
    console.log("Service Worker installed.");
});

self.addEventListener("activate", e => {
    console.log("Service Worker activated.");
});

self.addEventListener("push", e => {
    const data = e.data.json();
    self.registration.showNotification(data.title, {
        body: data.body,
        icon: "1.jpeg"
    });
});