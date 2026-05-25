import axios from 'axios';
import type {
  Expense,
  AnalyticsData,
  CreateExpensePayload,
  UpdateExpensePayload,
} from '../types/expense';

// Use backend directly (CORS is enabled on the NestJS side)
const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const expensesApi = {
  getAll: async (): Promise<Expense[]> => {
    const { data } = await api.get<Expense[]>('/expenses');
    return data;
  },

  create: async (payload: CreateExpensePayload): Promise<Expense> => {
    const { data } = await api.post<Expense>('/expenses', payload);
    return data;
  },

  update: async (id: string, payload: UpdateExpensePayload): Promise<Expense> => {
    const { data } = await api.patch<Expense>(`/expenses/${id}`, payload);
    return data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/expenses/${id}`);
  },

  getAnalytics: async (): Promise<AnalyticsData> => {
    const { data } = await api.get<AnalyticsData>('/expenses/analytics');
    return data;
  },
};

export default api;
