import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  snacks: [],
  loading: false,
  error: null,
};

const snackSlice = createSlice({
  name: "snacks",
  initialState,
  reducers: {
    setSnacks: (state, action) => {
      state.snacks = action.payload;
    },

    incrementOrderCount: (state, action) => {
      const snack = state.snacks.find(
        (s) => s.id === action.payload
      );
      if (snack) {
        snack.ordersCount += 1;
      }
    },
  },
});

export const { setSnacks, incrementOrderCount } = snackSlice.actions;
export default snackSlice.reducer;