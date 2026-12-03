export const FEES_LOADING = 'fees/loading';
export const FEES_LOADED = 'fees/loaded';
export const FEES_SAVING = 'fees/saving';
export const FEES_ADDED = 'fees/added';
export const FEES_UPDATED = 'fees/updated';
export const FEES_REMOVED = 'fees/removed';
export const FEES_FAILED = 'fees/failed';

export const initialFeesState = {
  items: [],
  status: 'idle',
  error: null,
  saving: false,
};

export default function feesReducer(state = initialFeesState, action) {
  switch (action.type) {
    case FEES_LOADING:
      return { ...state, status: 'loading', error: null };

    case FEES_LOADED:
      return {
        ...state,
        status: 'succeeded',
        error: null,
        items: action.payload,
      };

    case FEES_SAVING:
      return { ...state, saving: true, error: null };

    case FEES_ADDED:
      return {
        ...state,
        saving: false,
        items: [...state.items, action.payload],
      };

    case FEES_UPDATED:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, ...action.payload.changes }
            : item
        ),
      };

    case FEES_REMOVED:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case FEES_FAILED:
      return {
        ...state,
        status: 'failed',
        saving: false,
        error: action.payload,
      };

    default:
      return state;
  }
}
