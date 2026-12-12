import { useEffect, useState } from 'react';

function read(key, fallback, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (value !== null && isValid(value)) return value;
  } catch {
    // damaged or blocked storage: fall back to the default
  }
  return typeof fallback === 'function' ? fallback() : fallback;
}

export default function useLocalStorage(key, fallback, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, fallback, isValid));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked: the app still works for this visit
    }
  }, [key, value]);

  // Keeps two open tabs in sync
  useEffect(() => {
    const sync = (e) => {
      if (e.key !== key || e.newValue === null) return;
      try {
        const incoming = JSON.parse(e.newValue);
        if (isValid(incoming)) setValue(incoming);
      } catch {
        // ignore unreadable updates
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);

  return [value, setValue];
}
