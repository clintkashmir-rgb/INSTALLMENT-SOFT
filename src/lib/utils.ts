import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, differenceInDays, parseISO } from "date-fns"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const calculateInstallment = (invoice: number, downPayment: number, months: number): number => {
  if (months <= 0) return 0;
  const remaining = invoice - downPayment;
  return Math.round(remaining / months);
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
  }).format(amount).replace('PKR', 'Rs.');
};

export const getOverdueStatus = (dueDateStr: string) => {
  const dueDate = parseISO(dueDateStr);
  const today = new Date();
  const diff = differenceInDays(today, dueDate);

  if (diff < 0) return { status: 'on-time', label: 'On Time', days: Math.abs(diff) };
  if (diff === 0) return { status: 'due-today', label: 'Due Today', days: 0 };
  if (diff <= 5) return { status: 'overdue', label: `Overdue by ${diff} days`, days: diff };
  return { status: 'critical', label: `CRITICAL: Overdue by ${diff} days`, days: diff };
};