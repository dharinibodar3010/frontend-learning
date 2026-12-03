
const initialState = {
  menu: [],
  menuStatus: "idle",
  menuError: null
};

const menuReducer = (state = initialState, action) => {
  switch (action.type) {

    case "MENU_LOADING":
      return {
        ...state,
        menuStatus: "loading",
        menuError: null
      };

    case "MENU_LOADED":
      return {
        ...state,
        menu: action.payload,
        menuStatus: "success",
        menuError: null
      };

    case "MENU_FAILED":
      return {
        ...state,
        menuStatus: "failed",
        menuError: action.payload
      };

    default:
      return state;
  }
};

export default menuReducer;
