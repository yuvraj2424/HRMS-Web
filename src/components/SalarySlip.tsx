import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { FileText, Download, Printer, Send, Mail, Loader } from 'lucide-react';
import { formatCurrency } from '../utils/salaryCalculations';

export default function SalarySlip() {
    const [employees, setEmployees] = useState<any[]>([]);
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [salarySlip, setSalarySlip] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const data = await api.employees.getAll(1);

            setEmployees(data.filter((e: any) => e.status === 'active') || []);
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    };

    const handleSend = async() => {
        if (salarySlip) {
            setSending(true);
            const res = await api.payroll.sendPayrollByMail(salarySlip)
            if(res){
                alert("Email sent successfully")
            }
            setSending(false);
        }

    }

    const generateSalarySlip = async () => {
        if (!selectedEmployee) {
            alert('Please select an employee');
            return;
        }

        setLoading(true);
        try {
            const payroll = await api.payroll.getSalarySlip(
                parseInt(selectedEmployee),
                selectedMonth,
                selectedYear
            );

            if (!payroll) {
                alert('No salary record found for the selected period');
                setSalarySlip(null);
            } else {
                setSalarySlip(payroll);
            }
        } catch (error: any) {
            alert('Error generating salary slip: ' + error.message);
            setSalarySlip(null);
        }
        setLoading(false);
    };

    const handlePrint = () => {
        window.print();
    };

    const getMonthName = (month: number) => {
        return new Date(2024, month - 1).toLocaleString('default', { month: 'long' });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between print:hidden">
                <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-cyan-600" />
                    <h2 className="text-2xl font-bold text-gray-800">Salary Slip Generator</h2>
                </div>
                <div className='flex flex-row gap-2'>
                    {salarySlip && (
                        <button
                            onClick={handlePrint}
                            className="px-6 flex items-center py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-500/30"
                        >
                            <Printer className="w-4 h-4 mr-1" />
                            Print
                        </button>
                    )}

                    {salarySlip && (
                        <button
                            onClick={handleSend}
                            disabled={sending}
                            className="px-6 flex items-center py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-500/30"
                        >
                           {sending ? <Loader className="w-4 h-4 mr-1 animate-spin" /> : <Mail className="w-4 h-4 mr-1" />} 
                            Send
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md print:hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Employee *
                        </label>
                        <select
                            value={selectedEmployee}
                            onChange={(e) => setSelectedEmployee(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">Select Employee</option>
                            {employees.map((emp) => (
                                <option key={emp.id} value={emp.id}>
                                    {emp.employee_id} - {emp.full_name || `${emp.first_name} ${emp.last_name}`}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Month *
                        </label>
                        <select
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            {Array.from({ length: 12 }, (_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {getMonthName(i + 1)}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Year *
                        </label>
                        <select
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            {Array.from({ length: 5 }, (_, i) => (
                                <option key={i} value={new Date().getFullYear() - 2 + i}>
                                    {new Date().getFullYear() - 2 + i}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="mt-4">
                    <button
                        onClick={generateSalarySlip}
                        disabled={loading}
                        className="px-6 w-full py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-500/30"
                    >
                        {loading ? 'Generating...' : 'Generate Salary Slip'}
                    </button>
                </div>
            </div>

            {salarySlip && (
                <div className="bg-white rounded-lg shadow-lg overflow-hidden print:shadow-none">
                    <div className="p-4">
                        <div className="border-b-2 border-gray-300 pb-2 mb-2">
                            <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                                TechCorp Solutions - {getMonthName(salarySlip.month)} {salarySlip.year}
                            </h1>
                            {/* <p className="text-center text-gray-600">Salary Slip</p>
              <p className="text-center text-gray-600 font-medium mt-2">
                {getMonthName(salarySlip.month)} {salarySlip.year}
              </p> */}
                        </div>

                        <div className="grid grid-cols-2 gap-4 -mt-2 mb-4">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Employee Details</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Employee Number:</span>
                                        <span className="font-medium">{salarySlip.employee_id}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Full Name:</span>
                                        <span className="font-medium">{salarySlip.full_name || `${salarySlip.first_name} ${salarySlip.last_name}`}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Department:</span>
                                        <span className="font-medium">{salarySlip.department || '-'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Designation:</span>
                                        <span className="font-medium">{salarySlip.job_title || '-'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Location:</span>
                                        <span className="font-medium">{salarySlip.job_location || '-'}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Payment Details</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">PAN Number:</span>
                                        <span className="font-medium">{salarySlip.pan_number || '-'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Bank Account:</span>
                                        <span className="font-medium">{salarySlip.bank_account_number || '-'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">IFSC Code:</span>
                                        <span className="font-medium">{salarySlip.ifsc_code || '-'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Paid Days:</span>
                                        <span className="font-medium">{salarySlip.present_days}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Loss of Pay:</span>
                                        <span className="font-medium text-red-600">{salarySlip.absent_days}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-1">
                            <div className="border border-gray-200  rounded-lg p-2">
                                <h3 className="text-lg font-semibold text-green-600 mb-1">Earnings</h3>
                                <div className="space-y-2 ">
                                    {

                                        salarySlip.basic_salary && <div className="flex justify-between">
                                            <span className="text-gray-700">Basic Salary</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.basic_salary)}</span>
                                        </div>

                                    }
                                    {
                                        salarySlip.hra > 0 && <>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">HRA</span>
                                                <span className="font-medium">{formatCurrency(salarySlip.hra)}</span>
                                            </div>
                                        </>
                                    }

                                    {salarySlip.special_allowance > 0 &&
                                        <div className="flex justify-between">
                                            <span className="text-gray-700">Special Allowance</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.special_allowance)}</span>
                                        </div>
                                    }
                                    {salarySlip.medical_allowance > 0 &&
                                        <div className="flex justify-between">
                                            <span className="text-gray-700">Medical Allowance</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.medical_allowance)}</span>
                                        </div>
                                    }
                                    {
                                        salarySlip.transport_allowance > 0 &&
                                        <div className="flex justify-between">
                                            <span className="text-gray-700">Transport Allowance</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.transport_allowance)}</span>
                                        </div>
                                    }
                                    <div className="flex justify-between pt-3 border-t-2 border-gray-300">
                                        <span className="font-semibold text-gray-900">Gross Salary</span>
                                        <span className="font-semibold text-green-600">{formatCurrency(salarySlip.gross_salary)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="border border-gray-200 rounded-lg p-2">
                                <h3 className="text-lg font-semibold text-red-600 mb-4">Deductions</h3>
                                <div className="space-y-2">
                                    {
                                        salarySlip.income_tax > 0 && <div className="flex justify-between">
                                            <span className="text-gray-700">TDS (Income Tax)</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.income_tax)}</span>
                                        </div>
                                    }

                                    {salarySlip.pf_deduction > 0 &&
                                        <div className="flex justify-between">
                                            <span className="text-gray-700">Provident Fund (PF)</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.pf_deduction)}</span>
                                        </div>
                                    }
                                    {
                                        salarySlip.professional_tax > 0 &&
                                        <div className="flex justify-between">
                                            <span className="text-gray-700">Professional Tax</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.professional_tax)}</span>
                                        </div>
                                    }
                                    {salarySlip.other_deductions > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-700">Other Deductions</span>
                                            <span className="font-medium">{formatCurrency(salarySlip.other_deductions)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between pt-3 border-t-2 border-gray-300">
                                        <span className="font-semibold text-gray-900">Total Deductions</span>
                                        <span className="font-semibold text-red-600">{formatCurrency(salarySlip.total_deductions)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-2 mb-2">
                            <div className="flex justify-between items-center">
                                <span className="text-xl font-bold text-gray-900">Net Salary</span>
                                <span className="text-3xl font-bold text-blue-600">{formatCurrency(salarySlip.net_salary)}</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-2">
                                Amount transferred to bank account {salarySlip.bank_account_number}
                            </p>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}
