 import userReducer from "./Slice/Userslice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    reducer: {
        user: userReducer,
    },
});

export default store;
