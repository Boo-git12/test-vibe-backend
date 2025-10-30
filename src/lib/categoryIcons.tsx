import { 
  UtensilsCrossed, 
  Plane, 
  Receipt, 
  ShoppingBag, 
  Popcorn,
  Heart,
  Wallet,
  Briefcase,
  TrendingUp,
  MoreHorizontal
} from 'lucide-react';
import { Category } from '@/types/transaction';

export const categoryIcons: Record<Category, React.ReactNode> = {
  Food: <UtensilsCrossed className="w-4 h-4" />,
  Travel: <Plane className="w-4 h-4" />,
  Bills: <Receipt className="w-4 h-4" />,
  Shopping: <ShoppingBag className="w-4 h-4" />,
  Entertainment: <Popcorn className="w-4 h-4" />,
  Healthcare: <Heart className="w-4 h-4" />,
  Salary: <Wallet className="w-4 h-4" />,
  Freelance: <Briefcase className="w-4 h-4" />,
  Investment: <TrendingUp className="w-4 h-4" />,
  Other: <MoreHorizontal className="w-4 h-4" />
};
