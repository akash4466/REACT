export const ADD_ITEM = 'ADD_ITEM';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const REMOVE_LAST_ITEM = 'REMOVE_LAST_ITEM';
export const CLEAR_CART = 'CLEAR_CART';
export const PLACE_ORDER = 'PLACE_ORDER';

export const addItem = (item) => ({ type: ADD_ITEM, payload: { id: item.id, name: item.name, price: Number(item.price) } });
export const removeItem = (id) => ({ type: REMOVE_ITEM, payload: id });
export const removeLastItem = () => ({ type: REMOVE_LAST_ITEM });
export const clearCart = () => ({ type: CLEAR_CART });
export const placeOrder = () => ({ type: PLACE_ORDER });
