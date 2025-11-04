import { useState } from 'react';
import { X } from 'lucide-react';
import type { Employee } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface EmployeeFormProps {
    employee: Partial<Employee> | null;
    onSubmit: (data: Partial<Employee>) => void;
    onCancel: () => void;
    loading: boolean;
    companyData?: any;
    templateData?: any
}

export default function EmployeeForm({ employee, onSubmit, onCancel, loading, companyData, templateData }: EmployeeFormProps) {
    const { user } = useAuth()
    const [formData, setFormData] = useState<Partial<Employee>>(
        employee || {
            company_id: user?.company_id,
            status: 'active',
            nationality: 'Indian',
            physically_handicapped: false,
        }
    );

    const [activeSection, setActiveSection] = useState<string>('basic');

    const handleChange = (field: keyof Employee, value: any) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const sections = [
        { id: 'basic', name: 'Basic Information' },
        { id: 'contact', name: 'Contact Details' },
        { id: 'address', name: 'Address' },
        { id: 'family', name: 'Family Details' },
        { id: 'employment', name: 'Employment' },
        { id: 'documents', name: 'Documents' },
        { id: 'bank', name: 'Bank Details' },
        { id: 'payment', name: 'Payment Process' },
    ];

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                <div className="sticky top-0 bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-4 rounded-t-2xl flex items-center justify-between z-10">
                    <h3 className="text-2xl font-bold text-white">
                        {employee?.id ? 'Edit Employee' : 'Add New Employee'}
                    </h3>
                    <button
                        onClick={onCancel}
                        className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex border-b border-gray-200 overflow-x-auto bg-gray-50">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            type="button"
                            onClick={() => setActiveSection(section.id)}
                            className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-all ${activeSection === section.id
                                ? 'text-teal-700 border-b-2 border-teal-600 bg-white'
                                : 'text-gray-600 hover:text-teal-600 hover:bg-white/50'
                                }`}
                        >
                            {section.name}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="p-6 max-h-[calc(100vh-250px)] overflow-y-auto">
                    {activeSection === 'basic' && (
                        <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Employee Number <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.employee_id || ''}
                                        onChange={(e) => handleChange('employee_id', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="EMP001"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        First Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.first_name || ''}
                                        onChange={(e) => handleChange('first_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="John"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Middle Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.middle_name || ''}
                                        onChange={(e) => handleChange('middle_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Middle name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Last Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.last_name || ''}
                                        onChange={(e) => handleChange('last_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Display Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.display_name || ''}
                                        onChange={(e) => handleChange('display_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.full_name || ''}
                                        onChange={(e) => handleChange('full_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="John Michael Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Date of Birth
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.date_of_birth || ''}
                                        onChange={(e) => handleChange('date_of_birth', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Gender
                                    </label>
                                    <select
                                        value={formData.gender || ''}
                                        onChange={(e) => handleChange('gender', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Blood Group
                                    </label>
                                    <select
                                        value={formData.blood_group || ''}
                                        onChange={(e) => handleChange('blood_group', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    >
                                        <option value="">Select Blood Group</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Marital Status
                                    </label>
                                    <select
                                        value={formData.marital_status || ''}
                                        onChange={(e) => handleChange('marital_status', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    >
                                        <option value="">Select Status</option>
                                        <option value="Single">Single</option>
                                        <option value="Married">Married</option>
                                        <option value="Divorced">Divorced</option>
                                        <option value="Widowed">Widowed</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Marriage Date
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.marriage_date || ''}
                                        onChange={(e) => handleChange('marriage_date', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Nationality
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.nationality || 'Indian'}
                                        onChange={(e) => handleChange('nationality', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Indian"
                                    />
                                </div>

                                <div className="flex items-center gap-2 md:col-span-3">
                                    <input
                                        type="checkbox"
                                        id="physically_handicapped"
                                        checked={formData.physically_handicapped || false}
                                        onChange={(e) => handleChange('physically_handicapped', e.target.checked)}
                                        className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                                    />
                                    <label htmlFor="physically_handicapped" className="text-sm font-medium text-gray-700">
                                        Physically Handicapped
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 'contact' && (
                        <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Work Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.work_email || formData.email || ''}
                                        onChange={(e) => {
                                            handleChange('work_email', e.target.value);
                                            handleChange('email', e.target.value);
                                        }}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="john.doe@company.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Personal Email
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.personal_email || ''}
                                        onChange={(e) => handleChange('personal_email', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="john@gmail.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mobile Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.mobile_phone || ''}
                                        onChange={(e) => handleChange('mobile_phone', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="+91-9876543210"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Work Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.work_phone || ''}
                                        onChange={(e) => handleChange('work_phone', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Work phone number"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Home Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.home_phone || ''}
                                        onChange={(e) => handleChange('home_phone', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Home phone number"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 'address' && (
                        <div className="space-y-6">
                            <div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">Current Address</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1</label>
                                        <input
                                            type="text"
                                            value={formData.current_address_line1 || ''}
                                            onChange={(e) => handleChange('current_address_line1', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Street address"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 2</label>
                                        <input
                                            type="text"
                                            value={formData.current_address_line2 || ''}
                                            onChange={(e) => handleChange('current_address_line2', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Area, Landmark"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                        <input
                                            type="text"
                                            value={formData.current_address_city || ''}
                                            onChange={(e) => handleChange('current_address_city', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="City"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                        <input
                                            type="text"
                                            value={formData.current_address_state || ''}
                                            onChange={(e) => handleChange('current_address_state', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="State"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                                        <input
                                            type="text"
                                            value={formData.current_address_zip || ''}
                                            onChange={(e) => handleChange('current_address_zip', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Zip code"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                                        <input
                                            type="text"
                                            value={formData.current_address_country || ''}
                                            onChange={(e) => handleChange('current_address_country', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Country"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">Permanent Address</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1</label>
                                        <input
                                            type="text"
                                            value={formData.permanent_address_line1 || ''}
                                            onChange={(e) => handleChange('permanent_address_line1', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Street address"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 2</label>
                                        <input
                                            type="text"
                                            value={formData.permanent_address_line2 || ''}
                                            onChange={(e) => handleChange('permanent_address_line2', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Area, Landmark"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                        <input
                                            type="text"
                                            value={formData.permanent_address_city || ''}
                                            onChange={(e) => handleChange('permanent_address_city', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="City"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                        <input
                                            type="text"
                                            value={formData.permanent_address_state || ''}
                                            onChange={(e) => handleChange('permanent_address_state', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="State"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                                        <input
                                            type="text"
                                            value={formData.permanent_address_zip || ''}
                                            onChange={(e) => handleChange('permanent_address_zip', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Zip code"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                                        <input
                                            type="text"
                                            value={formData.permanent_address_country || ''}
                                            onChange={(e) => handleChange('permanent_address_country', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="Country"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 'family' && (
                        <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">Family Details</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Father Name</label>
                                    <input
                                        type="text"
                                        value={formData.father_name || ''}
                                        onChange={(e) => handleChange('father_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Father's name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mother Name</label>
                                    <input
                                        type="text"
                                        value={formData.mother_name || ''}
                                        onChange={(e) => handleChange('mother_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Mother's name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Spouse Name</label>
                                    <input
                                        type="text"
                                        value={formData.spouse_name || ''}
                                        onChange={(e) => handleChange('spouse_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Spouse's name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Children Names</label>
                                    <input
                                        type="text"
                                        value={formData.children_names || ''}
                                        onChange={(e) => handleChange('children_names', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Children's names (comma separated)"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 'employment' && (
                        <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">Employment Details</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Date Joined <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        value={
                                            formData.date_of_joining
                                                ? new Date(formData.date_of_joining).toISOString().split('T')[0]
                                                : ''
                                        }
                                        onChange={(e) => handleChange('date_of_joining', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    />
                                </div>
                                {/* <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={formData.company_name || ''}
                    onChange={(e) => handleChange('company_name', e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="TechCorp Solutions"
                  />
                </div> */}
                                {/* <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Unit</label>
                                    <input
                                        type="text"
                                        value={formData.business_unit || ''}
                                        onChange={(e) => handleChange('business_unit', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Business unit"
                                    />
                                </div> */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>

                                    <select
                                        value={formData.department_id || ''}
                                        onChange={(e) => handleChange('department_id', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    >
                                        <option value={-1}>{"--Select Department--"}</option>
                                        {
                                            companyData.departments.length > 0 && companyData.departments.map((item: any) => (
                                                <option value={item.department_id}>{item.department_name}</option>
                                            ))
                                        }
                                    </select>

                                    {/* <input
                                        type="text"
                                        value={formData.department || ''}
                                        onChange={(e) => handleChange('department', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Engineering"
                                    /> */}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Sub Department</label>
                                    <input
                                        type="text"
                                        value={formData.sub_department || ''}
                                        onChange={(e) => handleChange('sub_department', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Software Development"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                                    <select
                                        value={formData.designation_id || ''}

                                        onChange={(e) => handleChange('designation_id', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    >
                                        <option value={-1}>{"--Select Designation--"}</option>
                                        {
                                            companyData.designations.length > 0 && companyData.designations.map((item: any) => (
                                                <option value={item.designation_id}>{item.designation_name}</option>
                                            ))
                                        }
                                    </select>

                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                                    {/* <select
                                        value={formData.job_title || ''}
                                        
                                        onChange={(e) => handleChange('job_title', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    >
                                        <option value={-1}>{"--Select Designation--"}</option>
                                        {
                                            companyData.designations.length > 0 && companyData.designations.map((item: any) => (
                                                <option value={item.designation_id}>{item.designation_name}</option>
                                            ))
                                        }
                                    </select> */}
                                    <input
                                        type="text"
                                        value={formData.job_title || ''}
                                        onChange={(e) => handleChange('job_title', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Software Engineer"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Job Title</label>
                                    <input
                                        type="text"
                                        value={formData.secondary_job_title || ''}
                                        onChange={(e) => handleChange('secondary_job_title', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Secondary title"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Location</label>
                                    <input
                                        type="text"
                                        value={formData.job_location || ''}
                                        onChange={(e) => handleChange('job_location', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Kudal"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Location State</label>
                                    <input
                                        type="text"
                                        value={formData.job_location_state || ''}
                                        onChange={(e) => handleChange('job_location_state', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Maharashtra"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Reporting To</label>
                                    <input
                                        type="text"
                                        value={formData.reporting_to || ''}
                                        onChange={(e) => handleChange('reporting_to', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Manager name"
                                    />
                                </div>
                                {/* <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Reporting Manager Employee Number</label>
                                    <input
                                        type="text"
                                        value={formData.reporting_manager_employee_id || ''}
                                        onChange={(e) => handleChange('reporting_manager_employee_id', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Manager emp number"
                                    />
                                </div> */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Worker Type</label>
                                    <input
                                        type="text"
                                        value={formData.worker_type || ''}
                                        onChange={(e) => handleChange('worker_type', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Full Time"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Notice Period (days)</label>
                                    <input
                                        type="number"
                                        value={formData.notice_period || ''}
                                        onChange={(e) => handleChange('notice_period', parseInt(e.target.value))}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="30"
                                    />
                                </div>
                                {/* <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Cost Center</label>
                                    <input
                                        type="text"
                                        value={formData.cost_center || ''}
                                        onChange={(e) => handleChange('cost_center', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="CC001"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">CTC (Gross Salary)</label>
                                    <input
                                        type="number"
                                        step="0.01"

                                        value={formData.ctc || ''}
                                        onChange={(e) => handleChange('ctc', parseFloat(e.target.value))}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="500000"
                                    />
                                </div> */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Employment Status</label>
                                    <select
                                        value={formData.status || 'active'}
                                        onChange={(e) => handleChange('status', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="terminated">Terminated</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Exit Date</label>
                                    <input
                                        type="date"
                                        value={formData.exit_date || ''}
                                        onChange={(e) => handleChange('exit_date', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    />
                                </div>
                                <div className="md:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Comments</label>
                                    <textarea
                                        value={formData.comments || ''}
                                        onChange={(e) => handleChange('comments', e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Additional comments"
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 'documents' && (
                        <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">Documents</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
                                    <input
                                        type="text"
                                        value={formData.pan_number || ''}
                                        onChange={(e) => handleChange('pan_number', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="ABCDE1234F"
                                        maxLength={10}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Aadhaar Number</label>
                                    <input
                                        type="text"
                                        value={formData.aadhaar_number || ''}
                                        onChange={(e) => handleChange('aadhaar_number', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="123456789012"
                                        maxLength={12}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">PF Number</label>
                                    <input
                                        type="text"
                                        value={formData.pf_number || ''}
                                        onChange={(e) => handleChange('pf_number', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="PF Number"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">UAN Number</label>
                                    <input
                                        type="text"
                                        value={formData.uan_number || ''}
                                        onChange={(e) => handleChange('uan_number', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="UAN Number"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 'bank' && (
                        <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">Bank Details</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                                    <input
                                        type="text"
                                        value={formData.bank_name || ''}
                                        onChange={(e) => handleChange('bank_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="HDFC Bank"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Bank Account Number</label>
                                    <input
                                        type="text"
                                        value={formData.bank_account_number || ''}
                                        onChange={(e) => handleChange('bank_account_number', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="1234567890"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code</label>
                                    <input
                                        type="text"
                                        value={formData.ifsc_code || ''}
                                        onChange={(e) => handleChange('ifsc_code', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="HDFC0001234"
                                        maxLength={11}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Bank Branch Name</label>
                                    <input
                                        type="text"
                                        value={formData.bank_branch_name || ''}
                                        onChange={(e) => handleChange('bank_branch_name', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        placeholder="Kudal Branch"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {
                        activeSection == "payment" && (
                            <div className="space-y-4">
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">Payment Process</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Cost Center</label>
                                        <input
                                            type="text"
                                            value={formData.cost_center || ''}
                                            onChange={(e) => handleChange('cost_center', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="CC001"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">CTC (Gross Salary)</label>
                                        <input
                                            type="number"
                                            step="0.01"

                                            value={formData.ctc || ''}
                                            onChange={(e) => handleChange('ctc', parseFloat(e.target.value))}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                            placeholder="500000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Payment Template</label>
                                        <select
                                            value={formData.payment_template || ''}
                                            onChange={(e) => handleChange('payment_template', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        >
                                            <option value="">Select Payment Template </option>
                                            {
                                                templateData.payment && templateData.payment.map((item: any, index: number) => (
                                                    <option key={index} value={item?.id}>{item?.template}</option>
                                                ))
                                            }
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Deduction Template</label>
                                        <select
                                            value={formData.deduction_template || ''}
                                            onChange={(e) => handleChange('deduction_template', e.target.value)}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                        >
                                            <option value="">Select Deduction Template </option>
                                             {
                                                templateData?.deduction && templateData.deduction.map((item: any, index: number) => (
                                                    <option key={index} value={item?.id}>{item?.template}</option>
                                                ))
                                            }
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )
                    }

                    <div className="flex gap-3 justify-end pt-6 border-t border-gray-200 mt-6 sticky bottom-0 bg-white">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-500/30"
                        >
                            {loading ? 'Saving...' : employee?.id ? 'Update Employee' : 'Add Employee'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
