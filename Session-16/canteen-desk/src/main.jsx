
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

import App from "./App";
import store from "./store/store";
import "./index.css";

// Redux Thunk Test
store.dispatch((dispatch) => {

  console.log("thunk works");

  dispatch({
    type: "ADD_ITEM",
    payload: {
      id: "test-samosa",
      name: "Samosa",
      price: 15
    }
  });

});

ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>

);
