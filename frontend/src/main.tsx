import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import ErrorBoundary from './components/common/ErrorBoundary';
import { AppProviders } from './providers';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AppProviders>
        <App />
      </AppProviders>
    </ErrorBoundary>
  </React.StrictMode>,
);
