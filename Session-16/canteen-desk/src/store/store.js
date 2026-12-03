
import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";

import cartReducer from "./cartReducer";
import menuReducer from "./menuReducer";

const rootReducer = combineReducers({
  cart: cartReducer,
  menuData: menuReducer
});

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
