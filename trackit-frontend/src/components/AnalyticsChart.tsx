import { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { AnalyticsData } from '../types/expense';
import { CATEGORY_COLORS, formatCurrency } from '../constants/categories';
import { TrendingUpIcon, PieChartIcon, BarChartIcon } from './Icons';

interface AnalyticsChartProps {
  analytics: AnalyticsData | null;
  isLoading: boolean;
}

type ChartMode = 'pie' | 'bar';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: { category: string; percentage: number };
  }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <div className="bg-[#1a1d26] border border-[#2d3348] rounded-xl px-4 py-3 shadow-xl text-sm">
        <p className="font-semibold text-white mb-1">
          {item.payload?.category ?? item.name}
        </p>
        <p className="text-[#818cf8] font-medium">{formatCurrency(item.value)}</p>
        <p className="text-slate-500 text-xs mt-0.5">
          {item.payload?.percentage}% of total
        </p>
      </div>
    );
  }
  return null;
}

interface PieLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percentage: number;
}

function renderCustomLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percentage,
}: PieLabelProps) {
  if (percentage < 6) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={10}
      fontWeight={600}
      opacity={0.9}
    >
      {`${percentage}%`}
    </text>
  );
}

export default function AnalyticsChart({ analytics, isLoading }: AnalyticsChartProps) {
  const [mode, setMode] = useState<ChartMode>('pie');

  const hasData = analytics && analytics.byCategory.length > 0;

  const chartData = hasData
    ? analytics.byCategory.map((item) => ({
        category: item.category,
        total: item.total,
        percentage: item.percentage,
        fill: CATEGORY_COLORS[item.category] ?? '#818cf8',
      }))
    : [];

  return (
    <div className="card h-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">
          <div className="bg-[#6366f1]/10 p-1.5 rounded-lg">
            <TrendingUpIcon className="text-[#818cf8]" size={15} />
          </div>
          Spending Analytics
        </h2>

        {/* Segmented toggle */}
        <div className="flex items-center bg-[#0a0b0f] rounded-lg p-0.5 gap-0.5 border border-[#1a1d26]">
          <button
            onClick={() => setMode('pie')}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-all duration-200 ${
              mode === 'pie'
                ? 'bg-[#1a1d26] text-slate-100 shadow-sm'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            id="chart-toggle-pie"
          >
            <PieChartIcon size={12} />
            Pie
          </button>
          <button
            onClick={() => setMode('bar')}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-all duration-200 ${
              mode === 'bar'
                ? 'bg-[#1a1d26] text-slate-100 shadow-sm'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            id="chart-toggle-bar"
          >
            <BarChartIcon size={12} />
            Bar
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-2 border-[#22263a] border-t-[#6366f1] animate-spin" />
        </div>
      ) : !hasData ? (
        <div className="h-64 flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#1a1d26] border border-[#22263a] flex items-center justify-center">
            <TrendingUpIcon className="text-slate-600" size={22} />
          </div>
          <p className="text-sm font-medium text-slate-500">No data yet</p>
          <p className="text-xs text-slate-600">Add expenses to see your analytics</p>
        </div>
      ) : (
        <div className="animate-fade-in">
          {mode === 'pie' ? (
            <ResponsiveContainer width="100%" height={290}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={108}
                  innerRadius={52}
                  paddingAngle={3}
                  dataKey="total"
                  nameKey="category"
                  labelLine={false}
                  label={renderCustomLabel as (props: unknown) => React.ReactElement | null}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => (
                    <span style={{ fontSize: 11, color: '#94a3b8' }}>{value}</span>
                  )}
                  iconType="circle"
                  iconSize={7}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height={290}>
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 16, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1d26" vertical={false} />
                <XAxis
                  dataKey="category"
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    `₹${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`
                  }
                  width={48}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: 'rgba(99,102,241,0.06)' }}
                />
                <Bar dataKey="total" radius={[4, 4, 0, 0]} maxBarSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} opacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}

          {/* Category breakdown table */}
          <div className="mt-4 space-y-2">
            {chartData.slice(0, 5).map((item) => (
              <div key={item.category} className="flex items-center gap-3 text-xs">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: item.fill }}
                />
                <span className="text-slate-400 flex-1">{item.category}</span>
                <span className="text-slate-500">{item.percentage}%</span>
                <span className="text-slate-300 font-medium w-20 text-right">
                  {formatCurrency(item.total)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
