
import { useSelector } from "react-redux";

function NavBar() {

    const items = useSelector(
        (state) => state.cart.items
    );

    const lastOrderTotal = useSelector(
        (state) => state.cart.lastOrderTotal
    );

    const quantity = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <div>
            <h1>Canteen Desk</h1>
            <h3>Cart: {quantity}</h3>
            <h3>Last order: ₹{lastOrderTotal}</h3>
            <hr />
        </div>
    );
}

export default NavBar;
