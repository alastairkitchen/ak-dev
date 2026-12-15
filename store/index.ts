import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice";
import contentReducer from "./contentSlice";

export const store = configureStore({
  reducer: { app: appReducer, content: contentReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
