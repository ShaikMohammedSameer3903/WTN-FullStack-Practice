import axios from 'axios';
import { appConfig } from '../config/env';

export const AUTH_STORAGE_KEY = 'wtn_student_auth';
export const AUTH_UNAUTHORIZED_EVENT = 'wtn:unauthorized';

const api = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  try {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    const session = saved ? JSON.parse(saved) : null;
    if (session?.token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${session.token}`;
    }
  } catch {
    // Ignore malformed localStorage payload
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(error);
  }
);

export const getDashboardStats = async () => {
  const response = await api.get('/stats');
  return response.data;
};

export const getStudents = async (
  page = 0,
  size = appConfig.defaultPageSize,
  sortBy = 'studentId',
  sortDir = 'desc'
) => {
  const response = await api.get('', {
    params: { page, size, sortBy, sortDir },
  });
  return response.data;
};

export const getStudentById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createStudent = async (studentData) => {
  const response = await api.post('', studentData);
  return response.data;
};

export const updateStudent = async (id, studentData) => {
  const response = await api.put(`/${id}`, studentData);
  return response.data;
};

export const deleteStudent = async (id) => {
  await api.delete(`/${id}`);
};

export const searchStudents = async (name) => {
  const response = await api.get('/search', { params: { name } });
  return response.data;
};

export const getStudentsByDepartment = async (department) => {
  const response = await api.get(`/department/${encodeURIComponent(department)}`);
  return response.data;
};

export const getStudentsByMarksGreaterThan = async (marks) => {
  const response = await api.get('/marks-greater-than', { params: { marks } });
  return response.data;
};
