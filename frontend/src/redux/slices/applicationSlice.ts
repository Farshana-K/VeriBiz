import { createSlice } from "@reduxjs/toolkit";
import { applicationService } from "../../services/applicationService";
import { createAppThunk } from "../createAppThunk";
import type { Application, ApplicationDetail, BusinessInput, DraftResult, ResumeResult } from "../../types/application";
interface UploadInput { input: BusinessInput; file: File | null; token?: string; }
export const fetchApplications = createAppThunk<Application[], string>('applications/list', applicationService.list);
export const saveDraft = createAppThunk<DraftResult, UploadInput>('applications/saveDraft', ({ input, file, token }) => applicationService.saveDraft(input, file, token));
export const submitApplication = createAppThunk<Application, UploadInput>('applications/submit', ({ input, file, token }) => applicationService.submit(input, file, token));
export const resumeDraft = createAppThunk<ResumeResult, string>('applications/resume', applicationService.resume);
export const fetchApplicationDetail = createAppThunk<ApplicationDetail, string>('applications/detail', applicationService.detail);
export const decideApplication = createAppThunk<ApplicationDetail, { id: string; decision: 'APPROVED' | 'REJECTED'; reason: string }>('applications/decide', ({ id, decision, reason }) => applicationService.decide(id, decision, reason));
export const retryAIReview = createAppThunk<void, string>('applications/retry', applicationService.retry);
// Return an object URL rather than a non-serializable Blob in a Redux action.
export const loadDocument = createAppThunk<string, string>('applications/document', async id => URL.createObjectURL(await applicationService.document(id)));
const initialState: {
  items: Application[];
  loading: boolean;
  error: string;
  requestId?: string;
} = { items: [], loading: false, error: "" };
const slice = createSlice({
  name: "applications",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchApplications.pending, (s, a) => {
      s.loading = true;
      s.error = "";
      s.requestId = a.meta.requestId;
    })
      .addCase(fetchApplications.fulfilled, (s, a) => {
        if (s.requestId === a.meta.requestId) {
          s.items = a.payload;
          s.loading = false;
        }
      })
      .addCase(fetchApplications.rejected, (s, a) => {
        if (s.requestId === a.meta.requestId) {
          s.loading = false;
          s.error = a.payload || a.error.message || "Unable to load applications";
        }
      });
  },
});
export default slice.reducer;
