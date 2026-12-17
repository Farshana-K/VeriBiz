import { api } from '../lib/api';
import type { ApiResponse } from '../types/api';
import type { Application, ApplicationDetail, BusinessInput, DraftResult, ResumeResult } from '../types/application';
function payload(input: BusinessInput, file: File | null) { const data = new FormData(); Object.entries(input).forEach(([key,value]) => data.append(key,value)); if (file) data.append('document',file); return data; }
export const applicationService = {
 async saveDraft(input: BusinessInput, file: File | null, token?: string) { return (await api.post<ApiResponse<DraftResult>>('/applications/drafts', payload(input,file), { headers: token ? { 'X-Draft-Token': token } : {} })).data.data; },
 async submit(input: BusinessInput, file: File | null, token?: string) { return (await api.post<ApiResponse<Application>>('/applications/submit', payload(input,file), { headers: token ? { 'X-Draft-Token': token } : {} })).data.data; },
 async resume(token: string) { return (await api.get<ApiResponse<ResumeResult>>(`/drafts/resume/${encodeURIComponent(token)}`)).data.data; },
 async requestRecovery(email: string) { await api.post('/drafts/request-resume-link',{email}); },
 async verifyOtp(email: string, otp: string) { await api.post('/drafts/verify-otp',{email,otp}); },
 async list(status: string) { return (await api.get<ApiResponse<Application[]>>('/reviewer/applications',{params: status ? {status} : {}})).data.data; },
 async detail(id: string) { return (await api.get<ApiResponse<ApplicationDetail>>(`/reviewer/applications/${id}`)).data.data; },
 async decide(id: string, decision: 'APPROVED' | 'REJECTED', reason: string) { return (await api.patch<ApiResponse<ApplicationDetail>>(`/reviewer/applications/${id}/decision`,{decision,reason})).data.data; },
 async document(id: string) { return (await api.get<Blob>(`/reviewer/applications/${id}/document`,{responseType:'blob'})).data; },
 async retry(id: string) { await api.post(`/reviewer/applications/${id}/ai-review/retry`); }
};
