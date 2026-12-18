import { createSlice } from '@reduxjs/toolkit';
import { createAppThunk } from '../createAppThunk';
import { applicationService } from '../../services/applicationService';
export const requestRecovery = createAppThunk<void, string>('draft/requestRecovery', applicationService.requestRecovery);
export const verifyOtp = createAppThunk<void, { email: string; otp: string }>('draft/verifyOtp', ({ email, otp }) => applicationService.verifyOtp(email, otp));
const draftSlice = createSlice({ name: 'draft', initialState: { loading: false, error: '' }, reducers: {}, extraReducers: builder => {
  builder.addCase(requestRecovery.pending, state => { state.loading = true; state.error = ''; })
    .addCase(requestRecovery.fulfilled, state => { state.loading = false; })
    .addCase(requestRecovery.rejected, (state, action) => { state.loading = false; state.error = action.payload || 'Recovery failed'; })
    .addCase(verifyOtp.pending, state => { state.loading = true; state.error = ''; })
    .addCase(verifyOtp.fulfilled, state => { state.loading = false; })
    .addCase(verifyOtp.rejected, (state, action) => { state.loading = false; state.error = action.payload || 'Verification failed'; });
}});
export default draftSlice.reducer;
