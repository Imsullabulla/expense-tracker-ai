"use client";
import { Trash2 } from 'lucide-react';
import { Expense } from '@/types/expense';

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onDelete }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
         <h2 className="text-lg font-bold">Recent Transactions</h2>
      </div>
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="p-4">Date</th>
            <th className="p-4">Description</th>
            <th className="p-4">Category</th>
            <th className="p-4 text-right">Amount</th>
            <th className="p-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {expenses.length === 0 ? (
            <tr><td colSpan={5} className="p-8 text-center text-slate-400">No expenses yet. Add one above!</td></tr>
          ) : expenses.map((expense) => (
            <tr key={expense.id} className="hover:bg-slate-50 transition">
              <td className="p-4 text-slate-500 text-sm">{expense.date}</td>
              <td className="p-4 font-medium text-slate-900">{expense.description}</td>
              <td className="p-4">
                <span className="px-2 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600">
                  {expense.category}
                </span>
              </td>
              <td className="p-4 text-right font-bold text-slate-900">
                ${expense.amount.toFixed(2)}
              </td>
              <td className="p-4 text-right">
                <button onClick={() => onDelete(expense.id)} className="text-slate-300 hover:text-red-500 transition">
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}