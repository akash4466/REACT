export const ADD_ITEM = 'ADD_ITEM';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const REMOVE_LAST_ITEM = 'REMOVE_LAST_ITEM';
export const CLEAR_CART = 'CLEAR_CART';
export const PLACE_ORDER = 'PLACE_ORDER';

export function addItem(item) {
  return {
    type: ADD_ITEM,
    payload: {
      id: item.id,
      name: item.name,
      price: Number(item.price),
    },
  };
}

export function removeItem(id) {
  return {
    type: REMOVE_ITEM,
    payload: id,
  };
}

export function removeLastItem() {
  return { type: REMOVE_LAST_ITEM };
}

export function clearCart() {
  return { type: CLEAR_CART };
}

export function placeOrder() {
  return { type: PLACE_ORDER };
}
