export const initialState = {
  thali: 1,
  extraRoti: 0,
  sweet: false,
};

const clampThali = (value) => Math.min(10, Math.max(1, value));

export function orderReducer(state, action) {
  switch (action.type) {
    case 'add_thali':
      return { ...state, thali: clampThali(state.thali + 1) };
    case 'remove_thali':
      return { ...state, thali: clampThali(state.thali - 1) };
    case 'set_thali': {
      const parsed = Number(action.payload);
      if (Number.isNaN(parsed)) {
        return state;
      }
      return { ...state, thali: clampThali(Math.trunc(parsed)) };
    }
    case 'add_roti':
      return { ...state, extraRoti: Math.min(8, state.extraRoti + 2) };
    case 'toggle_sweet':
      return { ...state, sweet: !state.sweet };
    case 'reset':
      return initialState;
    default:
      return state;
  }
}
