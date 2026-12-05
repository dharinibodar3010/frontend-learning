
import { useState } from "react";
import { useRsvp } from "../context/RsvpContext";

function AddGuestForm() {

    const { dispatch } = useRsvp();

    const [name, setName] = useState("");
    const [headcount, setHeadcount] = useState(1);

    function handleSubmit(e) {

        e.preventDefault();

        if (name.trim() === "") {
            alert("Please enter guest name");
            return;
        }

        const newGuest = {
            id: Date.now(),
            name: name.trim(),
            headcount: Number(headcount),
            status: "Pending"
        };

        dispatch({
            type: "add_guest",
            payload: newGuest
        });

        setName("");
        setHeadcount(1);
    }

    return (
        <div className="form-section">

            <h2>Add New Guest</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter guest name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    min="1"
                    value={headcount}
                    onChange={(e) => setHeadcount(e.target.value)}
                />

                <button type="submit">Add Guest</button>

            </form>

        </div>
    );
}

export default AddGuestForm;
