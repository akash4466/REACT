export const initialOrderBookState = {
  orders: [
    { id: 1, customer: 'Aarav Shah', area: 'Navrangpura', thalis: 2 },
    { id: 2, customer: 'Meera Patel', area: 'Bodakdev', thalis: 3 },
    { id: 3, customer: 'Kiran Desai', area: 'Paldi', thalis: 1 },
  ],
  nextId: 4,
};

export function orderBookReducer(state, action) {
  switch (action.type) {
    case 'add_order':
      return {
        orders: [
          ...state.orders,
          {
            id: state.nextId,
            customer: action.payload.customer,
            area: action.payload.area,
            thalis: Math.max(1, Number(action.payload.thalis) || 1),
          },
        ],
        nextId: state.nextId + 1,
      };
    case 'delete_order':
      return { ...state, orders: state.orders.filter((o) => o.id !== action.payload) };
    default:
      return state;
  }
}
