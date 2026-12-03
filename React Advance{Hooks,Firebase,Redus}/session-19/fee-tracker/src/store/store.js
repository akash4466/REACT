import { applyMiddleware, legacy_createStore as createStore } from 'redux';
import { thunk } from 'redux-thunk';
import feesReducer from './feesReducer';

const store = createStore(feesReducer, applyMiddleware(thunk));

export default store;
