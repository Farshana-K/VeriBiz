import { configureStore } from "@reduxjs/toolkit";
import auth from "./slices/authSlice";
import applications from "./slices/applicationSlice";
import draft from "./slices/draftSlice";
export const store = configureStore({ reducer: { auth, applications, draft } });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
