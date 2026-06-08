const API_BASE = process.env.REACT_APP_API_BASE_URL || '';

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, token, apiKey } = options;

  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (apiKey) headers['x-api-key'] = apiKey;

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Invalid server response');
  }

  if (!response.ok) {
    const message =
      typeof data.message === 'string'
        ? data.message
        : data.message?.message || 'Request failed';
    throw new Error(message);
  }

  return data;
}

export function extractToken(data) {
  if (data?.message?.token) return data.message.token;
  if (data?.token) return data.token;
  return null;
}
