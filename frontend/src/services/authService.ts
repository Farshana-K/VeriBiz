import { API_ROUTES } from '../constants/apiRoutes';
import { apiService as api, refreshSession } from './apiService';
import { requireData, type ApiResponse } from '../types/api';
import type { LoginInput, Reviewer } from '../types/auth';

export const authService = {
  async login(input: LoginInput): Promise<Reviewer> {
    const { data } = await api.post<ApiResponse<Reviewer>>(API_ROUTES.AUTH.LOGIN, input);
    return requireData(data);
  },
  async me(): Promise<Reviewer> {
    const { data } = await api.get<ApiResponse<Reviewer>>(API_ROUTES.AUTH.ME);
    return requireData(data);
  },
  refresh: refreshSession,
  async logout(): Promise<void> { await api.post<ApiResponse>(API_ROUTES.AUTH.LOGOUT); },
};
