const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getApiPrefix = (role: 'admin' | 'user' = 'admin') => {
    return `${API_BASE_URL}/${role}`;
};

// ✅ Helper: add Authorization header automatically
const authorizedFetch = async (url: string, options: RequestInit = {}) => {
    const storedToken = localStorage.getItem('auth_token');

    const headers = {
        'Content-Type': 'application/json',
        ...(storedToken ? { Authorization: `Bearer ${storedToken}` } : {}),
        ...(options.headers || {}),
    };

    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
        const errorText = await response.text();
        console.error("API Error:", errorText);
        throw new Error(`Request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
};

export const api = {
    employees: {
        getAll: async (companyId: number | string, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/employees?company_id=${companyId}`);
        },
         getEmpDropdwon: async (role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/employees/emp/dropdown`);
        },

        getById: async (id: number, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/employees/${id}`);
        },

        create: async (data: any, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/employees`, {
                method: 'POST',
                body: JSON.stringify(data),
            });
        },

        bulkCreate: async (employees: any[], role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/employees/bulk`, {
                method: 'POST',
                body: JSON.stringify({ employees }),
            });
        },

        update: async (id: number, data: any, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/employees/${id}`, {
                method: 'PATCH',
                body: JSON.stringify(data),
            });
        },

        delete: async (id: number, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/employees/${id}`, {
                method: 'DELETE',
            });
        },
    },
    company: {
        getDepartments: async (role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/company/departments`);
        },
        getDesignations: async (role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/company/designations`);
        },
        createPaymentTemplate: async (data:any,role: 'admin' | 'user' = 'admin') => {
             return authorizedFetch(`${getApiPrefix(role)}/company/payment-template`, {
                method: 'POST',
                body: JSON.stringify(data),
            });
        },
        createDeducationTemplate: async (data:any,role: 'admin' | 'user' = 'admin') => {
           return authorizedFetch(`${getApiPrefix(role)}/company/deduction-template`, {
                method: 'POST',
                body: JSON.stringify(data),
            });
        },
        getTemplate: async (type:string="payment",role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/company/template/${type}`);
        },
        getPaymentTemplate: async (type:string,role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/company/payment-template/${type}`);
        },
        getDeductionTemplate: async (type:string,role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/company/deduction-template/${type}`);
        },
    },

    attendance: {
        getByPeriod: async (month: number, year: number, companyId: number | string, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/attendance?month=${month}&year=${year}&company_id=${companyId}`);
        },

        create: async (data: any, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/attendance`, {
                method: 'POST',
                body: JSON.stringify(data),
            });
        },

        bulkImport: async (attendance: any[], role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/attendance/bulk`, {
                method: 'POST',
                body: JSON.stringify({ attendance }),
            });
        },
    },

    payroll: {
        sendPayrollByMail: async (data:any) => {
             return authorizedFetch(`${getApiPrefix('admin')}/payroll/send-mail`, {
                method: 'POST',
                body: JSON.stringify({ ...data }),
            });
        },
        getByPeriod: async (month: number, year: number, companyId: number | string, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/payroll?month=${month}&year=${year}&company_id=${companyId}`);
        },

        getSalarySlip: async (employeeId: number, month: number, year: number, role: 'admin' | 'user' = 'admin') => {
            return authorizedFetch(`${getApiPrefix(role)}/payroll/salary-slip?employee_id=${employeeId}&month=${month}&year=${year}`);
        },

        processSalary: async (month: number, year: number, companyId: number | string) => {
            return authorizedFetch(`${getApiPrefix('admin')}/payroll/process`, {
                method: 'POST',
                body: JSON.stringify({ month, year, company_id: companyId }),
            });
        },

        getSettings: async (companyId: number | string) => {
            return authorizedFetch(`${getApiPrefix('admin')}/payroll/settings?company_id=${companyId}`);
        },

        updateSettings: async (settings: any, companyId: number | string) => {
            return authorizedFetch(`${getApiPrefix('admin')}/payroll/settings`, {
                method: 'PUT',
                body: JSON.stringify({ company_id: companyId, settings }),
            });
        },
    },
};
