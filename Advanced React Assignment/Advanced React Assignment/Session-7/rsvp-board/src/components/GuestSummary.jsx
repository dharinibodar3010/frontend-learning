import { useRsvp } from '../context/RsvpContext.jsx';

function GuestSummary() {

    const { guests } = useRsvp();

    const totalGuests = guests.length;

    const totalHeadcount = guests.reduce(
        (total, guest) => total + guest.headcount,
        0
    );

    return (
        <div>
            <h2>Guest Summary</h2>

            <p>Total Guests: {totalGuests}</p>

            <p>Total Headcount: {totalHeadcount}</p>
        </div>
    );
}

export default GuestSummary;
