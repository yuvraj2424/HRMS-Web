import { memo, useCallback, ChangeEvent } from 'react';
import { Users, Download, Upload, Plus } from 'lucide-react';
import Button from '../ui/Button';
import { Card, CardHeader } from '../ui/Card';

interface EmployeeHeaderProps {
  onAddClick: () => void;
  onDownloadTemplate: () => void;
  onFileUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  loading: boolean;
}

const EmployeeHeader = memo(({ onAddClick, onDownloadTemplate, onFileUpload, loading }: EmployeeHeaderProps) => {
  const handleAddClick = useCallback(() => {
    onAddClick();
  }, [onAddClick]);

  const handleDownloadTemplate = useCallback(() => {
    
    onDownloadTemplate();
  }, [onDownloadTemplate]);

  return (
    <Card>
      <CardHeader>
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
            <Button variant="secondary" size="md" icon={Download} onClick={handleDownloadTemplate}>
              Template
            </Button>
            <label>
              <Button variant="success" size="md" icon={Upload} disabled={loading} as="span">
                Import Excel
              </Button>
              <input type="file" accept=".xlsx,.xls" onChange={onFileUpload} className="hidden" disabled={loading} />
            </label>
            <Button variant="primary" size="md" icon={Plus} onClick={handleAddClick}>
              Add Employee
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
});

EmployeeHeader.displayName = 'EmployeeHeader';

export default EmployeeHeader;
