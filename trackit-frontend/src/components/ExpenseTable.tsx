import { useState } from 'react';
import type { Expense, UpdateExpensePayload } from '../types/expense';
import {
  CATEGORIES,
  CATEGORY_COLORS,
  formatCurrency,
  formatDate,
} from '../constants/categories';
import {
  ReceiptIcon,
  EditIcon,
  TrashIcon,
  CheckIcon,
  XIcon,
  FolderIcon,
  SpinnerIcon,
} from './Icons';

interface ExpenseTableProps {
  expenses: Expense[];
  isLoading: boolean;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, data: UpdateExpensePayload) => Promise<void>;
}

interface EditState {
  id: string;
  amount: string;
  category: string;
  date: string;
  description: string;
}

export default function ExpenseTable({
  expenses,
  isLoading,
  onDelete,
  onUpdate,
}: ExpenseTableProps) {
  const [editState, setEditState] = useState<EditState | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const startEdit = (expense: Expense) => {
    setEditState({
      id: expense.id,
      amount: String(expense.amount),
      category: expense.category,
      date: expense.date.slice(0, 10),
      description: expense.description ?? '',
    });
  };

  const cancelEdit = () => setEditState(null);

  const handleSave = async () => {
    if (!editState) return;
    setSavingId(editState.id);
    try {
      await onUpdate(editState.id, {
        amount: parseFloat(editState.amount),
        category: editState.category,
        date: editState.date,
        description: editState.description || undefined,
      });
      setEditState(null);
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="card">
        <h2 className="section-title mb-5">
          <div className="bg-[#6366f1]/10 p-1.5 rounded-lg">
            <ReceiptIcon className="text-[#818cf8]" size={15} />
          </div>
          Transactions
        </h2>
        <div className="space-y-2.5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-14 bg-[#1a1d26] rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="card">
        <h2 className="section-title mb-5">
          <div className="bg-[#6366f1]/10 p-1.5 rounded-lg">
            <ReceiptIcon className="text-[#818cf8]" size={15} />
          </div>
          Transactions
        </h2>
        <div className="flex flex-col items-center justify-center py-14 gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#1a1d26] border border-[#22263a] flex items-center justify-center">
            <FolderIcon className="text-slate-600" size={24} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-slate-400 mb-1">No transactions yet</p>
            <p className="text-xs text-slate-600">Use the form above to log your first expense</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">
          <div className="bg-[#6366f1]/10 p-1.5 rounded-lg">
            <ReceiptIcon className="text-[#818cf8]" size={15} />
          </div>
          Transactions
        </h2>
        <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#1a1d26] text-slate-500 border border-[#22263a]">
          {expenses.length} total
        </span>
      </div>

      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1a1d26]">
              <th className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-widest pb-3 px-2">
                Category
              </th>
              <th className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-widest pb-3 px-2">
                Note
              </th>
              <th className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-widest pb-3 px-2">
                Date
              </th>
              <th className="text-right text-[10px] font-semibold text-slate-600 uppercase tracking-widest pb-3 px-2">
                Amount
              </th>
              <th className="text-right text-[10px] font-semibold text-slate-600 uppercase tracking-widest pb-3 px-2">
                &nbsp;
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#12141a]">
            {expenses.map((expense) => {
              const isEditing = editState?.id === expense.id;
              const isDeleting = deletingId === expense.id;
              const isSaving = savingId === expense.id;
              const color = CATEGORY_COLORS[expense.category] ?? '#818cf8';

              return (
                <tr
                  key={expense.id}
                  className="group hover:bg-[#12141a] transition-colors duration-100 row-appear"
                >
                  {isEditing ? (
                    <>
                      <td className="py-3 px-2">
                        <select
                          value={editState.category}
                          onChange={(e) =>
                            setEditState((s) =>
                              s ? { ...s, category: e.target.value } : s,
                            )
                          }
                          className="input text-xs py-1.5 w-36"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="text"
                          value={editState.description}
                          onChange={(e) =>
                            setEditState((s) =>
                              s ? { ...s, description: e.target.value } : s,
                            )
                          }
                          className="input text-xs py-1.5 w-full"
                          placeholder="Note…"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="date"
                          value={editState.date}
                          onChange={(e) =>
                            setEditState((s) =>
                              s ? { ...s, date: e.target.value } : s,
                            )
                          }
                          className="input text-xs py-1.5 [color-scheme:dark]"
                        />
                      </td>
                      <td className="py-3 px-2 text-right">
                        <input
                          type="number"
                          value={editState.amount}
                          onChange={(e) =>
                            setEditState((s) =>
                              s ? { ...s, amount: e.target.value } : s,
                            )
                          }
                          className="input text-xs py-1.5 text-right w-28"
                          min="0.01"
                          step="0.01"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[#6366f1]/10 text-[#818cf8] hover:bg-[#6366f1]/20 transition-colors disabled:opacity-50"
                            id={`save-expense-${expense.id}`}
                          >
                            {isSaving ? (
                              <SpinnerIcon size={12} className="animate-spin" />
                            ) : (
                              <CheckIcon size={12} />
                            )}
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="flex items-center gap-1 text-xs px-2 py-1.5 rounded-lg text-slate-600 hover:text-slate-400 transition-colors"
                          >
                            <XIcon size={12} />
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-3.5 px-2">
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md"
                          style={{ background: `${color}14`, color }}
                        >
                          <span
                            className="w-1 h-1 rounded-full"
                            style={{ background: color }}
                          />
                          {expense.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-slate-400 max-w-[180px] truncate text-xs">
                        {expense.description || (
                          <span className="text-[#2d3348]">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-2 text-slate-500 text-xs whitespace-nowrap">
                        {formatDate(expense.date)}
                      </td>
                      <td className="py-3.5 px-2 text-right font-medium text-slate-200 whitespace-nowrap text-sm tracking-tight">
                        {formatCurrency(Number(expense.amount))}
                      </td>
                      <td className="py-3.5 px-2">
                        <div className="flex items-center justify-end gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                          <button
                            onClick={() => startEdit(expense)}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-300 hover:bg-[#22263a] transition-all"
                            id={`edit-expense-${expense.id}`}
                            title="Edit"
                          >
                            <EditIcon size={13} />
                          </button>
                          <button
                            onClick={() => handleDelete(expense.id)}
                            disabled={isDeleting}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/8 transition-all disabled:opacity-40"
                            id={`delete-expense-${expense.id}`}
                            title="Delete"
                          >
                            {isDeleting ? (
                              <SpinnerIcon size={13} className="animate-spin" />
                            ) : (
                              <TrashIcon size={13} />
                            )}
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
