import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

function installClientSourceGuard() {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }

  document.addEventListener('contextmenu', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select')) {
      return;
    }
    event.preventDefault();
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const ctrlOrMeta = event.ctrlKey || event.metaKey;

    if (event.key === 'F12') {
      event.preventDefault();
      return;
    }

    if (ctrlOrMeta && key === 'u') {
      event.preventDefault();
      return;
    }

    if (
      ctrlOrMeta &&
      event.shiftKey &&
      (key === 'i' || key === 'j' || key === 'c' || key === 'k')
    ) {
      event.preventDefault();
      return;
    }

    if (
      event.metaKey &&
      event.altKey &&
      (key === 'i' || key === 'j' || key === 'c' || key === 'u')
    ) {
      event.preventDefault();
    }
  });
}

installClientSourceGuard();
createRoot(document.getElementById('root')!).render(<App />);
