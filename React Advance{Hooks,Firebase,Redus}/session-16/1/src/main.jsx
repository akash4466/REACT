import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './store/store';
import { addItem } from './store/cartActions';
import App from './App.js';
import './index.css';

store.dispatch((dispatch) => {
  console.log('thunk works');
  dispatch(addItem({ id: 'samosa', name: 'Samosa', price: 15 }));
});

createRoot(document.getElementById('root')).render(<StrictMode><Provider store={store}><App /></Provider></StrictMode>);
