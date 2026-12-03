
import React, { useReducer, useState } from "react";

import orderBookReducer from "../orderBookReducer";

import OrderRow from "./OrderRow";

const startingState = {
    orders: [
        {
            id: 1,
            customer: "Rahul",
            area: "Navrangpura",
            thalis: 2,
            delivered: false
        },
        {
            id: 2,
            customer: "Amit",
            area: "Satellite",
            thalis: 3,
            delivered: false
        },
        {
            id: 3,
            customer: "Priya",
            area: "Vastrapur",
            thalis: 4,
            delivered: false
        }
    ],
    nextId: 4
};

function OrderBook() {

    const [state, dispatch] = useReducer(
        orderBookReducer,
        startingState
    );

    const [customer, setCustomer] = useState("");
    const [area, setArea] = useState("");
    const [thalis, setThalis] = useState("");

    function handleAddOrder(e) {

        e.preventDefault();

        if (
            !customer.trim() ||
            !area.trim() ||
            Number(thalis) < 1 ||
            thalis === ""
        ) {
            alert("Please enter valid order details");
            return;
        }

        dispatch({
            type: "add_order",
            customer: customer,
            area: area,
            thalis: Number(thalis)
        });

        setCustomer("");
        setArea("");
        setThalis("");
    }

    const pendingAmount = state.orders
        .filter(order => !order.delivered)
        .reduce(
            (total, order) => total + order.thalis * 80,
            0
        );

    return (
        <div className="container">

            <h1>Tiffin Order Book</h1>

            <h2>Add New Order</h2>

            <form onSubmit={handleAddOrder}>

                <input
                    type="text"
                    placeholder="Customer Name"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Number of Thalis"
                    min="1"
                    value={thalis}
                    onChange={(e) => setThalis(e.target.value)}
                    required
                />

                <button type="submit">
                    Add Order
                </button>

            </form>

            <div className="order-header">

                <h2>All Orders</h2>

                <button
                    onClick={() =>
                        dispatch({
                            type: "clear_delivered"
                        })
                    }
                >
                    Clear Delivered
                </button>

            </div>

            <div className="orders-list">

                {state.orders.length === 0 ? (
                    <p>No orders available.</p>
                ) : (
                    state.orders.map(order => (
                        <OrderRow
                            key={order.id}
                            order={order}
                            dispatch={dispatch}
                        />
                    ))
                )}

            </div>

            <footer>
                <h2>Pending Amount: ₹{pendingAmount}</h2>
            </footer>

        </div>
    );
}

export default OrderBook;
