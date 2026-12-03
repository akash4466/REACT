import {
  ADD_ITEM,
  CLEAR_CART,
  PLACE_ORDER,
  REMOVE_ITEM,
  REMOVE_LAST_ITEM,
} from './cartActions';

const initialState = {
  items: [],
  lastOrderTotal: 0,
};

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case REMOVE_ITEM:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case REMOVE_LAST_ITEM: {
      if (state.items.length === 0) return state;
      const lastIndex = state.items.length - 1;
      return {
        ...state,
        items: state.items
          .map((item, idx) =>
            idx === lastIndex ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case CLEAR_CART:
      return { ...state, items: [] };

    case PLACE_ORDER: {
      const total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      return { ...state, items: [], lastOrderTotal: total };
    }

    default:
      return state;
  }
}
