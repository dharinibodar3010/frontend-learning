
import React from "react";
import { useRsvp } from "../context/RsvpContext";

function GuestSummary() {

    console.log("GuestSummary Rendered");

    const { state } = useRsvp();

    const guests = state.guests;

    const totalGuests = guests.length;

    const confirmed = guests.filter(
        (guest) => guest.status === "Confirmed"
    ).length;

    const declined = guests.filter(
        (guest) => guest.status === "Declined"
    ).length;

    const pending = guests.filter(
        (guest) => guest.status === "Pending"
    ).length;

    return (
        <div className="summary">
            <h2>Guest Summary</h2>

            <div className="summary-cards">
                <div className="card">
                    <h3>Total Guests</h3>
                    <p>{totalGuests}</p>
                </div>

                <div className="card">
                    <h3>Confirmed</h3>
                    <p>{confirmed}</p>
                </div>

                <div className="card">
                    <h3>Declined</h3>
                    <p>{declined}</p>
                </div>

                <div className="card">
                    <h3>Pending</h3>
                    <p>{pending}</p>
                </div>
            </div>
        </div>
    );
}

export default React.memo(GuestSummary);
