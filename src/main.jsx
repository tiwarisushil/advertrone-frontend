import "./styles.css";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { registerSW } from "./shared.jsx";
if (import.meta.env.PROD)
  registerSW({
    immediate: true,
    onRegisteredSW(url, registration) {
      registration?.update().catch(() => {});
    },
  });
createRoot(document.getElementById("root")).render(<App />);
