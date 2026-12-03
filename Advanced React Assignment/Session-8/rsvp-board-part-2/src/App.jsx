
import { useState } from "react";

import { RsvpProvider } from "./context/RsvpContext";
import { FilterProvider } from "./context/FilterContext";

import GuestSummary from "./components/GuestSummary";
import AddGuestForm from "./components/AddGuestForm";
import FilterBar from "./components/FilterBar";
import GuestTable from "./components/GuestTable";

function App() {

    const [clock, setClock] = useState(0);

    return (
        <RsvpProvider>
            <FilterProvider>

                <div className="container">

                    <h1>RSVP Board</h1>

                    <button onClick={() => setClock(clock + 1)}>
                        Refresh Clock
                    </button>

                    <p>Refresh Count: {clock}</p>

                    <hr />

                    <GuestSummary />

                    <hr />

                    <AddGuestForm />

                    <hr />

                    <FilterBar />

                    <hr />

                    <GuestTable />

                </div>

            </FilterProvider>
        </RsvpProvider>
    );
}

export default App;
