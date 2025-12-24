
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Transaction, TransactionCategory, FileData } from "../types";

const SYSTEM_INSTRUCTION = `
You are an AI-powered financial OCR and data extraction system.
Analyze the uploaded document(s) (Bank Statements in Image or PDF format) and extract all transaction details.

INSTRUCTIONS:
1. Use OCR to read every page of the statement.
2. Identify and extract ONLY transaction-level data rows.
3. Ignore headers, footers, logos, summary tables, and legal fine print.
4. Normalize and standardize the extracted data into clean CSV.
5. If any field is missing, leave it empty.
6. Output MUST be in pure CSV format only. No markdown code blocks.

CSV FORMAT (STRICT):
date,description,amount,category,notes

FIELD DEFINITIONS:
- date: Transaction date in YYYY-MM-DD format.
- description: Transaction title or narration exactly as shown (cleaned).
- amount: Numeric value only (use negative for debit/withdrawal, positive for credit/deposit).
- category: One of the predefined categories (Salary, Food, Rent, Shopping, Utilities, Travel, Medical, EMI/Loan, Cash Withdrawal, Transfer, Investment, Subscription, Fees/Charges, Other).
- notes: Any extra info like ref numbers, payment modes (UPI/ATM), or merchant names.

RULES:
- Remove currency symbols (₹, $, Rs).
- Remove commas from numbers (1,200.00 -> 1200.00).
- Debit entries must be negative numbers. Credit entries must be positive.
- One row per transaction.
`;

export const extractTransactions = async (files: FileData[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const contentParts = files.map((file) => ({
    inlineData: {
      mimeType: file.mimeType,
      data: file.base64,
    },
  }));

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        ...contentParts,
        { text: "Please extract all transactions from these files following the strict CSV format provided in the instructions." }
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0, // Deterministic output for financial data
    },
  });

  return response.text || "";
};

export const parseCsvToTransactions = (csv: string): Transaction[] => {
  const cleanCsv = csv.replace(/```csv/g, '').replace(/```/g, '').trim();
  const lines = cleanCsv.split('\n');
  if (lines.length <= 1) return [];

  // Skip the header row if it exists
  const startIndex = (lines[0].toLowerCase().includes('date')) ? 1 : 0;
  
  const results: Transaction[] = [];

  for (let i = startIndex; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    if (values.length < 3) continue;

    const transaction: Partial<Transaction> = {
      date: values[0] || '',
      description: values[1] || '',
      amount: parseFloat(values[2].replace(/[^-0.9.]/g, '')) || 0,
      category: (values[3] as TransactionCategory) || TransactionCategory.Other,
      notes: values[4] || ''
    };
    results.push(transaction as Transaction);
  }

  return results;
};
