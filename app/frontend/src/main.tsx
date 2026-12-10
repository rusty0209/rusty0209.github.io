import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { loadRuntimeConfig } from './lib/config.ts';

/**
 * GitHub Pages serves 404.html for unknown paths; that file stores the requested
 * path and redirects to "/". Restore it before the router mounts so deep links
 * such as /work/q2q resolve correctly instead of landing on the homepage.
 */
function restoreRedirectedPath() {
  if (typeof window === 'undefined') return;

  let target: string | null = null;

  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('redirect');
  if (fromQuery && fromQuery.startsWith('/')) {
    target = fromQuery;
    params.delete('redirect');
    const query = params.toString();
    window.history.replaceState(null, '', window.location.pathname + (query ? `?${query}` : '') + window.location.hash);
  }

  if (!target) {
    try {
      const stored = window.sessionStorage.getItem('spa:redirect');
      if (stored && stored.startsWith('/')) {
        target = stored;
        window.sessionStorage.removeItem('spa:redirect');
      }
    } catch {
      // Storage unavailable — nothing to restore.
    }
  }

  if (target) {
    window.history.replaceState(null, '', target);
  }
}

restoreRedirectedPath();

// Load runtime configuration before rendering the app
async function initializeApp() {
  // Prerendered blog pages are served as pure static HTML for SEO.
  // Intentionally skip React mounting so the crawler-facing markup stays
  // lightweight and self-contained — no client-side hydration needed.
  if (
    document
      .querySelector('meta[name="prerender-static-page"]')
      ?.getAttribute('content') === 'blog'
  ) {
    return;
  }

  try {
    await loadRuntimeConfig();
  } catch (error) {
    console.warn('Failed to load runtime configuration, using defaults:', error);
  }

  // Render the app
  createRoot(document.getElementById('root')!).render(<App />);
}

// Initialize the app
initializeApp();