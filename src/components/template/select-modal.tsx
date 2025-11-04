import React, { useState, useMemo, useCallback } from 'react';
import Modal from 'react-modal';
import { Search, X, Check, ChevronDown } from 'lucide-react';

interface Employee {
    id: number;
    full_name?: string;
}

interface EmployeeSelectorProps {
    employees: Employee[];
    selectedIds: number[];
    onSave: (selectedIds: number[]) => void;
}

const EmployeeRow = React.memo(function EmployeeRow({
    emp,
    selected,
    toggleSelect,
}: {
    emp: Employee;
    selected: boolean;
    toggleSelect: (id: number) => void;
}) {
    return (
        <div
            className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors border-b border-gray-100 ${
                selected
                    ? 'bg-teal-50 text-teal-700 font-medium'
                    : 'hover:bg-gray-50 text-gray-800'
            }`}
            onClick={() => toggleSelect(emp.id)}
        >
            <span>{emp?.full_name}</span>
            {selected && <Check className="text-teal-600 w-5 h-5" />}
        </div>
    );
});

export default function EmployeeSelector({
    employees,
    selectedIds,
    onSave,
}: EmployeeSelectorProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [selected, setSelected] = useState<number[]>(selectedIds);
    const [search, setSearch] = useState('');

    const filteredEmployees = useMemo(() => {
        if (!search.trim()) return employees;
        const lowerSearch = search.toLowerCase();
        return employees.filter((e) =>e.full_name && e.full_name.toLowerCase().includes(lowerSearch));
    }, [search, employees]);

    const toggleSelect = useCallback((id: number) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    }, []);

    const handleSave = () => {
        onSave(selected);
        setModalOpen(false);
    };

    const selectedNames = useMemo(() => {
        const full_name = employees
            .filter((e) => selected.includes(e.id))
            .map((e) => e.full_name);
        if (full_name.length === 0) return 'Select Employees';
        if (full_name.length <= 2) return full_name.join(', ');
        return `${full_name.slice(0, 2).join(', ')} +${full_name.length - 2} more`;
    }, [selected, employees]);

    return (
        <>
            {/* Dropdown-style Button */}
            <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-800 hover:border-teal-500 hover:shadow-sm transition"
            >
                <span className="truncate font-medium text-gray-700">
                    {selectedNames}
                </span>
                <ChevronDown className="w-5 h-5 text-gray-500" />
            </button>

            <Modal
                isOpen={modalOpen}
                onRequestClose={() => setModalOpen(false)}
                contentLabel="Select Employees"
                ariaHideApp={false}
                className="bg-white w-full max-w-5xl h-[90vh] rounded-xl shadow-lg flex flex-col overflow-hidden outline-none"
                overlayClassName="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b bg-white sticky top-0 z-10 shadow-sm">
                    <h2 className="text-xl font-semibold text-gray-800">Select Employees</h2>
                    <button
                        onClick={() => setModalOpen(false)}
                        className="p-2 hover:bg-gray-100 rounded-full"
                    >
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                {/* Search */}
                <div className="relative p-4 border-b bg-gray-50">
                    <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search employees..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-800"
                    />
                    {search && (
                        <button
                            className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            onClick={() => setSearch('')}
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Employee List */}
                <div className="flex-1 overflow-y-auto bg-white">
                    {filteredEmployees.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            No employees found.
                        </div>
                    ) : (
                        filteredEmployees.map((emp) => (
                            <EmployeeRow
                                key={emp.id}
                                emp={emp}
                                selected={selected.includes(emp.id)}
                                toggleSelect={toggleSelect}
                            />
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center p-4 border-t bg-gray-50">
                    <span className="text-sm text-gray-600">
                        {selected.length} selected
                    </span>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setModalOpen(false)}
                            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-4 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition"
                        >
                            Save Selection
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
}
