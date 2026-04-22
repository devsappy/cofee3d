import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

// dismiss splash once React has committed the first paint
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    const s = document.getElementById('splash');
    if (s) setTimeout(() => s.classList.add('hidden'), 280);
  });
});