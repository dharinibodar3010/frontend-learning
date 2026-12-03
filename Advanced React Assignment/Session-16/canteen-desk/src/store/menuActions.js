
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export const fetchMenu = () => {
  return async (dispatch) => {

    dispatch({ type: "MENU_LOADING" });

    try {
      const querySnapshot = await getDocs(
        collection(db, "canteenMenu")
      );

      const items = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      dispatch({
        type: "MENU_LOADED",
        payload: items
      });

    } catch (error) {
      dispatch({
        type: "MENU_FAILED",
        payload: error.message
      });
    }
  };
};
