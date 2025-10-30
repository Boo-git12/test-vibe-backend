import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import { Transaction, TransactionType, Category } from '@/types/transaction';
import { storage } from '@/lib/storage';
import { toast } from 'sonner';

const categories: Category[] = [
  'Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 
  'Healthcare', 'Salary', 'Freelance', 'Investment', 'Other'
];

interface TransactionFormProps {
  onTransactionAdded: () => void;
  editTransaction?: Transaction;
  onClose?: () => void;
}

export const TransactionForm = ({ onTransactionAdded, editTransaction, onClose }: TransactionFormProps) => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<TransactionType>(editTransaction?.type || 'expense');
  const [amount, setAmount] = useState(editTransaction?.amount.toString() || '');
  const [category, setCategory] = useState<Category>(editTransaction?.category || 'Other');
  const [description, setDescription] = useState(editTransaction?.description || '');
  const [date, setDate] = useState(editTransaction?.date?.split('T')[0] || new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const transaction: Transaction = {
      id: editTransaction?.id || crypto.randomUUID(),
      type,
      amount: parseFloat(amount),
      category,
      description,
      date: new Date(date).toISOString(),
      createdAt: editTransaction?.createdAt || new Date().toISOString()
    };

    if (editTransaction) {
      storage.updateTransaction(editTransaction.id, transaction);
      toast.success('Transaction updated successfully');
      onClose?.();
    } else {
      storage.addTransaction(transaction);
      toast.success('Transaction added successfully');
    }

    onTransactionAdded();
    
    if (!editTransaction) {
      setAmount('');
      setDescription('');
      setCategory('Other');
      setOpen(false);
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant={type === 'expense' ? 'default' : 'outline'}
          onClick={() => setType('expense')}
          className={type === 'expense' ? 'bg-expense hover:bg-expense/90' : ''}
        >
          Expense
        </Button>
        <Button
          type="button"
          variant={type === 'income' ? 'default' : 'outline'}
          onClick={() => setType('income')}
          className={type === 'income' ? 'bg-success hover:bg-success/90' : ''}
        >
          Income
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={(val) => setCategory(val as Category)}>
          <SelectTrigger id="category">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          placeholder="e.g., Grocery shopping"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Date</Label>
        <Input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <Button type="submit" className="w-full">
        {editTransaction ? 'Update' : 'Add'} Transaction
      </Button>
    </form>
  );

  if (editTransaction) {
    return formContent;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2" size="lg">
          <Plus className="w-5 h-5" />
          Add Transaction
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Transaction</DialogTitle>
        </DialogHeader>
        {formContent}
      </DialogContent>
    </Dialog>
  );
};
