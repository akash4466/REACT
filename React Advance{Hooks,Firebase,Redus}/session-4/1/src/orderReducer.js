export const initialState = { thali: 1 };

export function orderReducer(state, action) {
  switch (action.type) {
    case 'add_thali':
      return { ...state, thali: Math.min(10, state.thali + 1) };
    case 'remove_thali':
      return { ...state, thali: Math.max(1, state.thali - 1) };
    case 'reset':
      return initialState;
    default:
      return state;
  }
}
