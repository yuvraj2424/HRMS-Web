export interface Employee {
  id?: number;
  company_id: number|string;
  employee_id: string;
  first_name: string;
  middle_name?: string;
  last_name: string;
  full_name?: string;
  display_name?: string;
  email: string;
  work_email?: string;
  date_of_birth?: string;
  gender?: string;
  marital_status?: string;
  marriage_date?: string;
  blood_group?: string;
  physically_handicapped?: boolean;
  nationality?: string;
  mobile_phone?: string;
  work_phone?: string;
  home_phone?: string;
  personal_email?: string;
  current_address_line1?: string;
  current_address_line2?: string;
  current_address_city?: string;
  current_address_state?: string;
  current_address_zip?: string;
  current_address_country?: string;
  permanent_address_line1?: string;
  permanent_address_line2?: string;
  permanent_address_city?: string;
  permanent_address_state?: string;
  permanent_address_zip?: string;
  permanent_address_country?: string;
  father_name?: string;
  mother_name?: string;
  spouse_name?: string;
  children_names?: string;
  job_location?: string;
  job_location_state?: string;
  company_name?: string;
  business_unit?: string;
  department?: string;
  sub_department?: string;
  job_title?: string;
  secondary_job_title?: string;
  reporting_to?: string;
  reporting_manager_employee_id?: string;
  date_of_joining: string;
  worker_type?: string;
  notice_period?: number;
  pan_number?: string;
  aadhaar_number?: string;
  pf_number?: string;
  uan_number?: string;
  status?: string;
  exit_date?: string;
  comments?: string;
  cost_center?: string;
  bank_name?: string;
  bank_account_number?: string;
  ifsc_code?: string;
  bank_branch_name?: string;
  ctc?: number;
  department_id?: number;
  designation_id?: number;
  manager_id?: number;
  created_at?: string;
  updated_at?: string;
  payment_template?:string;
  deduction_template?:string
}

export interface Attendance {
  id?: number;
  company_id: number;
  employee_id: number;
  date: string;
  paid_days: number;
  loss_of_pay_days: number;
  status?: string;
  notes?: string;
}

export interface Payroll {
  id?: number;
  company_id: number;
  employee_id: number;
  month: number;
  year: number;
  gross_salary: number;
  tds_deduction: number;
  professional_tax?: number;
  pf_deduction?: number;
  other_deductions?: number;
  total_deductions: number;
  net_salary: number;
  working_days: number;
  present_days: number;
  paid_days: number;
  loss_of_pay_days: number;
  status?: string;
}

export interface SalarySlip {
  employee_id: string;
  full_name: string;
  location: string;
  month: number;
  year: number;
  gross_salary: number;
  tds_deduction: number;
  professional_tax: number;
  net_salary: number;
  bank_account_number: string;
  ifsc_code: string;
  pan_number: string;
  paid_days: number;
  loss_of_pay_days: number;
}
