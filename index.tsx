import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './hooks/useAuth';

const rootElement = document.getElementById('root');

if (!rootElement) {
  // This is a fatal error if the root element is missing in index.html
  document.body.innerHTML = '<div style="font-family: sans-serif; padding: 2em; text-align: center; color: #d9534f;"><h1>Fatal Error</h1><p>The application could not start because the root HTML element was not found.</p></div>';
} else {
  // With Leaflet, the complex worker-loading logic for MapLibre is no longer needed.
  // We can mount the app directly.
  mountApp(rootElement);
}

function mountApp(element: HTMLElement) {
  const root = ReactDOM.createRoot(element);
  root.render(
    <React.StrictMode>
      <AuthProvider>
        <App />
      </AuthProvider>
    </React.StrictMode>
  );
}