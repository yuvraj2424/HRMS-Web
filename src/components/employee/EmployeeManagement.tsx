import { useState, useCallback, useMemo, ChangeEvent, useEffect } from 'react';
import { parseEmployeeExcel, downloadEmployeeTemplate } from '../../utils/excelUtils';
import EmployeeForm from '../EmployeeForm';
import EmployeeHeader from './EmployeeHeader';
import EmployeeTable from './EmployeeTable';
import SearchInput from '../ui/SearchInput';
import { Card, CardBody } from '../ui/Card';
import { useEmployees } from '../../hooks/useEmployees';
import { useSearch } from '../../hooks/useSearch';
import type { Employee } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';

export default function EmployeeManagement() {
    const { user } = useAuth();

    const { employees, loading, createEmployee, updateEmployee, deleteEmployee, bulkCreateEmployees } = useEmployees(user.company_id);
    const [showForm, setShowForm] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
    const [companyData, setCompanyData] = useState({
        "departments": [],
        "designations": []
    })
    const [templateData,setTemplateData] = useState({
        "payment":[],
        "deduction":[]
    })

    const searchFields = useMemo<(keyof Employee)[]>(
        () => ['employee_id', 'first_name', 'last_name', 'full_name', 'email', 'work_email'],
        []
    );

    const { searchTerm, filteredItems, handleSearch } = useSearch(employees, searchFields);

    useEffect(() => {
        getData()
    }, [])

    async function getData() {
        try {

             const[depart_data,desig_data,paymentData,deductionData] =await Promise.all([await api.company.getDepartments(), await api.company.getDesignations(),api.company.getTemplate('payment'),api.company.getTemplate('deduction')])
           
            setTemplateData({
                "payment":paymentData,
                "deduction":deductionData
            })

            setCompanyData({
                "departments": depart_data,
                "designations": desig_data
            })
        } catch (error) {
            console.error('Error fetching settings:', error);
        }

    }

    const handleAddClick = useCallback(() => {
        setShowForm(true);
        setEditingEmployee(null);
    }, []);

    const handleEdit = useCallback((employee: Employee) => {
        
        setEditingEmployee(employee);
        setShowForm(true);
    }, []);

    const handleDelete = useCallback(
        async (id: number) => {
            if (!confirm('Are you sure you want to delete this employee?')) return;

            const result = await deleteEmployee(id);
            if (result.success) {
                alert('Employee deleted successfully');
            } else {
                alert('Error deleting employee: ' + result.error);
            }
        },
        [deleteEmployee]
    );

    const handleSubmit = useCallback(
        async (data: Partial<Employee>) => {
            const result = editingEmployee
                ? await updateEmployee(editingEmployee.id!, data)
                : await createEmployee(data);

            if (result.success) {
                alert(editingEmployee ? 'Employee updated successfully' : 'Employee added successfully');
                setShowForm(false);
                setEditingEmployee(null);
            } else {
                alert('Error saving employee: ' + result.error);
            }
        },
        [editingEmployee, createEmployee, updateEmployee]
    );

    const handleCancel = useCallback(() => {
        setShowForm(false);
        setEditingEmployee(null);
    }, []);

    const handleFileUpload = useCallback(
        async (e: ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (!file) return;

            try {
                const employeesData = await parseEmployeeExcel(file);
                // console.log("employeesData: ",employeesData)
                const result = await bulkCreateEmployees(employeesData);
                console.log("result: ", result)
                if (result.success) {
                    alert(`Successfully imported ${employeesData.length} employees`);
                } else {
                    alert('Error importing employees: ' + result.error);
                }
            } catch (error: any) {
                alert('Error importing employees: ' + error.message);
            }

            e.target.value = '';
        },
        [bulkCreateEmployees]
    );

    const employeeCount = useMemo(() => {
        return {
            filtered: filteredItems.length,
            total: employees.length,
        };
    }, [filteredItems.length, employees.length]);

    return (
        <div className="space-y-6">
            <EmployeeHeader
                onAddClick={handleAddClick}
                onDownloadTemplate={() => downloadEmployeeTemplate(employees)}
                onFileUpload={handleFileUpload}
                loading={loading}
            />

            <Card>

                <SearchInput
                    value={searchTerm}
                    onChange={handleSearch}
                    placeholder="Search employees by number, name, or email..."
                />

            </Card>

            {showForm && (
                <EmployeeForm templateData={templateData} companyData={companyData} employee={editingEmployee} onSubmit={handleSubmit} onCancel={handleCancel} loading={loading} />
            )}

            <Card>
                <EmployeeTable  employees={filteredItems} loading={loading} onEdit={handleEdit} onDelete={handleDelete} />

                {employeeCount.filtered > 0 && (
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                        <p className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-gray-900">{employeeCount.filtered}</span> of{' '}
                            <span className="font-semibold text-gray-900">{employeeCount.total}</span> employees
                        </p>
                    </div>
                )}
            </Card>
        </div>
    );
}
