import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { CookieConsentProvider } from './context/cookieContext';

// Prevent initial background flash by showing decorative layers only after JS loads
if (typeof document !== 'undefined') {
  document.body.classList.add('bg-ready');
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <CookieConsentProvider>
      <App />
    </CookieConsentProvider>
  </React.StrictMode>
);
