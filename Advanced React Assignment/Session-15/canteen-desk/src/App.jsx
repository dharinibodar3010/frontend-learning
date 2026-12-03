
import { Provider } from "react-redux";
import store from "./store/store";

import NavBar from "./components/NavBar";
import MenuList from "./components/MenuList";
import CartPanel from "./components/CartPanel";

function App() {
    return (
        <Provider store={store}>
            <NavBar />
            <MenuList />
            <CartPanel />
        </Provider>
    );
}

export default App;
