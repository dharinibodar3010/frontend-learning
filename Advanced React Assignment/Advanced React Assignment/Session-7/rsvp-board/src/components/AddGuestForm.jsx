
import { useState } from "react";
import { useRsvp } from "../context/RsvpContext";

function AddGuestForm() {

    const { addGuest } = useRsvp();

    const [name, setName] = useState("");
    const [headcount, setHeadcount] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (name.trim() === "") {
            alert("Please enter guest name");
            return;
        }

        if (
            headcount === "" ||
            isNaN(Number(headcount)) ||
            Number(headcount) < 1 ||
            Number(headcount) > 5
        ) {
            alert("Headcount must be between 1 and 5");
            return;
        }

        addGuest(name.trim(), Number(headcount));

        alert("Guest added successfully!");

        setName("");
        setHeadcount("");
    }

    return (
        <div>
            <h2>Add New Guest</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Guest Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <input
                    type="number"
                    placeholder="Enter Headcount (1-5)"
                    value={headcount}
                    onChange={(e) => setHeadcount(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Add Guest
                </button>

            </form>
        </div>
    );
}

export default AddGuestForm;
