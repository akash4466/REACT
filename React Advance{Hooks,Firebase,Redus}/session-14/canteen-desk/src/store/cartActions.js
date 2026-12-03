export const ADD_ITEM = 'ADD_ITEM';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const CLEAR_CART = 'CLEAR_CART';

export function addItem(id, name, price) {
  return {
    type: ADD_ITEM,
    payload: { id, name, price },
  };
}

export function removeItem(id) {
  return {
    type: REMOVE_ITEM,
    payload: id,
  };
}

export function clearCart() {
  return { type: CLEAR_CART };
}
