import { configureStore } from "@reduxjs/toolkit";
import cardsReducer from "./cardsSlice.js";
import uiReducer from "./uiSlice.js";

const store = configureStore({
    reducer: {
        // Add your reducers here
        cards:cardsReducer,
        ui:uiReducer
    },
});

export default store;