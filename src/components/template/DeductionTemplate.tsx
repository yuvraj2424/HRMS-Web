import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { Settings, RefreshCw, Plus, ChevronDown, ChevronUp, Edit } from 'lucide-react';
import TemplateForm from './TemplateForm';

interface TemplateProps {
    id: number;
    template: string;
    data?: any[];
}

export default function PaymentTemplate() {
    const [show, setShow] = useState(false);
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [settings, setSettings] = useState({
        template: '',
        narration: '',
        value: '',
        employee_id: 0
    });
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [templateData, setTemplateData] = useState<TemplateProps[]>([]);
    const [collapsibleLoading, setCollapsibleLoading] = useState<number | null>(null);
    const [employees,setEmployees] = useState([])

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        setLoading(true);
        try {
            const data = await api.company.getTemplate('payment');
            const emp = await api.employees.getEmpDropdwon();
           setEmployees(emp)
            setTemplateData(data);
        } catch (error) {
            console.error('Error fetching settings:', error);
        }
        setLoading(false);
    };

    const handleSave = async (formData: any) => {
        setSaving(true);
        try {
            const result = await api.company.createDeducationTemplate(formData);
            alert(result.message || 'Settings saved successfully');
            fetchSettings();
            setShow(false);
        } catch (error: any) {
            alert('Error saving settings: ' + error.message);
        }
        setSaving(false);
    };

    const onCancel = () => setShow(false);

    const toggleExpand = async (id: number, template: string) => {
        const temp = [...templateData];
        const index = temp.findIndex((obj) => obj.id === id);

        // if data not loaded, fetch it
        if (!temp[index]?.data) {
            setCollapsibleLoading(id); // 🔹 start loading this specific collapsible
            try {
                const data = await api.company.getPaymentTemplate(template);
                temp[index].data = data;
                setTemplateData(temp);
            } catch (error) {
                console.error('Error fetching collapsible data:', error);
            }
            setCollapsibleLoading(null); // 🔹 stop loading
        }

        // toggle expand
        setExpandedId(expandedId === id ? null : id);
    };

    const handleEdit = (row: any) => {
        setSettings(row);
        setShow(true);
    };

    const handleAdd = (item?: any) => {
        if (item) {
            setSettings({
                template: item?.template,
                narration: '',
                value: '',
                employee_id: 0
            });
        } else {
            setSettings({
                template: '',
                narration: '',
                value: '',
                employee_id: 0
            });
        }

        setShow(true);
    };

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-3 rounded-xl shadow-lg">
                            <Settings className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Manage Deduction</h2>
                            <p className="text-sm text-gray-500 mt-0.5">
                                Configure payment and compliance parameters
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-row gap-2">
                        <button
                            onClick={handleAdd}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all shadow-lg shadow-teal-500/30"
                        >
                            <Plus className="w-4 h-4" />
                            Add Template
                        </button>
                        <button
                            onClick={fetchSettings}
                            className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Loader for Main Template List */}
            {loading ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-500">Loading templates...</p>
                    </div>
                </div>
            ) : (
                <div className="space-y-3">
                    {templateData.map((template) => (
                        <div key={template.id} className="bg-white rounded-xl shadow-sm border">
                            {/* Collapsible Header */}
                            <button
                                onClick={() => toggleExpand(template.id, template.template)}
                                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                            >
                                {collapsibleLoading === template.id ? (
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>

                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <span className="font-medium text-gray-900">{template.template}</span>
                                    </div>
                                )
                                }

                                {expandedId === template.id ? (
                                    <ChevronUp className="w-5 h-5 text-gray-500" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-500" />
                                )}
                            </button>

                            {/* Collapsible Content */}
                            {expandedId === template.id && (
                                <div className="p-6 border-t bg-gray-50 animate-fadeIn">

                                    <>
                                        {template.data && template.data.length > 0 ? (
                                            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                                                <thead className="bg-teal-600 text-white">
                                                    <tr>
                                                        <th className="px-4 py-2 text-left">Template</th>
                                                        <th className="px-4 py-2 text-left">Narration</th>
                                                        <th className="px-4 py-2 text-left">Value</th>
                                                        <th className="px-4 py-2 text-left w-32">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="bg-white">
                                                    {template.data.map((item, index) => (
                                                        <tr className="border-t" key={index}>
                                                            <td className="px-4 py-2">{item?.template}</td>
                                                            <td className="px-4 py-2">{item?.narration || '—'}</td>
                                                            <td className="px-4 py-2">{item?.value || '—'}</td>
                                                            <td className="px-4 py-2 flex flex-row gap-5 w-32">
                                                                <button
                                                                    onClick={() => handleAdd(item)}
                                                                    className="flex items-center gap-1 px-3 py-1.5 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition"
                                                                >
                                                                    <Plus className="w-4 h-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleEdit(item)}
                                                                    className="flex items-center gap-1 px-3 py-1.5 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition"
                                                                >
                                                                    <Edit className="w-4 h-4" />
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        ) : (
                                            <div className="text-gray-500 text-center py-6">
                                                No records found for this template.
                                            </div>
                                        )}
                                    </>
                                </div>
                            )}
                        </div>
                    ))}

                    {templateData.length === 0 && (
                        <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-500">
                            No templates found. Click "Add Template" to create one.
                        </div>
                    )}
                </div>
            )}

            {/* Form Drawer */}
            {show && (
                <TemplateForm
                    settings={settings}
                    onSubmit={handleSave}
                    onCancel={onCancel}
                    loading={saving}
                    template={"deduction"}
                    employees={employees}
                />
            )}
        </div>
    );
}
