
import { createContext, useContext, useState } from "react";

const RsvpContext = createContext();

export function RsvpProvider({ children }) {

    const [guests, setGuests] = useState([
        {
            id: 1,
            name: "Rahul Patel",
            headcount: 2,
            status: "Confirmed"
        },
        {
            id: 2,
            name: "Priya Shah",
            headcount: 3,
            status: "Pending"
        },
        {
            id: 3,
            name: "Amit Joshi",
            headcount: 1,
            status: "Declined"
        },
        {
            id: 4,
            name: "Neha Desai",
            headcount: 4,
            status: "Confirmed"
        }
    ]);

    function addGuest(name, headcount) {
    const newGuest = {
        id: guests.length + 1,
        name: name,
        headcount: Number(headcount),
        status: "Pending"
    };

    setGuests([...guests, newGuest]);
}

    return (
        <RsvpContext.Provider value={{ guests, addGuest }}>
            {children}
        </RsvpContext.Provider>
    );
}

export function useRsvp() {
    return useContext(RsvpContext);
}
