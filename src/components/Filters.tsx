import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Download, X } from 'lucide-react';
import { Category } from '@/types/transaction';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';

interface FiltersProps {
  selectedCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
  dateRange: { from: Date | null; to: Date | null };
  onDateRangeChange: (range: { from: Date | null; to: Date | null }) => void;
  onExport: () => void;
}

const categories: (Category | 'all')[] = [
  'all', 'Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 
  'Healthcare', 'Salary', 'Freelance', 'Investment', 'Other'
];

export const Filters = ({ 
  selectedCategory, 
  onCategoryChange, 
  dateRange,
  onDateRangeChange,
  onExport 
}: FiltersProps) => {
  const hasActiveFilters = selectedCategory !== 'all' || dateRange.from || dateRange.to;

  const clearFilters = () => {
    onCategoryChange('all');
    onDateRangeChange({ from: null, to: null });
  };

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <Select value={selectedCategory} onValueChange={(val) => onCategoryChange(val as Category | 'all')}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            {dateRange.from ? (
              dateRange.to ? (
                <>
                  {format(dateRange.from, 'MMM dd')} - {format(dateRange.to, 'MMM dd')}
                </>
              ) : (
                format(dateRange.from, 'MMM dd, yyyy')
              )
            ) : (
              'Pick dates'
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <CalendarComponent
            mode="range"
            selected={{ from: dateRange.from || undefined, to: dateRange.to || undefined }}
            onSelect={(range) => 
              onDateRangeChange({ 
                from: range?.from || null, 
                to: range?.to || null 
              })
            }
            numberOfMonths={2}
            className="pointer-events-auto"
          />
        </PopoverContent>
      </Popover>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-2">
          <X className="w-4 h-4" />
          Clear
        </Button>
      )}

      <Button variant="outline" onClick={onExport} className="gap-2 ml-auto">
        <Download className="w-4 h-4" />
        Export CSV
      </Button>
    </div>
  );
};
