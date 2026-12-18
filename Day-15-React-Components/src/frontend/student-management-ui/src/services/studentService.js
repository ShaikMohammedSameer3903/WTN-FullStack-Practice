import axios from 'axios';
import { appConfig } from '../config/env';

const api = axios.create({
  baseURL: appConfig.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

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
