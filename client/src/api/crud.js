import { apiRequest } from './apiClient';

export async function createWorkspace(workspaceName, token) {
  return apiRequest('/api/crud/createWorkspace', {
    method: 'POST',
    body: { workspaceName },
    token,
  });
}

export async function createTable(workspaceId, tableName, token) {
  return apiRequest('/api/crud/createTable', {
    method: 'POST',
    body: { workspaceId, tableName },
    token,
  });
}

export async function addColumns(tableName, workspaceId, columns, token) {
  return apiRequest('/api/crud/addColumns', {
    method: 'POST',
    body: { tableName, workspaceId, columns },
    token,
  });
}

export async function insertData(tableName, workspaceId, data, token) {
  return apiRequest('/api/crud/insertData', {
    method: 'POST',
    body: { tableName, workspaceId, data },
    token,
  });
}

export async function readData(payload, token) {
  return apiRequest('/api/crud/readData', {
    method: 'POST',
    body: payload,
    token,
  });
}

export async function editSingleData(payload, token) {
  return apiRequest('/api/crud/editSingleData', {
    method: 'POST',
    body: payload,
    token,
  });
}

export async function deleteSingleData(payload, token) {
  return apiRequest('/api/crud/deleteSingleData', {
    method: 'POST',
    body: payload,
    token,
  });
}
