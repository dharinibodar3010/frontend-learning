
import { useRsvp } from "../context/RsvpContext";

function GuestRow({ guest }) {

    const { dispatch } = useRsvp();

    function changeStatus(status) {

        dispatch({
            type: "set_status",
            payload: {
                id: guest.id,
                status: status
            }
        });
    }

    function removeGuest() {

        dispatch({
            type: "remove_guest",
            payload: guest.id
        });
    }

    return (
        <tr>
            <td>{guest.id}</td>
            <td>{guest.name}</td>
            <td>{guest.headcount}</td>
            <td>{guest.status}</td>

            <td>
                <button onClick={() => changeStatus("Confirmed")}>
                    Confirmed
                </button>

                <button onClick={() => changeStatus("Declined")}>
                    Declined
                </button>

                <button onClick={() => changeStatus("Pending")}>
                    Pending
                </button>

                <button onClick={removeGuest}>
                    Remove
                </button>
            </td>
        </tr>
    );
}

export default GuestRow;
