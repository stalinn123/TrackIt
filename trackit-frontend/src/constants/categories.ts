// Category configuration — colors and icons for each expense category
export const CATEGORIES = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Health',
  'Education',
  'Bills',
  'Other',
] as const;

export type ExpenseCategory = (typeof CATEGORIES)[number];

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#2dd4bf',
  Transport: '#38bdf8',
  Entertainment: '#a78bfa',
  Shopping: '#fb7185',
  Health: '#34d399',
  Education: '#818cf8',
  Bills: '#fbbf24',
  Other: '#fb923c',
};


export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};
