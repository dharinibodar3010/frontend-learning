
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchMenu } from "../store/menuActions";

const MenuList = () => {

  const dispatch = useDispatch();

  const { menu, menuStatus, menuError } = useSelector(
    (state) => state.menuData
  );

  useEffect(() => {
    dispatch(fetchMenu());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchMenu());
  };

  const handleAdd = (item) => {
    dispatch({
      type: "ADD_ITEM",
      payload: item
    });
  };

  return (
    <div className="menu-container">

      <h2>Canteen Menu</h2>

      <button onClick={handleRefresh}>
        Refresh Menu
      </button>

      {menuStatus === "loading" && (
        <p>Loading menu...</p>
      )}

      {menuStatus === "failed" && (
        <p className="error">{menuError}</p>
      )}

      {menuStatus === "success" && (
        <div className="menu-list">

          {menu.map((item) => (

            <div className="menu-card" key={item.id}>

              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <p>
                Status: {item.available ? "Available" : "Not Available"}
              </p>

              {item.available === true && (
                <button onClick={() => handleAdd(item)}>
                  Add
                </button>
              )}

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default MenuList;
