export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategorySummary {
  category: string;
  total: number;
  count: number;
  percentage: number;
}

export interface AnalyticsData {
  totalSpent: number;
  transactionCount: number;
  topCategory: string;
  byCategory: CategorySummary[];
}

export interface CreateExpensePayload {
  amount: number;
  category: string;
  date: string;
  description?: string;
}

export interface UpdateExpensePayload {
  amount?: number;
  category?: string;
  date?: string;
  description?: string;
}
