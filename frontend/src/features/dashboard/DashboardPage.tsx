import {
  DollarSign,
  ShoppingCart,
  Package,
  Factory,
  TrendingUp,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCard {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ElementType;
  color: string;
}

const stats: StatCard[] = [
  {
    label: 'Receita Mensal',
    value: 'R$ 284.500',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20',
  },
  {
    label: 'Pedidos de Venda',
    value: '142',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20',
  },
  {
    label: 'Ordens de Compra',
    value: '38',
    change: '-3.1%',
    trend: 'down',
    icon: Package,
    color: 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/20',
  },
  {
    label: 'Ordens de Produção',
    value: '27',
    change: '+5.7%',
    trend: 'up',
    icon: Factory,
    color: 'text-violet-600 bg-violet-50 dark:text-violet-400 dark:bg-violet-900/20',
  },
  {
    label: 'Margem Bruta',
    value: '34.2%',
    change: '+1.3pp',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-cyan-600 bg-cyan-50 dark:text-cyan-400 dark:bg-cyan-900/20',
  },
  {
    label: 'Clientes Ativos',
    value: '1.284',
    change: '+24',
    trend: 'up',
    icon: Users,
    color: 'text-pink-600 bg-pink-50 dark:text-pink-400 dark:bg-pink-900/20',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
        Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 rounded-xl p-5 hover:shadow-lg hover:shadow-primary-500/5 transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-surface-900 dark:text-white mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={cn('p-2.5 rounded-lg', stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1">
              <span
                className={cn(
                  'text-xs font-semibold',
                  stat.trend === 'up'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : stat.trend === 'down'
                    ? 'text-red-500'
                    : 'text-surface-500'
                )}
              >
                {stat.change}
              </span>
              <span className="text-xs text-surface-400">vs mês anterior</span>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 rounded-xl p-6 h-64 flex items-center justify-center">
          <p className="text-surface-400 dark:text-surface-600 text-sm">
            📊 Gráfico de Vendas por Período — em breve
          </p>
        </div>
        <div className="bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 rounded-xl p-6 h-64 flex items-center justify-center">
          <p className="text-surface-400 dark:text-surface-600 text-sm">
            🏭 Status da Produção — em breve
          </p>
        </div>
      </div>
    </div>
  );
}
