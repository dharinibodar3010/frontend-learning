
import React, { useState } from "react";

function OrderRow({ order, dispatch }) {

    const [isEditing, setIsEditing] = useState(false);
    const [area, setArea] = useState(order.area);
    const [thalis, setThalis] = useState(order.thalis);

    function handleEdit() {
        setArea(order.area);
        setThalis(order.thalis);
        setIsEditing(true);
    }

    function handleSave() {

        if (!area.trim() || Number(thalis) < 1) {
            alert("Please enter valid details");
            return;
        }

        dispatch({
            type: "edit_order",
            id: order.id,
            area: area,
            thalis: Number(thalis)
        });

        setIsEditing(false);
    }

    function handleCancel() {
        setArea(order.area);
        setThalis(order.thalis);
        setIsEditing(false);
    }

    return (
        <div className="order-row">

            <div className="order-details">

                <h3>{order.customer}</h3>

                {isEditing ? (
                    <div className="edit-box">

                        <input
                            type="text"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                            placeholder="Enter Area"
                        />

                        <input
                            type="number"
                            min="1"
                            value={thalis}
                            onChange={(e) => setThalis(e.target.value)}
                            placeholder="Enter Thalis"
                        />

                        <button onClick={handleSave}>
                            Save
                        </button>

                        <button onClick={handleCancel}>
                            Cancel
                        </button>

                    </div>
                ) : (
                    <p>
                        {order.area} - {order.thalis} Thalis
                    </p>
                )}

                <p>
                    Status:
                    <span className={order.delivered ? "delivered" : "pending"}>
                        {order.delivered ? " Delivered" : " Pending"}
                    </span>
                </p>

            </div>

            <div className="actions">

                <button
                    onClick={() =>
                        dispatch({
                            type: "mark_delivered",
                            id: order.id
                        })
                    }
                >
                    {order.delivered ? "Mark Pending" : "Mark Delivered"}
                </button>

                <button onClick={handleEdit}>
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() =>
                        dispatch({
                            type: "delete_order",
                            id: order.id
                        })
                    }
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default OrderRow;
