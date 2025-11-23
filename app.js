// Your Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCNH00...your key...",
    authDomain: "recipe-finder-app-b565.firebaseapp.com",
    projectId: "recipe-finder-app-b565",
    storageBucket: "recipe-finder-app-b565.appspot.com",
    messagingSenderId: "580915095550",
    appId: "1:580915095550:web:93d8b81ade11449bd11239",
    measurementId: "G-PME7TB1NVP"
  };

  // Initialize Firebase App
  const app = initializeApp(firebaseConfig);

  // OPTIONAL: Initialize services only if needed
  const auth = getAuth(app);
  const db = getFirestore(app);

  console.log("✅ Firebase Connected!");
  if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker registered"))
    .catch(err => console.log("SW Error:", err));
}
