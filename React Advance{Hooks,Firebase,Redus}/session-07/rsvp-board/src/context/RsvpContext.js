import { createContext, useContext, useState } from 'react';

const initialGuests = [
  { id: 1, name: 'Ananya Mehta', headcount: 2, status: 'Confirmed' },
  { id: 2, name: 'Rohan Kulkarni', headcount: 4, status: 'Pending' },
  { id: 3, name: 'Nisha Verma', headcount: 1, status: 'Declined' },
  { id: 4, name: 'Vikram Nair', headcount: 3, status: 'Confirmed' },
];

const RsvpContext = createContext(null);

export function RsvpProvider({ children }) {
  const [guests, setGuests] = useState(initialGuests);

  const addGuest = (name, headcount) => {
    setGuests((prev) => [
      ...prev,
      {
        id: prev.length > 0 ? Math.max(...prev.map((g) => g.id)) + 1 : 1,
        name,
        headcount,
        status: 'Pending',
      },
    ]);
  };

  return (
    <RsvpContext.Provider value={{ guests, addGuest }}>
      {children}
    </RsvpContext.Provider>
  );
}

export function useRsvp() {
  return useContext(RsvpContext);
}
