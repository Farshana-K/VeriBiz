import axios from 'axios';
import { API_ROUTES } from '../constants/apiRoutes';
import { PAGE_ROUTES } from '../constants/pageRoutes';
import type { ApiResponse } from '../types/api';
import type { Reviewer } from '../types/auth';
import { requireData } from '../types/api';

const config = { baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1', withCredentials: true };
export const apiService = axios.create(config);
const refreshClient = axios.create(config);
let refreshPromise: Promise<Reviewer> | null = null;
let generation = 0;

export function refreshSession(): Promise<Reviewer> {
  if (!refreshPromise) {
    refreshPromise = refreshClient.post<ApiResponse<Reviewer>>(API_ROUTES.AUTH.REFRESH)
      .then(({ data }) => { const reviewer = requireData(data); generation++; return reviewer; })
      .finally(() => { refreshPromise = null; });
  }
  return refreshPromise;
}

type RetryConfig = import('axios').InternalAxiosRequestConfig & { _retry?: boolean; _generation?: number };
apiService.interceptors.request.use((config: RetryConfig) => {
  config._generation = generation;
  return config;
});
apiService.interceptors.response.use(response => response, async (error: unknown) => {
  if (!axios.isAxiosError(error)) throw error;
  const config = error.config as RetryConfig | undefined;
  const url = config?.url || '';
  const protectedRequest = url === API_ROUTES.AUTH.ME || url === API_ROUTES.REVIEWER.APPLICATIONS || url.startsWith(API_ROUTES.REVIEWER.APPLICATIONS + '/');
  if (error.response?.status !== 401 || !config || config._retry || !protectedRequest) throw error;
  config._retry = true;
  try {
    if (config._generation === generation) await refreshSession();
  } catch (refreshError) {
    if (window.location.pathname.startsWith(PAGE_ROUTES.REVIEWER) && window.location.pathname !== PAGE_ROUTES.LOGIN) window.location.replace(PAGE_ROUTES.LOGIN);
    throw refreshError;
  }
  return apiService(config);
});

export function errorMessage(error: unknown): string {
  if (typeof error === 'string') return error;
  if (axios.isAxiosError<ApiResponse>(error)) return error.response?.data?.message || error.message;
  if (error instanceof Error) return error.message;
  if (typeof error === 'object' && error !== null && 'message' in error && typeof error.message === 'string') return error.message;
  return 'Something went wrong.';
}
