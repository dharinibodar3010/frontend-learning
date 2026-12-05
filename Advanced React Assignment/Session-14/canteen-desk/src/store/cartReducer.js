
const initialState = {
    items: []
};

function cartReducer(state = initialState, action) {

    switch (action.type) {

        case "ADD_ITEM": {
            const existingItem = state.items.find(
                item => item.id === action.payload.id
            );

            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                };
            }

            return {
                ...state,
                items: [
                    ...state.items,
                    { ...action.payload, quantity: 1 }
                ]
            };
        }

        case "REMOVE_ITEM": {
            return {
                ...state,
                items: state.items
                    .map(item =>
                        item.id === action.payload
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    )
                    .filter(item => item.quantity > 0)
            };
        }

        case "CLEAR_CART":
            return {
                ...state,
                items: []
            };

        default:
            return state;
    }
}

export default cartReducer;
