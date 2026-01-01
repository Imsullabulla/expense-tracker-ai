"use client";
import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Expense, Category } from '@/types/expense';

interface Props {
  onAdd: (expense: Expense) => void;
}

export default function ExpenseForm({ onAdd }: Props) {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;
    
    onAdd({
      id: crypto.randomUUID(),
      description: desc,
      amount: parseFloat(amount),
      category,
      date
    });
    
    setDesc(''); setAmount(''); // Reset form
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <PlusCircle className="text-blue-600" size={20} /> Add New Expense
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} 
            placeholder="e.g. Grocery Run" 
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} 
              placeholder="0.00" 
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
              {['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Other'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
           <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
             className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <button type="submit" className="w-full bg-slate-900 text-white p-3 rounded-lg font-bold hover:bg-slate-800 transition">
          Add Expense
        </button>
      </form>
    </div>
  );
}