import { useState, useEffect, useMemo } from 'react';
import { Transaction, Category, MonthlyData } from '@/types/transaction';
import { storage } from '@/lib/storage';
import { BalanceCards } from '@/components/BalanceCards';
import { TransactionForm } from '@/components/TransactionForm';
import { TransactionList } from '@/components/TransactionList';
import { Filters } from '@/components/Filters';
import { MonthlyChart } from '@/components/MonthlyChart';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';
import { toast } from 'sonner';

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [dateRange, setDateRange] = useState<{ from: Date | null; to: Date | null }>({ 
    from: null, 
    to: null 
  });
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    loadTransactions();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const loadTransactions = () => {
    const data = storage.getTransactions();
    setTransactions(data);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      const categoryMatch = selectedCategory === 'all' || transaction.category === selectedCategory;
      
      let dateMatch = true;
      if (dateRange.from || dateRange.to) {
        const transactionDate = parseISO(transaction.date);
        if (dateRange.from && dateRange.to) {
          dateMatch = isWithinInterval(transactionDate, { 
            start: dateRange.from, 
            end: dateRange.to 
          });
        } else if (dateRange.from) {
          dateMatch = transactionDate >= dateRange.from;
        } else if (dateRange.to) {
          dateMatch = transactionDate <= dateRange.to;
        }
      }
      
      return categoryMatch && dateMatch;
    });
  }, [transactions, selectedCategory, dateRange]);

  const { totalBalance, totalIncome, totalExpense } = useMemo(() => {
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      totalBalance: income - expense,
      totalIncome: income,
      totalExpense: expense
    };
  }, [filteredTransactions]);

  const monthlyData = useMemo((): MonthlyData[] => {
    const monthMap = new Map<string, { income: number; expense: number }>();
    
    transactions.forEach(transaction => {
      const monthKey = format(parseISO(transaction.date), 'MMM yyyy');
      const current = monthMap.get(monthKey) || { income: 0, expense: 0 };
      
      if (transaction.type === 'income') {
        current.income += transaction.amount;
      } else {
        current.expense += transaction.amount;
      }
      
      monthMap.set(monthKey, current);
    });
    
    return Array.from(monthMap.entries())
      .map(([month, data]) => ({ month, ...data }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime())
      .slice(-6);
  }, [transactions]);

  const handleExport = () => {
    const csv = [
      ['Date', 'Type', 'Category', 'Description', 'Amount'].join(','),
      ...filteredTransactions.map(t => 
        [
          format(parseISO(t.date), 'yyyy-MM-dd'),
          t.type,
          t.category,
          `"${t.description}"`,
          t.amount.toFixed(2)
        ].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Transactions exported successfully');
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Expense Tracker
            </h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
          <p className="text-muted-foreground">Track your daily expenses and income effortlessly</p>
        </header>

        <BalanceCards 
          totalBalance={totalBalance}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
        />

        <MonthlyChart data={monthlyData} />

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Transactions</h2>
          <TransactionForm onTransactionAdded={loadTransactions} />
        </div>

        <Filters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          onExport={handleExport}
        />

        <TransactionList 
          transactions={filteredTransactions}
          onTransactionsChange={loadTransactions}
        />
      </div>
    </div>
  );
};

export default Index;
