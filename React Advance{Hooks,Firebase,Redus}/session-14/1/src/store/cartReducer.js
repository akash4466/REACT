import { ADD_ITEM, CLEAR_CART, REMOVE_ITEM } from './cartActions';

const initialState = { items: [] };

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return { ...state, items: state.items.map((i) => (i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i)) };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case REMOVE_ITEM:
      return {
        ...state,
        items: state.items.map((i) => (i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i)).filter((i) => i.quantity > 0),
      };
    case CLEAR_CART:
      return { ...state, items: [] };
    default:
      return state;
  }
}
