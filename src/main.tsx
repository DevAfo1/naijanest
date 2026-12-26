import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

void import("@/lib/firebase")
  .then(({ initializeFirebaseAnalytics }) => initializeFirebaseAnalytics())
  .catch((error: unknown) => {
    console.error("Firebase Analytics initialization failed.", error);
  });

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);