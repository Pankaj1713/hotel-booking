import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import shortsSlice from "./slices/shortsSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  shorts: shortsSlice,
});

export default rootReducer;
