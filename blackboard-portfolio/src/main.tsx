import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build prerenders the page into #root, so it reads without
// JavaScript. In that case React takes over the existing HTML.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
