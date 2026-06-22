// Centralized API configuration for HAiXUN Console
export const API_BASE_URL = (() => {
  // Allow overriding via environment variable
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // Default to relative paths (supported by Vite proxy in dev and unified routing on Vercel)
  return '';
})();

export const getApiUrl = (path: string): string => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${cleanPath}`;
};
