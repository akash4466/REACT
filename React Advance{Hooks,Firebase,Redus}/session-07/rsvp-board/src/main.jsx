import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RsvpProvider } from './context/RsvpContext';
import App from './App.js';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RsvpProvider>
      <App />
    </RsvpProvider>
  </StrictMode>
);
