
import GuestTable from "./GuestTable";
import AddGuestForm from "./AddGuestForm";

function MainPanel() {

    return (
        <div>
            <h2>Main Panel</h2>

            <AddGuestForm />

            <GuestTable />
        </div>
    );
}

export default MainPanel;
