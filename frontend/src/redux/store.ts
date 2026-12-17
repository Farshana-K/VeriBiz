import { configureStore } from '@reduxjs/toolkit';
import auth from './slices/authSlice';
import applications from './slices/applicationSlice';
export const store = configureStore({reducer:{auth,applications}});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
