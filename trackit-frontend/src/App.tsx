import { useState, useEffect, useCallback } from 'react';
import { expensesApi } from './services/api';
import type {
  Expense,
  AnalyticsData,
  CreateExpensePayload,
  UpdateExpensePayload,
} from './types/expense';
import MetricCards from './components/MetricCards';
import ExpenseForm from './components/ExpenseForm';
import AnalyticsChart from './components/AnalyticsChart';
import ExpenseTable from './components/ExpenseTable';
import { RefreshIcon, ActivityIcon, AlertTriangleIcon } from './components/Icons';

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoadingExpenses, setIsLoadingExpenses] = useState(true);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const fetchExpenses = useCallback(async () => {
    try {
      const data = await expensesApi.getAll();
      setExpenses(data);
      setApiError(null);
    } catch {
      setApiError(
        'Cannot connect to the backend. Make sure TrackIt API is running on port 3000.',
      );
    } finally {
      setIsLoadingExpenses(false);
    }
  }, []);

  const fetchAnalytics = useCallback(async () => {
    try {
      const data = await expensesApi.getAnalytics();
      setAnalytics(data);
    } catch {
      // Analytics failure is non-fatal
    } finally {
      setIsLoadingAnalytics(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await Promise.all([fetchExpenses(), fetchAnalytics()]);
    setIsRefreshing(false);
  }, [fetchExpenses, fetchAnalytics]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleCreate = async (payload: CreateExpensePayload) => {
    setIsSubmitting(true);
    try {
      await expensesApi.create(payload);
      await refresh();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (id: string, payload: UpdateExpensePayload) => {
    await expensesApi.update(id, payload);
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await expensesApi.remove(id);
    await refresh();
  };

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 border-b border-[#12141a] bg-[#0a0b0f]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6366f1] to-[#a78bfa] flex items-center justify-center shadow-lg shadow-[#6366f1]/20 flex-shrink-0">
              <ActivityIcon className="text-white" size={14} />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight gradient-text leading-none">
                TrackIt
              </h1>
              <p className="text-[10px] text-slate-600 mt-0.5">Finance Dashboard</p>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Live indicator */}
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
              <span className="text-[10px] font-medium text-slate-600 uppercase tracking-widest">
                Live
              </span>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-4 bg-[#1a1d26]" />

            {/* Refresh button */}
            <button
              onClick={refresh}
              disabled={isRefreshing}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-[#1a1d26] transition-all duration-150 disabled:opacity-40"
              title="Refresh data"
              id="refresh-btn"
            >
              <RefreshIcon
                size={13}
                className={isRefreshing ? 'animate-spin' : ''}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── API Error Banner ── */}
      {apiError && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="flex items-start gap-3 bg-amber-500/8 border border-amber-500/15 rounded-xl px-4 py-3.5 text-sm">
            <AlertTriangleIcon size={15} className="text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-amber-400">Backend unreachable</p>
              <p className="text-xs text-amber-400/60 mt-0.5">{apiError}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Main Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Metric Cards */}
        <section aria-label="Financial summary">
          <MetricCards analytics={analytics} isLoading={isLoadingAnalytics} />
        </section>

        {/* Form + Chart */}
        <section
          className="grid grid-cols-1 lg:grid-cols-2 gap-5"
          aria-label="Add expense and analytics"
        >
          <ExpenseForm onSubmit={handleCreate} isLoading={isSubmitting} />
          <AnalyticsChart analytics={analytics} isLoading={isLoadingAnalytics} />
        </section>

        {/* Transaction Table */}
        <section aria-label="Transaction history">
          <ExpenseTable
            expenses={expenses}
            isLoading={isLoadingExpenses}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[#12141a] mt-10 py-5">
        <p className="text-center text-[11px] text-slate-700 tracking-wide">
          TrackIt · Personal Finance Dashboard · NestJS + React
        </p>
      </footer>
    </div>
  );
}
