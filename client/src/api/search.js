import { apiRequest } from './apiClient';

export async function globalSearch(payload, token) {
  return apiRequest('/api/search/globalSearch', {
    method: 'POST',
    body: payload,
    token,
  });
}
