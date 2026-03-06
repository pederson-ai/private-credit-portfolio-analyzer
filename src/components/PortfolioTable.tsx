import { useState } from 'react';
import type { Investment } from '../types';
import { generateId } from '../data';
import { formatCurrencyFull, formatPercent } from '../utils';
import { Plus, Trash2, Check, X, Pencil } from 'lucide-react';

interface Props {
  investments: Investment[];
  setInvestments: (investments: Investment[]) => void;
}

export default function PortfolioTable({ investments, setInvestments }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Investment>>({});

  const startEdit = (inv: Investment) => {
    setEditingId(inv.id);
    setEditForm({ name: inv.name, allocation: inv.allocation, annualizedReturn: inv.annualizedReturn });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = (id: string) => {
    setInvestments(
      investments.map((inv) =>
        inv.id === id
          ? {
              ...inv,
              name: editForm.name || inv.name,
              allocation: Number(editForm.allocation) || inv.allocation,
              annualizedReturn: Number(editForm.annualizedReturn) || inv.annualizedReturn,
            }
          : inv
      )
    );
    setEditingId(null);
    setEditForm({});
  };

  const addInvestment = () => {
    const newInv: Investment = {
      id: generateId(),
      name: 'New Investment',
      allocation: 100000,
      annualizedReturn: 12,
    };
    setInvestments([...investments, newInv]);
    startEdit(newInv);
  };

  const removeInvestment = (id: string) => {
    setInvestments(investments.filter((inv) => inv.id !== id));
    if (editingId === id) cancelEdit();
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Portfolio Builder</h2>
        <button
          onClick={addInvestment}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg
            bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Position
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/50">
              <th className="text-left px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Investment Name</th>
              <th className="text-right px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Allocation</th>
              <th className="text-right px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Return (%)</th>
              <th className="text-right px-4 py-3 font-medium text-slate-500 dark:text-slate-400 w-24">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {investments.map((inv) => (
              <tr
                key={inv.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
              >
                {editingId === inv.id ? (
                  <>
                    <td className="px-4 py-2">
                      <input
                        type="text"
                        value={editForm.name ?? ''}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-600
                          bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        value={editForm.allocation ?? ''}
                        onChange={(e) => setEditForm({ ...editForm, allocation: Number(e.target.value) })}
                        className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-600
                          bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-right
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        step="0.1"
                        value={editForm.annualizedReturn ?? ''}
                        onChange={(e) => setEditForm({ ...editForm, annualizedReturn: Number(e.target.value) })}
                        className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-600
                          bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-right
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => saveEdit(inv.id)}
                          className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{inv.name}</td>
                    <td className="px-4 py-3 text-right text-slate-600 dark:text-slate-300">
                      {formatCurrencyFull(inv.allocation)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                        {formatPercent(inv.annualizedReturn, 1)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => startEdit(inv)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeInvestment(inv.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
            {investments.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                  No investments yet. Click "Add Position" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
