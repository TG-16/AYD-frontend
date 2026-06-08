import { apiRequest } from './apiClient';

export async function getDashboard(token) {
  return apiRequest('/api/app/dashboard', { method: 'POST', token });
}

export async function getWorkspaces(token) {
  return apiRequest('/api/app/workspaces', { method: 'POST', token });
}

export async function getTables(workspaceId, token) {
  return apiRequest('/api/app/tables', {
    method: 'POST',
    body: { workspaceId },
    token,
  });
}

export async function getProfile(token) {
  return apiRequest('/api/app/showProfile', { token });
}

export async function getApiKeys(token) {
  return apiRequest('/api/app/getApiKeys', { token });
}
