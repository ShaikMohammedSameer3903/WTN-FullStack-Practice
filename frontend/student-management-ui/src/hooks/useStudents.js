import { useState, useEffect, useCallback } from 'react';
import { appConfig } from '../config/env';
import {
  getStudents,
  searchStudents,
  getStudentsByDepartment,
  deleteStudent,
} from '../services/studentService';

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getStudents(0, appConfig.defaultPageSize, 'studentId', 'desc');
      setStudents(data.content || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect to the backend server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      return fetchStudents();
    }
    setLoading(true);
    setError('');
    try {
      const data = await searchStudents(query.trim());
      setStudents(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDepartmentFilter = async (department) => {
    if (!department || department === 'ALL') {
      return fetchStudents();
    }
    setLoading(true);
    setError('');
    try {
      const data = await getStudentsByDepartment(department);
      setStudents(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Department filter failed.');
    } finally {
      setLoading(false);
    }
  };

  const removeStudent = async (id) => {
    await deleteStudent(id);
    setStudents((prev) => prev.filter((s) => s.studentId !== id));
  };

  return {
    students,
    loading,
    error,
    fetchStudents,
    handleSearch,
    handleDepartmentFilter,
    removeStudent,
  };
}
