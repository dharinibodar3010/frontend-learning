
const initialState = {
    orders: [],
    nextId: 1
};

function orderBookReducer(state, action) {

    switch (action.type) {

        case "add_order":
            return {
                ...state,
                orders: [
                    ...state.orders,
                    {
                        id: state.nextId,
                        customer: action.customer,
                        area: action.area,
                        thalis: Number(action.thalis),
                        delivered: false
                    }
                ],
                nextId: state.nextId + 1
            };

        case "delete_order":
            return {
                ...state,
                orders: state.orders.filter(
                    order => order.id !== action.id
                )
            };

        case "mark_delivered":
            return {
                ...state,
                orders: state.orders.map(order =>
                    order.id === action.id
                        ? {
                            ...order,
                            delivered: !order.delivered
                        }
                        : order
                )
            };

        case "edit_order":
            return {
                ...state,
                orders: state.orders.map(order =>
                    order.id === action.id
                        ? {
                            ...order,
                            area: action.area,
                            thalis: Number(action.thalis)
                        }
                        : order
                )
            };

        case "clear_delivered":
            return {
                ...state,
                orders: state.orders.filter(
                    order => !order.delivered
                )
            };

        default:
            return state;
    }
}

export { initialState };
export default orderBookReducer;
