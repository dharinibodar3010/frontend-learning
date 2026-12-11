
import {
    createContext,
    useContext,
    useReducer,
    useMemo
} from "react";

const RsvpContext = createContext();

const initialState = {
    guests: [
        { id: 1, name: "Rahul Patel", headcount: 2, status: "Confirmed" },
        { id: 2, name: "Priya Shah", headcount: 3, status: "Pending" },
        { id: 3, name: "Amit Joshi", headcount: 1, status: "Declined" },
        { id: 4, name: "Neha Desai", headcount: 4, status: "Confirmed" },
        { id: 5, name: "Hetal Parmar", headcount: 2, status: "Pending" },
        { id: 6, name: "Karan Shah", headcount: 1, status: "Confirmed" }
    ]
};

function rsvpReducer(state, action) {

    switch (action.type) {

        case "add_guest":
            return {
                ...state,
                guests: [...state.guests, action.payload]
            };

        case "set_status":
            return {
                ...state,
                guests: state.guests.map((guest) =>
                    guest.id === action.payload.id
                        ? { ...guest, status: action.payload.status }
                        : guest
                )
            };

        case "remove_guest":
            return {
                ...state,
                guests: state.guests.filter(
                    (guest) => guest.id !== action.payload
                )
            };

        default:
            return state;
    }
}

export function RsvpProvider({ children }) {

    const [state, dispatch] = useReducer(
        rsvpReducer,
        initialState
    );

    const value = useMemo(() => ({
        state,
        dispatch
    }), [state]);

    return (
        <RsvpContext.Provider value={value}>
            {children}
        </RsvpContext.Provider>
    );
}

export function useRsvp() {
    return useContext(RsvpContext);
}
