
import { useDispatch, useSelector } from "react-redux";

const CartPanel = () => {

  const dispatch = useDispatch();

  const items = useSelector(
    (state) => state.cart.items
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h2>Cart Details</h2>

      <h3>Cart Items: {items.reduce(
        (sum, item) => sum + item.quantity,
        0
      )}</h3>

      <h3>Total: ₹{total}</h3>

      {items.length === 0 && (
        <p>Your cart is empty.</p>
      )}

      {items.map((item) => (

        <div className="cart-item" key={item.id}>

          <h3>{item.name}</h3>

          <p>₹{item.price} x {item.quantity}</p>

          <button
            onClick={() =>
              dispatch({
                type: "INCREASE_ITEM",
                payload: item.id
              })
            }
          >
            +
          </button>

          <button
            onClick={() =>
              dispatch({
                type: "DECREASE_ITEM",
                payload: item.id
              })
            }
          >
            -
          </button>

        </div>

      ))}

      <button
        onClick={() => dispatch({ type: "CLEAR_CART" })}
      >
        Clear Cart
      </button>

    </div>
  );
};

export default CartPanel;
