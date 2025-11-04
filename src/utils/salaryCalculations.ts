export interface SalaryCalculationParams {
  grossSalary: number;
  monthDays?: number;
  paidDays: number;
  tdsRate?: number;
  pfRate?: number;
  professionalTax?: number;
  month?: number;
  year?: number;
}

export interface SalaryCalculationResult {
  grossSalaryForPaidDays: number;
  tdsDeduction: number;
  pfDeduction: number;
  professionalTax: number;
  totalDeductions: number;
  netSalary: number;
  actualMonthDays: number;
}

export const getActualMonthDays = (year: number, month: number): number => {
  return new Date(year, month, 0).getDate();
};

export const calculateSalary = (params: SalaryCalculationParams): SalaryCalculationResult => {
  const {
    grossSalary,
    paidDays,
    tdsRate = 1,
    pfRate = 12,
    professionalTax = 200,
    month,
    year,
  } = params;

  let monthDays = params.monthDays || 30;

  if (month && year) {
    monthDays = getActualMonthDays(year, month);
  }

  const grossSalaryForPaidDays = (grossSalary / monthDays) * paidDays;

  const tdsDeduction = (grossSalaryForPaidDays * tdsRate) / 100;

  const pfDeduction = (grossSalaryForPaidDays * pfRate) / 100;

  const ptDeduction = paidDays >= monthDays ? professionalTax : 0;

  const totalDeductions = tdsDeduction + pfDeduction + ptDeduction;

  const netSalary = grossSalaryForPaidDays - totalDeductions;

  return {
    grossSalaryForPaidDays: parseFloat(grossSalaryForPaidDays.toFixed(2)),
    tdsDeduction: parseFloat(tdsDeduction.toFixed(2)),
    pfDeduction: parseFloat(pfDeduction.toFixed(2)),
    professionalTax: parseFloat(ptDeduction.toFixed(2)),
    totalDeductions: parseFloat(totalDeductions.toFixed(2)),
    netSalary: parseFloat(netSalary.toFixed(2)),
    actualMonthDays: monthDays,
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
};
