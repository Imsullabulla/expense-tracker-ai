"use client";
import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // Load from local storage when the app starts
  useEffect(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) setExpenses(JSON.parse(saved));
  }, []);

  const addExpense = (expense: Expense) => {
    const updated = [expense, ...expenses];
    setExpenses(updated);
    localStorage.setItem('expenses', JSON.stringify(updated));
  };

  const deleteExpense = (id: string) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    localStorage.setItem('expenses', JSON.stringify(updated));
  };

  // Helper to get spending by category
  const getTotalsByCategory = () => {
    return expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);
  };

  return { expenses, addExpense, deleteExpense, getTotalsByCategory };
};