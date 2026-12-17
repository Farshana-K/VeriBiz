import axios from 'axios';
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1', withCredentials: true });
export function errorMessage(error: unknown): string { if (axios.isAxiosError(error)) return error.response?.data?.message || error.message; return error instanceof Error ? error.message : 'Something went wrong.'; }
