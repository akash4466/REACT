import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RsvpProvider } from './context/RsvpContext';
import { FilterProvider } from './context/FilterContext';
import App from './App.js';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RsvpProvider>
      <FilterProvider>
        <App />
      </FilterProvider>
    </RsvpProvider>
  </StrictMode>
);
