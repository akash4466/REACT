import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';

const initialGuests = [
  { id: 1, name: 'Ananya Mehta', headcount: 2, status: 'Confirmed' },
  { id: 2, name: 'Rohan Kulkarni', headcount: 4, status: 'Pending' },
  { id: 3, name: 'Nisha Verma', headcount: 1, status: 'Declined' },
  { id: 4, name: 'Vikram Nair', headcount: 3, status: 'Confirmed' },
];

export function rsvpReducer(state, action) {
  switch (action.type) {
    case 'add_guest': {
      const nextId =
        state.length > 0 ? Math.max(...state.map((g) => g.id)) + 1 : 1;
      return [
        ...state,
        {
          id: nextId,
          name: action.payload.name,
          headcount: action.payload.headcount,
          status: 'Pending',
        },
      ];
    }
    case 'set_status':
      return state.map((guest) =>
        guest.id === action.payload.id
          ? { ...guest, status: action.payload.status }
          : guest
      );
    case 'remove_guest':
      return state.filter((guest) => guest.id !== action.payload);
    default:
      return state;
  }
}

const RsvpContext = createContext(null);

export function RsvpProvider({ children }) {
  const [guests, dispatch] = useReducer(rsvpReducer, initialGuests);

  const addGuest = useCallback((name, headcount) => {
    dispatch({ type: 'add_guest', payload: { name, headcount } });
  }, []);

  const value = useMemo(
    () => ({
      guests,
      dispatch,
      addGuest,
    }),
    [guests, addGuest]
  );

  return <RsvpContext.Provider value={value}>{children}</RsvpContext.Provider>;
}

export function useRsvp() {
  const ctx = useContext(RsvpContext);
  if (!ctx) {
    throw new Error('useRsvp must be used inside RsvpProvider');
  }
  return ctx;
}
