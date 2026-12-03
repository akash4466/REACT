import { applyMiddleware, legacy_createStore as createStore } from 'redux';
import { thunk } from 'redux-thunk';
import feesReducer from './feesReducer';
export default createStore(feesReducer, applyMiddleware(thunk));
