import httpClient from './httpClient';

export const studentApi = {
  list: (params) => httpClient.get('/api/students', { params }).then((r) => r.data),
  getById: (id) => httpClient.get(`/api/students/${id}`).then((r) => r.data),
  getProfile: (id) => httpClient.get(`/api/students/${id}/profile`).then((r) => r.data),
  stats: () => httpClient.get('/api/students/stats').then((r) => r.data),
  create: (payload) => httpClient.post('/api/students', payload).then((r) => r.data),
  update: (id, payload) => httpClient.put(`/api/students/${id}`, payload).then((r) => r.data),
  remove: (id) => httpClient.delete(`/api/students/${id}`)
};

export const courseApi = {
  list: (params) => httpClient.get('/api/courses', { params }).then((r) => r.data),
  create: (payload) => httpClient.post('/api/courses', payload).then((r) => r.data),
  update: (id, payload) => httpClient.put(`/api/courses/${id}`, payload).then((r) => r.data),
  remove: (id) => httpClient.delete(`/api/courses/${id}`)
};

export const marksApi = {
  list: (params) => httpClient.get('/api/marks', { params }).then((r) => r.data),
  getSummary: (studentId) => httpClient.get(`/api/marks/student/${studentId}/summary`).then((r) => r.data),
  getNotifications: () => httpClient.get('/api/marks/notifications').then((r) => r.data),
  create: (payload) => httpClient.post('/api/marks', payload).then((r) => r.data),
  update: (id, payload) => httpClient.put(`/api/marks/${id}`, payload).then((r) => r.data),
  remove: (id) => httpClient.delete(`/api/marks/${id}`)
};

export function extractErrorMessage(err, fallback = 'Request failed') {
  const status = err?.response?.status;
  const data = err?.response?.data;
  if (status === 403) {
    return data?.message || 'Access denied (403): Your role does not have permission for this action.';
  }
  if (data?.fieldErrors) {
    return Object.entries(data.fieldErrors)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' | ');
  }
  return data?.message || err?.message || fallback;
}
