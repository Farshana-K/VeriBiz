import { createAsyncThunk } from '@reduxjs/toolkit';
import { errorMessage } from '../services/apiService';
export function createAppThunk<Result, Input>(name: string, run: (input: Input) => Promise<Result>) {
  return createAsyncThunk<Result, Input, { rejectValue: string }>(name, async (input, { rejectWithValue }) => {
    try { return await run(input); } catch (error: unknown) { return rejectWithValue(errorMessage(error)); }
  });
}
