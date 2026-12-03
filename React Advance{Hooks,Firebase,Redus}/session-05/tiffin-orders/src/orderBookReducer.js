export const initialOrderBookState = {
  orders: [
    { id: 1, customer: 'Aarav Shah', area: 'Navrangpura', thalis: 2, delivered: false },
    { id: 2, customer: 'Meera Patel', area: 'Bodakdev', thalis: 3, delivered: false },
    { id: 3, customer: 'Kiran Desai', area: 'Paldi', thalis: 1, delivered: false },
  ],
  nextId: 4,
};

export function orderBookReducer(state, action) {
  switch (action.type) {
    case 'add_order': {
      const { customer, area, thalis } = action.payload;
      const newOrder = {
        id: state.nextId,
        customer,
        area,
        thalis: Math.max(1, Number(thalis) || 1),
        delivered: false,
      };
      return {
        orders: [...state.orders, newOrder],
        nextId: state.nextId + 1,
      };
    }
    case 'delete_order':
      return {
        ...state,
        orders: state.orders.filter((order) => order.id !== action.payload),
      };
    case 'mark_delivered':
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload
            ? { ...order, delivered: !order.delivered }
            : order
        ),
      };
    case 'edit_order': {
      const { id, area, thalis } = action.payload;
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === id
            ? {
                ...order,
                area,
                thalis: Math.max(1, Number(thalis) || 1),
              }
            : order
        ),
      };
    }
    case 'clear_delivered':
      return {
        ...state,
        orders: state.orders.filter((order) => !order.delivered),
      };
    default:
      return state;
  }
}
