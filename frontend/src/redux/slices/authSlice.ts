import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authService } from '../../services/authService';
import type { LoginInput, Reviewer } from '../../types/auth';
export const login = createAsyncThunk('auth/login', (input: LoginInput) => authService.login(input));
export const checkSession = createAsyncThunk('auth/me', () => authService.me());
export const logout = createAsyncThunk('auth/logout', () => authService.logout());
const initialState: { reviewer: Reviewer | null; checked: boolean; loading: boolean } = { reviewer:null, checked:false, loading:false };
const slice = createSlice({ name:'auth', initialState, reducers:{}, extraReducers: b => { b.addCase(login.pending,s=>{s.loading=true;}).addCase(login.fulfilled,(s,a)=>{s.reviewer=a.payload;s.checked=true;s.loading=false;}).addCase(login.rejected,s=>{s.loading=false;}).addCase(checkSession.fulfilled,(s,a)=>{s.reviewer=a.payload;s.checked=true;}).addCase(checkSession.rejected,s=>{s.reviewer=null;s.checked=true;}).addCase(logout.fulfilled,s=>{s.reviewer=null;s.checked=true;}); } });
export default slice.reducer;
