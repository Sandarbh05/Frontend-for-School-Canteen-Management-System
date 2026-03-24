import { configureStore } from "@reduxjs/toolkit";
import snackReducer from "./slices/snackSlice";
import studentReducer from "./slices/studentSlice";
import orderReducer from "./slices/orderSlice";

const store = configureStore({
  reducer: {
    snacks: snackReducer,
    students: studentReducer,
    orders: orderReducer,
  },
});

export default store;