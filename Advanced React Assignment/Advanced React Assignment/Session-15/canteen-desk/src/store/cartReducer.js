
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    lastOrderTotal: 0
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        ADD_ITEM: (state, action) => {
            const item = state.items.find(
                (i) => i.name === action.payload.name
            );

            if (item) {
                item.quantity++;
            } else {
                state.items.push({
                    ...action.payload,
                    quantity: 1
                });
            }
        },

        PLUS: (state, action) => {
            const item = state.items.find(
                (i) => i.name === action.payload
            );

            if (item) item.quantity++;
        },

        MINUS: (state, action) => {
            const item = state.items.find(
                (i) => i.name === action.payload
            );

            if (item) {
                item.quantity--;

                if (item.quantity === 0) {
                    state.items = state.items.filter(
                        (i) => i.name !== action.payload
                    );
                }
            }
        },

        CLEAR: (state) => {
            state.items = [];
        },

        REMOVE_LAST_ITEM: (state) => {
            if (state.items.length > 0) {
                const last = state.items[state.items.length - 1];

                last.quantity--;

                if (last.quantity === 0) {
                    state.items.pop();
                }
            }
        },

        PLACE_ORDER: (state) => {
            state.lastOrderTotal = state.items.reduce(
                (total, item) =>
                    total + item.price * item.quantity,
                0
            );

            state.items = [];
        }
    }
});

export const {
    ADD_ITEM,
    PLUS,
    MINUS,
    CLEAR,
    REMOVE_LAST_ITEM,
    PLACE_ORDER
} = cartSlice.actions;

export default cartSlice.reducer;
