import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  list: [],
};

const shortsSlice = createSlice({
  name: "shorts",
  initialState,
  reducers: {
    setShorts: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const { setShorts } = shortsSlice.actions;
export default shortsSlice.reducer;
