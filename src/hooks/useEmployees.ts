import { useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../lib/api';
import type { Employee } from '../types';

export const useEmployees = (companyId: number = 1) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.employees.getAll(companyId);
      setEmployees(data || []);
    } catch (err: any) {
      setError(err.message);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }, [companyId]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const createEmployee = useCallback(async (employee: Partial<Employee>) => {
    setLoading(true);
    setError(null);
    try {
      await api.employees.create(employee);
      await fetchEmployees();
      return { success: true };
    } catch (err: any) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  const updateEmployee = useCallback(async (id: number, employee: Partial<Employee>) => {
    setLoading(true);
    setError(null);
    try {
      await api.employees.update(id, employee);
      await fetchEmployees();
      return { success: true };
    } catch (err: any) {
      console.log("err: ",err)
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  const deleteEmployee = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await api.employees.delete(id);
      await fetchEmployees();
      return { success: true };
    } catch (err: any) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  const bulkCreateEmployees = useCallback(async (employeesList: Partial<Employee>[]) => {
    setLoading(true);
    setError(null);
    try {
      await api.employees.bulkCreate(employeesList);
      await fetchEmployees();
      return { success: true };
    } catch (err: any) {
      console.log("err; ",err)
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchEmployees]);

  return useMemo(
    () => ({
      employees,
      loading,
      error,
      fetchEmployees,
      createEmployee,
      updateEmployee,
      deleteEmployee,
      bulkCreateEmployees,
    }),
    [employees, loading, error, fetchEmployees, createEmployee, updateEmployee, deleteEmployee, bulkCreateEmployees]
  );
};
