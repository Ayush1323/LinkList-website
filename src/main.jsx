import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/index.css';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const root = document.getElementById('root');
// Built pages arrive pre-rendered (scripts/postbuild.mjs): attach to that HTML instead of rebuilding it.
// If a server answered with another page's HTML (an SPA fallback), render fresh instead.
const path = location.pathname.replace(/\/+$/, '') || '/';
if (root.hasChildNodes() && root.dataset.route === path) hydrateRoot(root, app);
else {
  root.textContent = '';
  createRoot(root).render(app);
}
