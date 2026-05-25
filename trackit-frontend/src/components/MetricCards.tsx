import type { AnalyticsData } from '../types/expense';
import { formatCurrency, CATEGORY_COLORS } from '../constants/categories';
import { WalletIcon, AwardIcon, HashIcon } from './Icons';

interface MetricCardsProps {
  analytics: AnalyticsData | null;
  isLoading: boolean;
}

function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="h-3 w-20 bg-[#22263a] rounded mb-4" />
      <div className="h-7 w-28 bg-[#2d3348] rounded mb-3" />
      <div className="h-2.5 w-16 bg-[#22263a] rounded" />
    </div>
  );
}

export default function MetricCards({ analytics, isLoading }: MetricCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  const totalSpent = analytics?.totalSpent ?? 0;
  const transactionCount = analytics?.transactionCount ?? 0;
  const topCategory = analytics?.topCategory ?? 'N/A';
  const topCategoryColor = CATEGORY_COLORS[topCategory] ?? '#818cf8';

  const cards = [
    {
      label: 'Total Spent',
      value: formatCurrency(totalSpent),
      sub: `across ${transactionCount} transaction${transactionCount !== 1 ? 's' : ''}`,
      Icon: WalletIcon,
      gradient: 'from-[#6366f1]/15 to-transparent',
      accentColor: '#818cf8',
      iconBg: 'bg-[#6366f1]/10',
      iconColor: 'text-[#818cf8]',
    },
    {
      label: 'Top Category',
      value: topCategory !== 'N/A' ? topCategory : '—',
      sub:
        analytics && analytics.byCategory.length > 0
          ? `${formatCurrency(analytics.byCategory[0]?.total ?? 0)} spent`
          : 'No data yet',
      Icon: AwardIcon,
      gradient: 'from-[#a78bfa]/15 to-transparent',
      accentColor: topCategoryColor,
      iconBg: 'bg-[#a78bfa]/10',
      iconColor: 'text-[#a78bfa]',
    },
    {
      label: 'Transactions',
      value: transactionCount.toString(),
      sub: transactionCount > 0 ? 'logged expenses' : 'Add your first expense',
      Icon: HashIcon,
      gradient: 'from-[#2dd4bf]/15 to-transparent',
      accentColor: '#2dd4bf',
      iconBg: 'bg-[#2dd4bf]/10',
      iconColor: 'text-[#2dd4bf]',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => {
        const { Icon } = card;
        return (
          <div
            key={card.label}
            className="card-hover relative overflow-hidden animate-slide-up"
          >
            {/* Gradient wash */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${card.gradient} pointer-events-none`}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  {card.label}
                </span>
                <div className={`${card.iconBg} p-2 rounded-lg`}>
                  <Icon className={card.iconColor} size={15} />
                </div>
              </div>

              <p
                className="text-2xl font-semibold tracking-tight mb-1.5"
                style={{ color: card.accentColor }}
              >
                {card.value}
              </p>

              <p className="text-xs text-slate-500">{card.sub}</p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 h-px w-full opacity-30"
                style={{ background: `linear-gradient(to right, ${card.accentColor}, transparent)` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
