import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import type { Employee, Attendance, Payroll } from '../types';

export const parseEmployeeExcel = (file: File): Promise<Employee[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<any>(firstSheet);

        const employees: Employee[] = rows.map((row: any) => ({
          company_id:"TECH001", //row['Company Code'] || `ORG-0001` ,
          employee_id: row['Employee Number'] || `EMP-${Date.now().toString().slice(-5)}`,
          first_name: row['First Name'] || '',
          middle_name: row['Middle Name'] || '',
          last_name: row['Last Name'] || '',
          display_name: row['Display Name'] || '',
          full_name: row['Full Name'] || `${row['First Name']} ${row['Last Name']}`,
          email: row['Work Email'] || '',
          work_email: row['Work Email'] || '',
          date_of_birth: row['Date Of Birth'] ? formatDate(row['Date Of Birth']) : undefined,
          gender: row['Gender'] || '',
          marital_status: row['Marital Status'] || '',
          marriage_date: row['Marriage Date'] ? formatDate(row['Marriage Date']) : undefined,
          blood_group: row['Blood Group'] || '',
          physically_handicapped: row['Physically Handicapped'] === 'Yes',
          nationality: row['Nationality'] || 'Indian',
          mobile_phone: row['Mobile Phone'] || '',
          work_phone: row['Work Phone'] || '',
          home_phone: row['Home Phone'] || '',
          personal_email: row['Personal Email'] || '',
          current_address_line1: row['Current Address Line 1'] || '',
          current_address_line2: row['Current Address Line 2'] || '',
          current_address_city: row['Current Address City'] || '',
          current_address_state: row['Current Address State'] || '',
          current_address_zip: row['Current Address Zip'] || '',
          current_address_country: row['Current Address Country'] || '',
          permanent_address_line1: row['Permanent Address Line 1'] || '',
          permanent_address_line2: row['Permanent Address Line 2'] || '',
          permanent_address_city: row['Permanent Address City'] || '',
          permanent_address_state: row['Permanent Address State'] || '',
          permanent_address_zip: row['Permanent Address Zip'] || '',
          permanent_address_country: row['Permanent Address Country'] || '',
          father_name: row['Father Name'] || '',
          mother_name: row['Mother Name'] || '',
          spouse_name: row['Spouse Name'] || '',
          children_names: row['Children Names'] || '',
          job_location: row['Job Location'] || '',
          job_location_state: row['Job Location State'] || '',
          company_name: row['Company Name'] || '',
          business_unit: row['Business Unit'] || '',
          department: row['Department'] || '',
          sub_department: row['Sub Department'] || '',
          job_title: row['Job Title'] || '',
          secondary_job_title: row['Secondary Job Title'] || '',
          reporting_to: row['Reporting To'] || '',
          reporting_manager_employee_id: row['Reporting Manager Employee Number'] || '',
          date_of_joining: row['Date Joined'] ? formatDate(row['Date Joined']) : new Date().toISOString().split('T')[0],
          worker_type: row['Worker Type'] || '',
          notice_period: row['Notice Period'] || undefined,
          pan_number: row['PAN Number'] || '',
          aadhaar_number: row['Aadhaar Number'] || '',
          pf_number: row['PF Number'] || '',
          uan_number: row['UAN Number'] || '',
          status: row['Employment Status'] || 'active',
          exit_date: row['Exit Date'] ? formatDate(row['Exit Date']) : undefined,
          comments: row['Comments'] || '',
          cost_center: row['Cost Center'] || '',
          bank_name: row['Bank Name'] || '',
          bank_account_number: row['Bank Account Number'] || '',
          ifsc_code: row['IFSC No'] || '',
          bank_branch_name: row['Bank Branch Name'] || '',
          ctc: row['CTC'] ? parseFloat(row['CTC']) : undefined
        }));

        resolve(employees);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsArrayBuffer(file);
  });
};

export const parseAttendanceExcel = (file: File): Promise<Attendance[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<any>(firstSheet);

        const attendance: Attendance[] = rows.map((row: any) => ({
          company_id: 1,
          employee_id: row['Employee ID'] || 0,
          date: row['Date'] ? formatDate(row['Date']) : new Date().toISOString().split('T')[0],
          paid_days: parseFloat(row['Paid Days'] || row['Number of Paid Days'] || 0),
          loss_of_pay_days: parseFloat(row['Loss of Pay'] || row['Loss of Pay (Number of Days)'] || 0),
          status: 'present',
          notes: row['Notes'] || '',
        }));

        resolve(attendance);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsArrayBuffer(file);
  });
};

export const exportSalaryRegisterToExcel = (payrollData: any[]) => {
  const exportData = payrollData.map(record => ({
    'Employee Number': record.employee_id,
    'Full Name': record.full_name,
    'Location': record.job_location || '',
    'Gross Salary': record.gross_salary,
    'TDS Deduction (1%)': record.tds_deduction,
    'Professional Tax': record.professional_tax || 0,
    'Net Salary': record.net_salary,
    'Bank Account': record.bank_account_number,
    'IFSC Code': record.ifsc_code,
    'PAN Number': record.pan_number,
    'Paid Days': record.paid_days,
    'Loss of Pay': record.loss_of_pay_days,
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Salary Register');

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, `Salary_Register_${new Date().toISOString().split('T')[0]}.xlsx`);
};

export const downloadEmployeeTemplate = (data:any) => {
  console.log("data: ",data)
  // const template = [
  //   {
  //     'Employee Number': 'EMP001',
  //     'First Name': 'John',
  //     'Middle Name': '',
  //     'Last Name': 'Doe',
  //     'Display Name': 'John Doe',
  //     'Full Name': 'John Doe',
  //     'Work Email': 'john.doe@company.com',
  //     'Date Of Birth': '1990-01-15',
  //     'Gender': 'Male',
  //     'Marital Status': 'Single',
  //     'Marriage Date': '',
  //     'Blood Group': 'O+',
  //     'Physically Handicapped': 'No',
  //     'Nationality': 'Indian',
  //     'Mobile Phone': '+91-9876543210',
  //     'Work Phone': '',
  //     'Home Phone': '',
  //     'Personal Email': 'john@gmail.com',
  //     'Current Address Line 1': '123 Street',
  //     'Current Address Line 2': 'Area',
  //     'Current Address City': 'Kudal',
  //     'Current Address State': 'Maharashtra',
  //     'Current Address Zip': '416520',
  //     'Current Address Country': 'India',
  //     'Permanent Address Line 1': '123 Street',
  //     'Permanent Address Line 2': 'Area',
  //     'Permanent Address City': 'Kudal',
  //     'Permanent Address State': 'Maharashtra',
  //     'Permanent Address Zip': '416520',
  //     'Permanent Address Country': 'India',
  //     'Father Name': 'Father Name',
  //     'Mother Name': 'Mother Name',
  //     'Spouse Name': '',
  //     'Children Names': '',
  //     'Job Location': 'Kudal',
  //     'Job Location State': 'Maharashtra',
  //     'Company Name': 'TechCorp Solutions',
  //     'Business Unit': 'IT',
  //     'Department': 'Engineering',
  //     'Sub Department': 'Development',
  //     'Job Title': 'Software Developer',
  //     'Secondary Job Title': '',
  //     'Reporting To': 'Manager Name',
  //     'Reporting Manager Employee Number': 'EMP000',
  //     'Date Joined': '2024-01-01',
  //     'Worker Type': 'Full Time',
  //     'Notice Period': '30',
  //     'PAN Number': 'ABCDE1234F',
  //     'Aadhaar Number': '123456789012',
  //     'PF Number': 'PF12345',
  //     'UAN Number': 'UAN12345',
  //     'Employment Status': 'active',
  //     'Exit Date': '',
  //     'Comments': '',
  //     'Cost Center': 'CC001',
  //     'Bank Name': 'HDFC Bank',
  //     'Bank Account Number': '1234567890',
  //     'IFSC No': 'HDFC0001234',
  //     'Bank Branch Name': 'Kudal Branch',
  //     'CTC': '500000',
  //   },
  // ];

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Employee Template');

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, 'Employee_Import_Template.xlsx');
};

export const downloadAttendanceTemplate = () => {
  const template = [
    {
      'Employee ID': '1',
      'Date': new Date().toISOString().split('T')[0],
      'Paid Days': '22',
      'Loss of Pay (Number of Days)': '0',
      'Notes': '',
    },
  ];

  const worksheet = XLSX.utils.json_to_sheet(template);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance Template');

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, 'Attendance_Import_Template.xlsx');
};

const formatDate = (dateValue: any): string => {
  if (!dateValue) return '';

  if (typeof dateValue === 'number') {
    const date = XLSX.SSF.parse_date_code(dateValue);
    return `${date.y}-${String(date.m).padStart(2, '0')}-${String(date.d).padStart(2, '0')}`;
  }

  if (typeof dateValue === 'string') {
    const date = new Date(dateValue);
    if (!isNaN(date.getTime())) {
      return date.toISOString().split('T')[0];
    }
  }

  return '';
};
