import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './i18n/config'
import { API_BASE_URL } from './lib/api'

// Intercept window.fetch to dynamically map hardcoded backend URLs to the resolved API host
const originalFetch = window.fetch;
window.fetch = function (input, init) {
  let url = typeof input === "string" ? input : (input instanceof Request ? input.url : "");
  if (url && (url.includes("127.0.0.1:5001") || url.includes("localhost:5001"))) {
    const targetUrl = url
      .replace("http://127.0.0.1:5001", API_BASE_URL)
      .replace("http://localhost:5001", API_BASE_URL);
    if (typeof input === "string") {
      return originalFetch(targetUrl, init);
    } else {
      const newRequest = new Request(targetUrl, input);
      return originalFetch(newRequest, init);
    }
  }
  return originalFetch(input, init);
};

createRoot(document.getElementById("root")!).render(<App />);
