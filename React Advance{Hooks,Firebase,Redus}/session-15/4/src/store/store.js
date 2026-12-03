import { legacy_createStore as createStore } from 'redux';
import cartReducer from './cartReducer';

const enhancer = typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__ ? window.__REDUX_DEVTOOLS_EXTENSION__() : undefined;
export default createStore(cartReducer, enhancer);
