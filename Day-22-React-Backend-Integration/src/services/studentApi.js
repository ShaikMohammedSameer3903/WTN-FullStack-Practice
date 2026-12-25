import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8082/api/students';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

function extractList(data) {
  return Array.isArray(data) ? data : data?.content || [];
}

export async function fetchStudentsAxios() {
  const { data } = await apiClient.get('');
  return extractList(data);
}

export async function fetchStudentsWithNativeFetch() {
  const res = await fetch(API_BASE_URL, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: Failed to fetch students`);
  }
  const data = await res.json();
  return extractList(data);
}

export async function searchStudentsApi(name) {
  const { data } = await apiClient.get('/search', { params: { name } });
  return extractList(data);
}

export async function createStudentApi(payload) {
  const { data } = await apiClient.post('', payload);
  return data;
}

export async function updateStudentApi(id, payload) {
  const { data } = await apiClient.put(`/${id}`, payload);
  return data;
}

export async function deleteStudentApi(id) {
  await apiClient.delete(`/${id}`);
}
