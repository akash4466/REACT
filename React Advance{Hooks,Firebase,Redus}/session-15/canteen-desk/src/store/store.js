import { legacy_createStore as createStore } from 'redux';
import cartReducer from './cartReducer';

const devToolsEnhancer =
  typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__
    ? window.__REDUX_DEVTOOLS_EXTENSION__()
    : undefined;

const store = createStore(cartReducer, devToolsEnhancer);

export default store;
