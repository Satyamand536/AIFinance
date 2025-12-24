
export enum TransactionCategory {
  Salary = 'Salary',
  Food = 'Food',
  Rent = 'Rent',
  Shopping = 'Shopping',
  Utilities = 'Utilities',
  Travel = 'Travel',
  Medical = 'Medical',
  EMILoan = 'EMI/Loan',
  CashWithdrawal = 'Cash Withdrawal',
  Transfer = 'Transfer',
  Investment = 'Investment',
  Subscription = 'Subscription',
  FeesCharges = 'Fees/Charges',
  Other = 'Other'
}

export interface Transaction {
  date: string;
  description: string;
  amount: number;
  category: TransactionCategory;
  notes: string;
}

export interface FileData {
  base64: string;
  mimeType: string;
  fileName: string;
}

export interface ExtractionResult {
  transactions: Transaction[];
  rawCsv: string;
}
