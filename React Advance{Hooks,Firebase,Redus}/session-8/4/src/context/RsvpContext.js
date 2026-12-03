import { createContext, useContext, useMemo, useReducer } from 'react';

const initialGuests = [
  { id: 1, name: 'Ananya Mehta', headcount: 2, status: 'Confirmed' },
  { id: 2, name: 'Rohan Kulkarni', headcount: 4, status: 'Pending' },
  { id: 3, name: 'Nisha Verma', headcount: 1, status: 'Declined' },
  { id: 4, name: 'Vikram Nair', headcount: 3, status: 'Confirmed' },
  { id: 5, name: 'Kavya Joshi', headcount: 2, status: 'Pending' },
  { id: 6, name: 'Dev Patel', headcount: 5, status: 'Pending' },
];

export function rsvpReducer(state, action) {
  switch (action.type) {
    case 'add_guest':
      return [...state, { id: state.length ? Math.max(...state.map((g) => g.id)) + 1 : 1, name: action.payload.name, headcount: action.payload.headcount, status: 'Pending' }];
    case 'set_status':
      return state.map((g) => (g.id === action.payload.id ? { ...g, status: action.payload.status } : g));
    case 'remove_guest':
      return state.filter((g) => g.id !== action.payload);
    default:
      return state;
  }
}

const RsvpContext = createContext(null);

export function RsvpProvider({ children }) {
  const [guests, dispatch] = useReducer(rsvpReducer, initialGuests);
  const value = useMemo(() => ({ guests, dispatch }), [guests]);
  return <RsvpContext.Provider value={value}>{children}</RsvpContext.Provider>;
}

export function useRsvp() {
  return useContext(RsvpContext);
}
