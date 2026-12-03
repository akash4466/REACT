import { legacy_createStore as createStore } from 'redux';
import cartReducer from './cartReducer';
export default createStore(cartReducer);
