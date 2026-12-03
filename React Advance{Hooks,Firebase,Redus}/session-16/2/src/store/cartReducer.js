import { ADD_ITEM, CLEAR_CART, PLACE_ORDER, REMOVE_ITEM, REMOVE_LAST_ITEM } from './cartActions';
import { MENU_FAILED, MENU_LOADED, MENU_LOADING } from './menuActions';

const initialState = { items: [], lastOrderTotal: 0, menu: [], menuStatus: 'idle', menuError: null };

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) return { ...state, items: state.items.map((i) => (i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i)) };
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case REMOVE_ITEM:
      return { ...state, items: state.items.map((i) => (i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i)).filter((i) => i.quantity > 0) };
    case REMOVE_LAST_ITEM: {
      if (!state.items.length) return state;
      const last = state.items.length - 1;
      return { ...state, items: state.items.map((i, idx) => (idx === last ? { ...i, quantity: i.quantity - 1 } : i)).filter((i) => i.quantity > 0) };
    }
    case CLEAR_CART:
      return { ...state, items: [] };
    case PLACE_ORDER:
      return { ...state, items: [], lastOrderTotal: state.items.reduce((s, i) => s + i.price * i.quantity, 0) };
    case MENU_LOADING:
      return { ...state, menuStatus: 'loading', menuError: null };
    case MENU_LOADED:
      return { ...state, menuStatus: 'succeeded', menu: action.payload };
    case MENU_FAILED:
      return { ...state, menuStatus: 'failed', menuError: action.payload };
    default:
      return state;
  }
}
