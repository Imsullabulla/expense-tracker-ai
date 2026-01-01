"use client";
import React from 'react';
import { useExpenses } from '@/hooks/useExpenses';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';
import { Wallet, PieChart as PieIcon, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Home() {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  
  // Calculate totals
  const totalBalance = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  
  // Prepare chart data
  const chartData = ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Other'].map(cat => ({
    name: cat,
    value: expenses.filter(e => e.category === cat).reduce((acc, curr) => acc + curr.amount, 0)
  })).filter(d => d.value > 0);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#6b7280'];

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">FinanceFlow</h1>
            <p className="text-slate-500 mt-1">Smart expense tracking for modern life.</p>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-200">
            <div className="flex justify-between items-center mb-4">
               <span className="text-blue-100 font-medium">Total Spent</span>
               <Wallet className="opacity-80" />
            </div>
            <p className="text-4xl font-bold">${totalBalance.toLocaleString()}</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
             <div className="flex justify-between items-center mb-4">
               <span className="text-slate-500 font-medium">Monthly Goal</span>
               <TrendingUp className="text-green-500" />
            </div>
            <p className="text-4xl font-bold text-slate-900">$2,500</p>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
               <div className="bg-green-500 h-full" style={{ width: `${(totalBalance / 2500) * 100}%` }}></div>
            </div>
          </div>

           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
             <div className="flex justify-between items-center mb-4">
               <span className="text-slate-500 font-medium">Top Category</span>
               <PieIcon className="text-purple-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900">
                {chartData.length > 0 ? chartData.sort((a,b) => b.value - a.value)[0].name : '-'}
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
             <ExpenseForm onAdd={addExpense} />
          </div>
          
          <div className="lg:col-span-2 space-y-8">
             {/* Charts */}
             {chartData.length > 0 && (
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-[300px]">
                 <h3 className="font-bold text-slate-700 mb-4">Spending by Category</h3>
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" tick={{fontSize: 12}} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[4,4,0,0]}>
                        {chartData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                 </ResponsiveContainer>
               </div>
             )}
             
             <ExpenseList expenses={expenses} onDelete={deleteExpense} />
          </div>
        </div>
      </div>
    </main>
  );
}