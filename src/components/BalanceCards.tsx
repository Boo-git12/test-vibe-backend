import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface BalanceCardsProps {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}

export const BalanceCards = ({ totalBalance, totalIncome, totalExpense }: BalanceCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <Card className="p-6 bg-gradient-to-br from-card to-secondary border-border shadow-md hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground">Total Balance</p>
          <Wallet className="w-5 h-5 text-primary" />
        </div>
        <p className="text-3xl font-bold text-foreground">
          ${totalBalance.toFixed(2)}
        </p>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-card to-success/5 border-success/20 shadow-md hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground">Total Income</p>
          <TrendingUp className="w-5 h-5 text-success" />
        </div>
        <p className="text-3xl font-bold text-success">
          +${totalIncome.toFixed(2)}
        </p>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-card to-expense/5 border-expense/20 shadow-md hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
          <TrendingDown className="w-5 h-5 text-expense" />
        </div>
        <p className="text-3xl font-bold text-expense">
          -${totalExpense.toFixed(2)}
        </p>
      </Card>
    </div>
  );
};
