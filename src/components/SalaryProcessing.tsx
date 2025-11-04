import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { DollarSign, Download, FileText } from 'lucide-react';
import { calculateSalary, formatCurrency } from '../utils/salaryCalculations';
import { exportSalaryRegisterToExcel } from '../utils/excelUtils';

export default function SalaryProcessing() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [payrollData, setPayrollData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [settings, setSettings] = useState({
    month_days: 30,
    tds_rate: 1,
    pf_rate: 12,
    professional_tax: 200,
  });

  useEffect(() => {
    fetchSettings();
    fetchPayroll();
  }, [selectedMonth, selectedYear]);

  const fetchSettings = async () => {
    try {
      const data = await api.payroll.getSettings(1);
      setSettings({ ...settings, ...data });
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const fetchPayroll = async () => {
    setLoading(true);
    try {
      const payroll = await api.payroll.getByPeriod(selectedMonth, selectedYear, 1);
      setPayrollData(payroll);
    } catch (error: any) {
      console.error('Error fetching payroll:', error);
    }
    setLoading(false);
  };

  const processSalary = async () => {
    if (!confirm(`Process salary for ${getMonthName(selectedMonth)} ${selectedYear}?`)) return;

    setProcessing(true);
    try {
      const result = await api.payroll.processSalary(selectedMonth, selectedYear, 1);
      alert(result.message || 'Salary processed successfully');
      fetchPayroll();
    } catch (error: any) {
      alert('Error processing salary: ' + error.message);
    }
    setProcessing(false);
  };

  const handleExportSalaryRegister = () => {
    if (payrollData.length === 0) {
      alert('No payroll data to export');
      return;
    }
    exportSalaryRegisterToExcel(payrollData);
  };

  const getMonthName = (month: number) => {
    return new Date(2024, month - 1).toLocaleString('default', { month: 'long' });
  };

  // console.log("payrollData: ",payrollData)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <DollarSign className="w-8 h-8 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">Salary Processing</h2>
        </div>
        {/* <div className="flex gap-3">
          <button
            onClick={handleExportSalaryRegister}
            disabled={payrollData.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Export Salary Register
          </button>
          <button
            onClick={processSalary}
            disabled={processing || loading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <FileText className="w-4 h-4" />
            {processing ? 'Processing...' : 'Process Salary'}
          </button>
        </div> */}
      </div>

      <div className="flex gap-4 items-center bg-white p-4 rounded-lg shadow-md">
        <label className="font-medium text-gray-700">Period:</label>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {getMonthName(i + 1)}
            </option>
          ))}
        </select>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(parseInt(e.target.value))}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {Array.from({ length: 5 }, (_, i) => (
            <option key={i} value={new Date().getFullYear() - 2 + i}>
              {new Date().getFullYear() - 2 + i}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="text-sm text-gray-500 mb-1">TDS Rate</div>
          <div className="text-2xl font-bold text-blue-600">{settings.tds_rate}%</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="text-sm text-gray-500 mb-1">PF Rate</div>
          <div className="text-2xl font-bold text-blue-600">{settings.pf_rate}%</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="text-sm text-gray-500 mb-1">Professional Tax</div>
          <div className="text-2xl font-bold text-blue-600">{formatCurrency(settings.professional_tax)}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="text-sm text-gray-500 mb-1">Month Days</div>
          <div className="text-2xl font-bold text-blue-600">{settings.month_days}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employee No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Full Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gross Salary
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  TDS ({settings.tds_rate}%)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  PF ({settings.pf_rate}%)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  PT
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Net Salary
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Paid Days
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  LOP
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={10} className="px-6 py-4 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : payrollData.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-4 text-center text-gray-500">
                    No payroll data found. Click "Process Salary" to generate payroll.
                  </td>
                </tr>
              ) : (
                payrollData.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {record.employee_id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.full_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(record.gross_salary)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                   {formatCurrency(record.gross_salary * (settings?.tds_rate / 100))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                      {formatCurrency(record.pf_deduction)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                      {formatCurrency(record.professional_tax)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      {formatCurrency(record.net_salary)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.working_days}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                      {record.absent_days}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        record.status === 'processed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
