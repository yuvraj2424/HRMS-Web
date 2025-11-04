import { useState } from "react";
import ComplianceSettings from "../components/ComplianceSettings";
import DeductionTemplate from "../components/template/DeductionTemplate";
import PaymentTemplate from "../components/template/PaymentTemplate";

function Settings() {

    const [activeSection, setActiveSection] = useState<string>('compliance');
    const sections = [
        { id: 'compliance', name: 'Compliance Settings' },
        { id: 'payment', name: 'Payment Template' },
        { id: 'deduction', name: 'Deduction Template' }
    ];
    return (
        <div className="bg-white rounded-2xl  w-full ">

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

            <div className="p-4 max-h-[calc(100vh-250px)] overflow-y-auto">
                {activeSection === 'compliance' &&(<ComplianceSettings/>) }
                {activeSection === 'payment' &&(<PaymentTemplate/>) }
                {activeSection === 'deduction' &&(<DeductionTemplate/>) }
            </div>
        </div>
    );
}

export default Settings;