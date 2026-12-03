import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import store from './store/store';
import { addItem, removeItem } from './store/cartActions';
import App from './App.js';
import './index.css';

const unsubscribeLog = store.subscribe(() => {
  console.log('Store state:', store.getState());
});

store.dispatch(addItem('samosa', 'Samosa', 15));
store.dispatch(addItem('samosa', 'Samosa', 15));
store.dispatch(addItem('tea', 'Tea', 10));
store.dispatch(removeItem('samosa'));
unsubscribeLog();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
