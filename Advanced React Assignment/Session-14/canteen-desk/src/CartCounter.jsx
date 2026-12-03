
import { useState, useEffect } from "react";
import store from "./store/store";
import { addItem, removeItem, clearCart } from "./store/cartActions";

function CartCounter() {

    const [cart, setCart] = useState(store.getState());

    useEffect(() => {

        const unsubscribe = store.subscribe(() => {
            setCart(store.getState());
        });

        return () => {
            unsubscribe();
        };

    }, []);

    const totalItems = cart.items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div>
            <h1>Canteen Cart</h1>

            <button onClick={() => store.dispatch(addItem(1, "Samosa", 15))}>
                Add Samosa (₹15)
            </button>

            <button onClick={() => store.dispatch(addItem(2, "Tea", 10))}>
                Add Tea (₹10)
            </button>

            <button onClick={() => store.dispatch(removeItem(2))}>
                Remove Tea
            </button>

            <button onClick={() => store.dispatch(clearCart())}>
                Clear
            </button>

            <h2>Cart Items: {totalItems}</h2>

            <h2>Total: ₹{totalPrice}</h2>

            <h3>Cart Details</h3>

            {cart.items.map(item => (
                <p key={item.id}>
                    {item.name} - ₹{item.price} x {item.quantity}
                </p>
            ))}

        </div>
    );
}

export default CartCounter;
