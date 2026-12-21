import {
  BookOpen,
  BarChart3,
  Briefcase,
  Percent,
  ShieldCheck,
  CreditCard,
  TrendingUp,
  Layers,
} from 'lucide-react';
import type { ServiceIconName } from '@/lib/data/services-data';

export function ServiceIcon({
  name,
  size = 18,
  className = '',
}: {
  name: ServiceIconName;
  size?: number;
  className?: string;
}) {
  switch (name) {
    case 'book-open':
      return <BookOpen size={size} className={className} aria-hidden="true" />;
    case 'bar-chart':
      return <BarChart3 size={size} className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase size={size} className={className} aria-hidden="true" />;
    case 'percent':
      return <Percent size={size} className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck size={size} className={className} aria-hidden="true" />;
    case 'credit-card':
      return <CreditCard size={size} className={className} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp size={size} className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers size={size} className={className} aria-hidden="true" />;
  }
}
