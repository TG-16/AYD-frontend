import { apiRequest, extractToken } from './apiClient';

export async function register(userName, email, password) {
  const data = await apiRequest('/api/auth/register', {
    method: 'POST',
    body: { userName, email, password },
  });
  return extractToken(data);
}

export async function login(email, password) {
  const data = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  return extractToken(data);
}

export async function forgotPassword(email) {
  return apiRequest('/api/auth/restPassword', {
    method: 'POST',
    body: { email },
  });
}

export async function resetPassword(newPassword, token) {
  return apiRequest(`/api/auth/realResetPassword?token=${encodeURIComponent(token)}`, {
    method: 'POST',
    body: { newPassword },
  });
}

export async function changePassword(oldPassword, newPassword, token) {
  return apiRequest('/api/auth/changePassword', {
    method: 'POST',
    body: { oldPassword, newPassword },
    token,
  });
}

export async function createApiKey(name, token) {
  return apiRequest('/api/auth/createApiKey', {
    method: 'POST',
    body: { name },
    token,
  });
}

export function getGoogleAuthUrl() {
  return process.env.REACT_APP_GOOGLE_AUTH_URL || '/api/auth/google';
}
