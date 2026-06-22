// Centralized API configuration for HAiXUN Console
export const API_BASE_URL = (() => {
  // Allow overriding via environment variable
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // Check if we are in local development
  const hostname = window.location.hostname;
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://127.0.0.1:5001';
  }

  // Check if we are running in a port-forwarded GitHub Codespace
  if (hostname.endsWith('.app.github.dev')) {
    const codespaceMatch = hostname.match(/^(.+?)-(\d+)(\.app\.github\.dev)$/);
    if (codespaceMatch) {
      // Forward to port 5001 of the same codespace
      return `https://${codespaceMatch[1]}-5001${codespaceMatch[3]}`;
    }
  }

  // Fallback to relative URL (assumes frontend and backend are hosted on same domain)
  // or default to server port on current host
  return `http://${hostname}:5001`;
})();

export const getApiUrl = (path: string): string => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${cleanPath}`;
};
