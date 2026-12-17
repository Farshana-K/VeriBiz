import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { applicationService } from '../../services/applicationService';
import type { Application } from '../../types/application';
export const fetchApplications = createAsyncThunk('applications/list', (status: string) => applicationService.list(status));
const initialState: { items: Application[]; loading: boolean; error: string; requestId?: string } = {items:[],loading:false,error:''};
const slice = createSlice({name:'applications',initialState,reducers:{},extraReducers:b=>{b.addCase(fetchApplications.pending,(s,a)=>{s.loading=true;s.error='';s.requestId=a.meta.requestId;}).addCase(fetchApplications.fulfilled,(s,a)=>{if(s.requestId===a.meta.requestId){s.items=a.payload;s.loading=false;}}).addCase(fetchApplications.rejected,(s,a)=>{if(s.requestId===a.meta.requestId){s.loading=false;s.error=a.error.message || 'Unable to load applications';}});}});
export default slice.reducer;
