
import { useRsvp } from "../context/RsvpContext";
import { useFilter } from "../context/FilterContext";
import GuestRow from "./GuestRow";

function GuestTable() {

    const { state } = useRsvp();
    const { filter } = useFilter();

    const filteredGuests = state.guests.filter((guest) => {

        if (filter === "All") {
            return true;
        }

        return guest.status === filter;
    });

    return (
        <div className="table-section">

            <h2>Guest List</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Headcount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredGuests.map((guest) => (
                        <GuestRow
                            key={guest.id}
                            guest={guest}
                        />
                    ))}
                </tbody>
            </table>

            {filteredGuests.length === 0 && (
                <p>No guests found</p>
            )}

        </div>
    );
}

export default GuestTable;
