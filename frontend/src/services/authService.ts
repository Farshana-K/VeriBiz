import { api } from '../lib/api';
import type { ApiResponse } from '../types/api';
import type { LoginInput, Reviewer } from '../types/auth';
export const authService = { async login(input: LoginInput) { return (await api.post<ApiResponse<Reviewer>>('/reviewer/login', input)).data.data; }, async me() { return (await api.get<ApiResponse<Reviewer>>('/reviewer/me')).data.data; }, async logout() { await api.post('/reviewer/logout'); } };
