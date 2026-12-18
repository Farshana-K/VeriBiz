import { apiService as api } from './apiService';
import { API_ROUTES } from '../constants/apiRoutes';
import { requireData, type ApiResponse } from '../types/api';
import type { Application, ApplicationListQuery, ApplicationListResult, ApplicationDetail, BusinessInput, DraftResult, ResumeResult } from '../types/application';
function payload(input: BusinessInput, file: File | null) { const data = new FormData(); Object.entries(input).forEach(([key,value]) => data.append(key,value)); if (file) data.append('document',file); return data; }
export const applicationService = {
 async saveDraft(input: BusinessInput, file: File | null, token?: string) { return requireData((await api.post<ApiResponse<DraftResult>>(API_ROUTES.APPLICATION.SAVE_DRAFT, payload(input,file), { headers: token ? { 'X-Draft-Token': token } : {} })).data); },
 async submit(input: BusinessInput, file: File | null, token?: string) { return requireData((await api.post<ApiResponse<Application>>(API_ROUTES.APPLICATION.SUBMIT, payload(input,file), { headers: token ? { 'X-Draft-Token': token } : {} })).data); },
 async resume(token: string) { return requireData((await api.get<ApiResponse<ResumeResult>>(API_ROUTES.DRAFT.RESUME(token))).data); },
 async requestRecovery(email: string) { await api.post(API_ROUTES.DRAFT.REQUEST_RECOVERY,{email}); },
 async verifyOtp(email: string, otp: string) { await api.post(API_ROUTES.DRAFT.VERIFY_OTP,{email,otp}); },
 async list({ page, limit, status }: ApplicationListQuery): Promise<ApplicationListResult> { return requireData((await api.get<ApiResponse<ApplicationListResult>>(API_ROUTES.REVIEWER.APPLICATIONS, { params: { page, limit, ...(status ? { status } : {}) } })).data); },
 async detail(id: string) { return requireData((await api.get<ApiResponse<ApplicationDetail>>(API_ROUTES.REVIEWER.DETAIL(id))).data); },
 async decide(id: string, decision: 'APPROVED' | 'REJECTED', reason: string) { return requireData((await api.patch<ApiResponse<ApplicationDetail>>(API_ROUTES.REVIEWER.DECISION(id),{decision,reason})).data); },
 async document(id: string) { return (await api.get<Blob>(API_ROUTES.REVIEWER.DOCUMENT(id),{responseType:'blob'})).data; },
 async retry(id: string) { await api.post(API_ROUTES.REVIEWER.RETRY(id)); }
};
