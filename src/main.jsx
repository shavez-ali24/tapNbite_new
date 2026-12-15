import '@fontsource-variable/inter/index.css';
import '@fontsource-variable/outfit/index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Static directory indexes can arrive with a slash when a host ignores rewrite rules.
// Normalize only an equivalent server-rendered route before React hydration.
const canonical = document.querySelector('link[rel="canonical"]');
if (canonical) {
  const path = new URL(canonical.href).pathname;
  if (path !== '/' && [path + '/', path + '/index.html', path + '.html'].includes(location.pathname))
    history.replaceState(history.state, '', path + location.search + location.hash);
}

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

const root = document.getElementById('root');
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
