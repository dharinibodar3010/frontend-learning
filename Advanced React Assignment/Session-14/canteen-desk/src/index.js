
import store from "./store/store";
import { addItem, removeItem } from "./store/cartActions";

store.subscribe(() => {
    console.log(store.getState());
});

store.dispatch(addItem(1, "Samosa", 15));
store.dispatch(addItem(1, "Samosa", 15));
store.dispatch(addItem(2, "Tea", 10));
store.dispatch(removeItem(1));
