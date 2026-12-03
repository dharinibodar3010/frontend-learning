
import { useDispatch } from "react-redux";
import { ADD_ITEM } from "../store/cartReducer";

function MenuList() {

    const dispatch = useDispatch();

    const menu = [
        { name: "Samosa", price: 15 },
        { name: "Tea", price: 10 },
        { name: "Poha", price: 25 },
        { name: "Vada Pav", price: 30 },
        { name: "Sandwich", price: 50 },
        { name: "Dhokla", price: 40 }
    ];

    return (
        <div>
            <h2>Menu List</h2>

            {menu.map((item) => (
                <div key={item.name}>
                    <h3>{item.name} - ₹{item.price}</h3>

                    <button
                        onClick={() => dispatch(ADD_ITEM(item))}
                    >
                        Add
                    </button>
                </div>
            ))}

            <hr />
        </div>
    );
}

export default MenuList;
