import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { Settings, Save, RefreshCw } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function ComplianceSettings() {
    const { user }: any = useAuth()
    const [settings, setSettings] = useState({
        month_days: 30,
        tds_rate: 1,
        pf_rate: 12,
        professional_tax: 200,
    });
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        setLoading(true);
        try {
            const data = await api.payroll.getSettings(user?.company_id);
            console.log(data)
            setSettings({ ...settings, ...data });
        } catch (error) {
            console.error('Error fetching settings:', error);
        }
        setLoading(false);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const result = await api.payroll.updateSettings(settings, user?.company_id);
            alert(result.message || 'Settings saved successfully');
            fetchSettings();
        } catch (error: any) {
            alert('Error saving settings: ' + error.message);
        }
        setSaving(false);
    };

    const handleChange = (key: string, value: number) => {
        setSettings({ ...settings, [key]: value });
    };

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-3 rounded-xl shadow-lg">
                            <Settings className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Compliance Settings</h2>
                            <p className="text-sm text-gray-500 mt-0.5">Configure deductions and compliance parameters</p>
                        </div>
                    </div>
                    <button
                        onClick={fetchSettings}
                        className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Refresh
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-500">Loading settings...</p>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-teal-50 to-cyan-50">
                        <h3 className="text-lg font-semibold text-teal-900">Salary Calculation Parameters</h3>
                        <p className="text-sm text-gray-600 mt-1">
                            Configure the parameters used for salary calculations and Indian compliance
                        </p>
                    </div>

                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Default Month Days
                                </label>
                                <input
                                    type="number"
                                    min="28"
                                    max="31"
                                    value={settings.month_days}
                                    onChange={(e) => handleChange('month_days', parseInt(e.target.value))}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all font-medium text-lg"
                                />
                                <p className="text-xs text-gray-500 mt-2">
                                    Default days used when actual month days are not calculated (typically 30)
                                </p>
                            </div>

                            <div className="bg-red-50 p-5 rounded-lg border border-red-200">
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    TDS Rate (%)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="100"
                                    value={settings.tds_rate}
                                    onChange={(e) => handleChange('tds_rate', parseFloat(e.target.value))}
                                    className="w-full px-4 py-3 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all font-medium text-lg"
                                />
                                <p className="text-xs text-gray-600 mt-2">
                                    Tax Deducted at Source (TDS) percentage as per Income Tax Act
                                </p>
                                <p className="text-xs text-red-600 mt-1 font-medium">
                                    Current: {settings.tds_rate}% on gross salary
                                </p>
                            </div>

                            <div className="bg-blue-50 p-5 rounded-lg border border-blue-200">
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Provident Fund Rate (%)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="100"
                                    value={settings.pf_rate}
                                    onChange={(e) => handleChange('pf_rate', parseFloat(e.target.value))}
                                    className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium text-lg"
                                />
                                <p className="text-xs text-gray-600 mt-2">
                                    Employee Provident Fund (EPF) contribution rate
                                </p>
                                <p className="text-xs text-blue-600 mt-1 font-medium">
                                    Current: {settings.pf_rate}% on gross salary (Standard: 12%)
                                </p>
                            </div>

                            <div className="bg-orange-50 p-5 rounded-lg border border-orange-200">
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Professional Tax (₹)
                                </label>
                                <input
                                    type="number"
                                    step="1"
                                    min="0"
                                    value={settings.professional_tax}
                                    onChange={(e) => handleChange('professional_tax', parseFloat(e.target.value))}
                                    className="w-full px-4 py-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all font-medium text-lg"
                                />
                                <p className="text-xs text-gray-600 mt-2">
                                    State-specific Professional Tax (Maharashtra: ₹200/month)
                                </p>
                                <p className="text-xs text-orange-600 mt-1 font-medium">
                                    Applied only on full month attendance
                                </p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-5 rounded-lg border border-teal-200">
                            <h4 className="font-semibold text-gray-900 mb-3">Salary Calculation Formula</h4>
                            <div className="space-y-2 text-sm text-gray-700 font-mono bg-white p-4 rounded border border-gray-200">
                                <p><span className="text-teal-700 font-bold">Step 1:</span> Gross Salary for Paid Days = (Gross Salary / {settings.month_days}) × Paid Days</p>
                                <p><span className="text-red-700 font-bold">Step 2:</span> TDS Deduction = Gross Salary × {settings.tds_rate}%</p>
                                <p><span className="text-blue-700 font-bold">Step 3:</span> PF Deduction = Gross Salary × {settings.pf_rate}%</p>
                                <p><span className="text-orange-700 font-bold">Step 4:</span> Professional Tax = ₹{settings.professional_tax} (if full month)</p>
                                <p className="pt-2 border-t border-gray-300"><span className="text-green-700 font-bold">Net Salary</span> = Gross Salary - (TDS + PF + PT)</p>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all shadow-lg shadow-teal-500/30 disabled:opacity-50"
                            >
                                <Save className="w-5 h-5" />
                                {saving ? 'Saving...' : 'Save Settings'}
                            </button>
                            <button
                                onClick={fetchSettings}
                                className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                Reset to Default
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}
