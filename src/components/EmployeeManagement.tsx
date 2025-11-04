import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { Users, Upload, Download, Plus, Edit, Trash2, Search } from 'lucide-react';
import type { Employee } from '../types';
import { parseEmployeeExcel } from '../utils/excelUtils';
import EmployeeForm from './EmployeeForm';

export default function EmployeeManagement() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [templateData,setTemplateData] = useState({
        "payment":[],
        "deduction":[]
    })

    const filteredEmployees = employees.filter(emp =>
        emp.employee_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        setLoading(true);
        try {
            const[data,paymentData,deductionData] =await Promise.all([api.employees.getAll(1),api.company.getTemplate('payment'),api.company.getTemplate('deduction')])
            console.log("paymentData: ",paymentData)
            setTemplateData({
                "payment":paymentData,
                "deduction":deductionData
            })
         
            setEmployees(data || []);
        } catch (error: any) {
            alert('Error fetching employees: ' + error.message);
        }
        setLoading(false);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        try {
            const employeesData = await parseEmployeeExcel(file);
            const result = await api.employees.bulkCreate(employeesData);

            alert(result.message || `Successfully imported ${employeesData.length} employees`);
            fetchEmployees();
        } catch (error: any) {
            alert('Error importing employees: ' + error.message);
        }
        setLoading(false);
        e.target.value = '';
    };

    const handleSubmit = async (data: Partial<Employee>) => {
        setLoading(true);
        try {
            if (editingEmployee) {
                await api.employees.update(editingEmployee.id!, data);
                alert('Employee updated successfully');
            } else {
                await api.employees.create(data);
                alert('Employee added successfully');
            }

            setShowForm(false);
            setEditingEmployee(null);
            fetchEmployees();
        } catch (error: any) {
            alert('Error saving employee: ' + error.message);
        }
        setLoading(false);
    };

    const handleEdit = (employee: Employee) => {
        setEditingEmployee(employee);
        setShowForm(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this employee?')) return;

        setLoading(true);
        try {
            await api.employees.delete(id);
            alert('Employee deleted successfully');
            fetchEmployees();
        } catch (error: any) {
            alert('Error deleting employee: ' + error.message);
        }
        setLoading(false);
    };

    function onTemplate() {
        // downloadEmployeeTemplate()
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-3 rounded-xl shadow-lg">
                            <Users className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Employee Master</h2>
                            <p className="text-sm text-gray-500 mt-0.5">Manage employee records and information</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={onTemplate}
                            className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            Template
                        </button>
                        <label className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-medium rounded-lg hover:from-emerald-600 hover:to-green-600 transition-all cursor-pointer shadow-lg shadow-emerald-500/30">
                            <Upload className="w-4 h-4" />
                            Import Excel
                            <input
                                type="file"
                                accept=".xlsx,.xls"
                                onChange={handleFileUpload}
                                className="hidden"
                                disabled={loading}
                            />
                        </label>
                        <button
                            onClick={() => {
                                setShowForm(true);
                                setEditingEmployee(null);
                            }}
                            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all shadow-lg shadow-teal-500/30"
                        >
                            <Plus className="w-4 h-4" />
                            Add Employee
                        </button>
                    </div>
                </div>

                <div className="mt-6 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search employees by number, name, or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    />
                </div>
            </div>

            {showForm && (
                <EmployeeForm
                    employee={editingEmployee}
                    onSubmit={handleSubmit}
                    templateData={templateData}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingEmployee(null);
                    }}
                    loading={loading}
                />
            )}

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-teal-50 to-cyan-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    Employee No.
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    Full Name
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    Email
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    Department
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    Location
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    CTC
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                                            <p>Loading employees...</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredEmployees.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center gap-2">
                                            <Users className="w-12 h-12 text-gray-300" />
                                            <p className="font-medium">
                                                {searchTerm ? 'No employees found matching your search' : 'No employees found'}
                                            </p>
                                            <p className="text-sm">
                                                {searchTerm ? 'Try adjusting your search terms' : 'Add employees manually or import from Excel'}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredEmployees.map((employee) => (
                                    <tr key={employee.id} className="hover:bg-teal-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                            {employee.employee_id}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {employee.full_name || `${employee.first_name} ${employee.last_name}`}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {employee.email || employee.work_email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {employee.department || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {employee.job_location || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {employee.ctc ? `₹${employee.ctc.toLocaleString('en-IN')}` : '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${employee.status === 'active'
                                                    ? 'bg-emerald-100 text-emerald-800'
                                                    : 'bg-red-100 text-red-800'
                                                }`}>
                                                {employee.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(employee)}
                                                    className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                                                    title="Edit employee"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(employee.id!)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete employee"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {filteredEmployees.length > 0 && (
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                        <p className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-gray-900">{filteredEmployees.length}</span> of{' '}
                            <span className="font-semibold text-gray-900">{employees.length}</span> employees
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
