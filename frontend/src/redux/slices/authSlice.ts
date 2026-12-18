import { createSlice } from '@reduxjs/toolkit';
import { createAppThunk } from '../createAppThunk';
import { authService } from '../../services/authService';
import type { LoginInput, Reviewer } from '../../types/auth';
import type { RootState } from '../store';

export const login = createAppThunk<Reviewer, LoginInput>('auth/login', authService.login);
export const checkSession = createAppThunk<Reviewer, void>('auth/me', authService.me);
export const logout = createAppThunk<void, void>('auth/logout', authService.logout);
interface AuthState { reviewer: Reviewer | null; checked: boolean; loading: boolean; error: string | null; }
const initialState: AuthState = { reviewer: null, checked: false, loading: false, error: null };
const authSlice = createSlice({
  name: 'auth', initialState,
  reducers: { clearAuthError(state) { state.error = null; } },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.reviewer = action.payload; state.checked = true; state.loading = false; })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload || 'Login failed'; })
      .addCase(checkSession.fulfilled, (state, action) => { state.reviewer = action.payload; state.checked = true; })
      .addCase(checkSession.rejected, state => { state.reviewer = null; state.checked = true; })
      .addCase(logout.fulfilled, state => { state.reviewer = null; state.checked = true; })
      .addCase(logout.rejected, (state, action) => { state.error = action.payload || 'Logout failed'; });
  },
});
export const { clearAuthError } = authSlice.actions;
export const selectReviewer = (state: RootState) => state.auth.reviewer;
export default authSlice.reducer;
