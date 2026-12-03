
import { useSelector, useDispatch } from "react-redux";

import {
    PLUS,
    MINUS,
    CLEAR,
    REMOVE_LAST_ITEM,
    PLACE_ORDER
} from "../store/cartReducer";

function CartPanel() {

    const dispatch = useDispatch();

    const items = useSelector(
        (state) => state.cart.items
    );

    const total = items.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    return (
        <div>
            <h2>Cart Panel</h2>

            {items.length === 0 ? (
                <p>Cart is Empty</p>
            ) : (
                items.map((item) => (
                    <div key={item.name}>
                        <h3>{item.name} - ₹{item.price}</h3>

                        <p>Quantity: {item.quantity}</p>

                        <button onClick={() =>
                            dispatch(PLUS(item.name))
                        }>+</button>

                        <button onClick={() =>
                            dispatch(MINUS(item.name))
                        }>-</button>
                    </div>
                ))
            )}

            <h3>Total: ₹{total}</h3>

            <button onClick={() =>
                dispatch(REMOVE_LAST_ITEM())
            }>
                Undo
            </button>

            <button onClick={() =>
                dispatch(CLEAR())
            }>
                Clear
            </button>

            <button
                onClick={() => dispatch(PLACE_ORDER())}
                disabled={items.length === 0}
            >
                Place order
            </button>
        </div>
    );
}

export default CartPanel;
