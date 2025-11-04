import React, { useEffect, useState, useMemo, useCallback, useLayoutEffect } from 'react';
import { Save, X } from 'lucide-react';
import CreatableSelect from 'react-select/creatable';
import EmployeeSelector from './select-modal';

interface Employee {
    id: number;
    name: string;
}

interface FormProps {
    settings: any | null;
    onSubmit: (data: Partial<any>) => void;
    onCancel: () => void;
    loading: boolean;
    template?: string;
    employees?: Employee[];
}

const NARRATION_OPTIONS = [
    { label: "Basic Salary", value: "basic_salary", template: "payment" },
    { label: "HRA", value: "hra", template: "payment" },
    { label: "Special Allowance", value: "special_allowance", template: "payment" },
    { label: "Medical Allowance", value: "medical_allowance", template: "payment" },
    { label: "Transport Allowance", value: "transport_allowance", template: "payment" },
    { label: "Other Allowances", value: "other_allowances", template: "payment" },
    { label: "Gross Salary", value: "gross_salary", template: "payment" },
    { label: "PF Deduction", value: "pf_deduction", template: "deduction" },
    { label: "Professional Tax", value: "professional_tax", template: "deduction" },
    { label: "Income Tax", value: "income_tax", template: "deduction" },
    { label: "Other Deductions", value: "other_deductions", template: "deduction" },
];

function TemplateForm({
    settings,
    onSubmit,
    onCancel,
    loading,
    template,
    employees = [],
}: FormProps) {
    const defaultData = useMemo(() => ({
        template: '',
        narration: '',
        value: '',
        value_type: 'amount',
        apply_all: true,
        employee_ids: [] as number[],
    }), []);

    const [formData, setFormData] = useState(defaultData);

    const [options,setOptions] = useState({
        "all":true,
        "notall":false,
        "specific":false
    })

    // 🧠 Memoize narration options based on template
    const narrationOptions = useMemo(
        () => NARRATION_OPTIONS.filter((n) => n.template === template),
        [template]
    );

    // 🧠 Load settings once
    useEffect(() => {
        if (settings) {
            const normalized = {
                template: settings.template ?? '',
                narration: settings.narration ?? '',
                value: settings.value ?? '',
                value_type: settings.value_type ?? 'amount',
                apply_all: true,
                employee_ids: Array.isArray(settings.employee_ids)
                    ? settings.employee_ids.map((v: any) => Number(v))
                    : settings.employee_id
                        ? [Number(settings.employee_id)]
                        : [],
            };
            setFormData(normalized);
        } else {
            setFormData(defaultData);
        }
    }, [settings, defaultData]);

    // 🧩 Use useCallback for stable function references
    const handleChange = useCallback(
        (field: keyof typeof formData, value: any) => {
            setFormData((prev) => ({
                ...prev,
                [field]: value,
            }));
        },
        []
    );

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();

            const payload = {
                ...formData,
                value: formData.value === '' ? '' : Number(formData.value),
                employee_ids: Array.isArray(formData.employee_ids)
                    ? formData.employee_ids.map((v: any) => Number(v))
                    : [],
            };

            onSubmit(payload);
        },
        [formData, onSubmit]
    );

    // 🧠 Memoize selected employees for performance
    const selectedEmployees = useMemo(
        () => employees.filter((emp) => formData.employee_ids.includes(emp.id)),
        [employees, formData.employee_ids]
    );

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-4 rounded-t-2xl flex items-center justify-between z-10">
                    <h3 className="text-2xl font-bold text-white">
                        {settings?.id ? 'Edit Template' : 'Add New Template'}
                    </h3>
                    <button
                        onClick={onCancel}
                        className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Template */}
                            <MemoizedInput
                                label="Template"
                                placeholder="IT Team"
                                value={formData.template}
                                onChange={(val) => handleChange('template', val)}
                            />

                            {/* Narration */}
                            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Narration
                                </label>
                                <CreatableSelect
                                    isClearable
                                    placeholder="Select or type narration"
                                    value={
                                        formData.narration
                                            ? {
                                                label: narrationOptions.filter((obj) => obj.value === formData.narration).length > 0 ?
                                                    narrationOptions.find(
                                                        (obj) => obj.value === formData.narration
                                                    )?.label : formData.narration,
                                                value: formData.narration,
                                            }
                                            : null
                                    }
                                    onChange={(option: any) =>
                                        handleChange('narration', option ? option.value : '')
                                    }
                                    options={narrationOptions.map((n) => ({
                                        label: n.label,
                                        value: n.value,
                                    }))}
                                    classNamePrefix="react-select"
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            borderRadius: '0.5rem',
                                            borderColor: '#d1d5db',
                                            padding: '4px',
                                            boxShadow: 'none',
                                            fontSize: '1.125rem',
                                        }),
                                        menu: (base) => ({
                                            ...base,
                                            zIndex: 9999,
                                        }),
                                    }}
                                />
                            </div>

                            {/* Value Input */}
                            <MemoizedValueInput
                                value={formData.value}
                                valueType={formData.value_type}
                                onChangeValue={(val) => handleChange('value', val)}
                                onChangeType={(val) => handleChange('value_type', val)}
                            />
                        </div>

                        {/*                       
                        <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-3 mb-4">
                                <input
                                    type="checkbox"
                                    checked={formData.apply_all}
                                    onChange={(e) => handleChange('apply_all', e.target.checked)}
                                    className="w-5 h-5 text-teal-600"
                                />
                                <span className="text-gray-900 font-medium text-lg">
                                    Apply to all employees
                                </span>
                            </div>

                            {!formData.apply_all && (
                                <MemoizedEmployeeSelector
                                    employees={employees}
                                    selectedIds={formData.employee_ids}
                                    onSave={(selectedIds) => handleChange('employee_ids', selectedIds)}
                                />
                            )}
                        </div> */}
                        {/* Apply Options */}
                        <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                            <label className="block text-sm font-semibold text-gray-900 mb-3">
                                Apply Settings
                            </label>

                            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                                {/* Apply to All Employees */}
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="apply_option"
                                        value="all"
                                        checked={options.all}
                                        onChange={() =>{
                                             setOptions((prev)=>({...prev,"notall":false,"specific":false,"all":true}))
                                            setFormData((prev) => ({
                                                ...prev,
                                                apply_all: true,
                                                employee_ids: [],
                                            }))
                                        }}
                                        className="w-5 h-5 text-teal-600"
                                    />
                                    <span className="text-gray-900 text-lg">Apply to all employees</span>
                                </label>

                                {/* Apply to Specific Employees */}
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="apply_option"
                                        value="specific"
                                        checked={options.specific}
                                        onChange={() =>{
                                            setOptions((prev)=>({...prev,"notall":false,"specific":true,"all":false}))
                                            setFormData((prev) => ({
                                                ...prev,
                                                apply_all: false,
                                                employee_ids: [], // reset initially
                                            }))
                                        }}
                                        className="w-5 h-5 text-teal-600"
                                    />
                                    <span className="text-gray-900 text-lg">Apply to specific employees</span>
                                </label>

                                {/* Don’t Apply */}
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="apply_option"
                                        value="none"
                                        checked={options.notall}
                                        onChange={() =>{
                                            setOptions((prev)=>({...prev,"notall":true,"specific":false,"all":false}))
                                            setFormData((prev) => ({
                                                ...prev,
                                                apply_all: false,
                                                employee_ids: [],
                                            }))
                                        } }
                                        className="w-5 h-5 text-teal-600"
                                    />
                                    <span className="text-gray-900 text-lg">Don’t apply</span>
                                </label>
                            </div>

                            {/* Dropdown appears only for "specific" option */}
                            {options.specific && (
                                <div className="mt-4">
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        Select Specific Employees
                                    </label>
                                    <MemoizedEmployeeSelector
                                        employees={employees}
                                        selectedIds={formData.employee_ids}
                                        onSave={(selectedIds) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                employee_ids: selectedIds,
                                            }))
                                        }
                                    />
                                </div>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all shadow-lg shadow-teal-500/30 disabled:opacity-50"
                            >
                                <Save className="w-5 h-5" />
                                {loading ? 'Saving...' : 'Save Template'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TemplateForm;

/* --------------------------------------------
 * Memoized Subcomponents for Optimization
 * -------------------------------------------- */

const MemoizedInput = React.memo(function InputField({
    label,
    placeholder,
    value,
    onChange,
}: {
    label: string;
    placeholder: string;
    value: string;
    onChange: (val: string) => void;
}) {
    return (
        <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
                {label}
            </label>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-lg"
            />
        </div>
    );
});

const MemoizedValueInput = React.memo(function ValueInput({
    value,
    valueType,
    onChangeValue,
    onChangeType,
}: {
    value: string;
    valueType: string;
    onChangeValue: (val: string) => void;
    onChangeType: (val: string) => void;
}) {
    return (
        <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 md:col-span-2">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Value</label>
            <div className="flex gap-4">
                <input
                    type="number"
                    placeholder={valueType === 'percentage' ? 'Enter %' : 'Enter amount'}
                    value={value}
                    onChange={(e) => onChangeValue(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-lg"
                />
                <select
                    value={valueType}
                    onChange={(e) => onChangeType(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-lg bg-white"
                >
                    <option value="amount">₹ Amount</option>
                    <option value="percentage">% Percentage</option>
                </select>
            </div>
        </div>
    );
});

const MemoizedEmployeeSelector = React.memo(EmployeeSelector);
