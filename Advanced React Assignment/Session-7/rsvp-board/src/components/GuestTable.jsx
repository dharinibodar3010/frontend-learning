
import { useRsvp } from "../context/RsvpContext";
import GuestRow from "./GuestRow";

function GuestTable() {

    const { guests } = useRsvp();

    return (
        <div>
            <h2>Guest Table</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Headcount</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {guests.map((guest) => (
                        <GuestRow
                            key={guest.id}
                            guest={guest}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default GuestTable;
