import apiClient from './apiClient';

interface LoginRequest { email: string; password: string }
interface LoginResponse { accessToken: string; refreshToken?: string; userId?: string }

export const login = async (payload: LoginRequest) => {
  const res = await apiClient.post<LoginResponse>('/auth/login', payload);
  if (res.data.accessToken) {
    try {
      localStorage.setItem('access_token', res.data.accessToken);
      if (res.data.refreshToken) localStorage.setItem('refresh_token', res.data.refreshToken);
    } catch (e) {
      // ignore storage errors
    }
  }
  return res.data;
};

export const logout = async () => {
  try {
    await apiClient.post('/auth/logout');
  } catch (e) {
    // swallow
  }
  try {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  } catch (e) {}
};
