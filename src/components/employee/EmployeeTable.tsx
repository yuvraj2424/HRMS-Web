import { memo, useCallback } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import type { Employee } from '../../types';

interface EmployeeTableProps {
  employees: Employee[];
  loading: boolean;
  onEdit: (employee: Employee) => void;
  onDelete: (id: number) => void;
}

const EmployeeTableRow = memo(
  ({ employee, onEdit, onDelete }: { employee: Employee; onEdit: (employee: Employee) => void; onDelete: (id: number) => void }) => {
    const handleEdit = useCallback(() => {
      onEdit(employee);
    }, [employee, onEdit]);

    const handleDelete = useCallback(() => {
      onDelete(employee.id!);
    }, [employee, onDelete]);

    return (
      <TableRow>
        <TableCell className="font-semibold text-gray-900">{employee.employee_id}</TableCell>
        <TableCell className="text-gray-900">
          {employee.full_name || `${employee.first_name} ${employee.last_name}`}
        </TableCell>
        <TableCell className="text-gray-600">{employee.email || employee.work_email}</TableCell>
        <TableCell className="text-gray-600">{employee.department || '-'}</TableCell>
        <TableCell className="text-gray-600">{employee.job_location || '-'}</TableCell>
        <TableCell className="font-medium text-gray-900">
          {employee.ctc ? `₹${employee.ctc.toLocaleString('en-IN')}` : '-'}
        </TableCell>
        <TableCell>
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-full ${
              employee.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
            }`}
          >
            {employee.status}
          </span>
        </TableCell>
        <TableCell>
          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
              title="Edit employee"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete employee"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </TableCell>
      </TableRow>
    );
  }
);

EmployeeTableRow.displayName = 'EmployeeTableRow';

const EmployeeTable = memo(({ employees, loading, onEdit, onDelete }: EmployeeTableProps) => {
  if (loading) {
    return (
      <div className="py-12 text-center">
        <LoadingSpinner message="Loading employees..." />
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">
        <p className="font-medium">No employees found</p>
        <p className="text-sm mt-1">Add employees manually or import from Excel</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <tr>
          <TableHead>Employee No.</TableHead>
          <TableHead>Full Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>CTC</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {employees.map((employee) => (
          <EmployeeTableRow key={employee.id} employee={employee} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </TableBody>
    </Table>
  );
});

EmployeeTable.displayName = 'EmployeeTable';

export default EmployeeTable;
