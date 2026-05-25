import { useState } from 'react';
import { CATEGORIES } from '../constants/categories';
import type { CreateExpensePayload } from '../types/expense';
import {
  PlusIcon,
  SaveIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  SpinnerIcon,
} from './Icons';

interface ExpenseFormProps {
  onSubmit: (data: CreateExpensePayload) => Promise<void>;
  isLoading: boolean;
}

export default function ExpenseForm({ onSubmit, isLoading }: ExpenseFormProps) {
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    date: today,
    description: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }
    if (!formData.category) {
      setError('Please select a category.');
      return;
    }
    if (!formData.date) {
      setError('Please select a date.');
      return;
    }

    try {
      await onSubmit({
        amount,
        category: formData.category,
        date: formData.date,
        description: formData.description.trim() || undefined,
      });
      setSuccess(true);
      setFormData({ amount: '', category: '', date: today, description: '' });
      setTimeout(() => setSuccess(false), 2500);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to add expense. Please try again.';
      setError(errorMessage);
    }
  };

  return (
    <div className="card">
      <h2 className="section-title mb-5">
        <div className="bg-[#6366f1]/10 p-1.5 rounded-lg">
          <PlusIcon className="text-[#818cf8]" size={15} />
        </div>
        Add Expense
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Amount + Category row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="amount"
              className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-widest"
            >
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm select-none">
                ₹
              </span>
              <input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={handleChange}
                className="input pl-8"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="category"
              className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-widest"
            >
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input appearance-none cursor-pointer"
              required
            >
              <option value="" disabled>
                Select category…
              </option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date + Description row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="date"
              className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-widest"
            >
              Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              max={today}
              className="input [color-scheme:dark]"
              required
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-widest"
            >
              Note{' '}
              <span className="text-slate-600 normal-case font-normal tracking-normal">
                (optional)
              </span>
            </label>
            <input
              id="description"
              name="description"
              type="text"
              placeholder="e.g. Dinner with friends"
              value={formData.description}
              onChange={handleChange}
              maxLength={255}
              className="input"
            />
          </div>
        </div>

        {/* Feedback messages */}
        {error && (
          <div className="flex items-center gap-2.5 bg-red-500/8 border border-red-500/15 rounded-xl px-4 py-3 text-sm text-red-400">
            <AlertTriangleIcon size={14} className="flex-shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2.5 bg-emerald-500/8 border border-emerald-500/15 rounded-xl px-4 py-3 text-sm text-emerald-400 animate-fade-in">
            <CheckCircleIcon size={14} className="flex-shrink-0" />
            Expense recorded successfully
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full flex items-center justify-center gap-2"
          id="add-expense-btn"
        >
          {isLoading ? (
            <>
              <SpinnerIcon size={14} className="animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <SaveIcon size={14} />
              Save Expense
            </>
          )}
        </button>
      </form>
    </div>
  );
}
