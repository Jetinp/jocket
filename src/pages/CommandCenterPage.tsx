import {
  DollarSign,
  TrendingUp,
  MousePointerClick,
  Target,
  Activity,
  AlertTriangle,
  Gauge,
  BarChart3,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { MetricCard } from '../components/ui/MetricCard';
import { SeverityBadge } from '../components/ui/SeverityBadge';
import { dashboardMetrics, spendHistory, campaigns } from '../data/mockData';
import { formatCurrency, formatNumber } from '../utils/format';

export function CommandCenterPage() {
  const m = dashboardMetrics;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Marketing Command Center</h1>
        <p className="text-sm text-gray-500 mt-1">
          Real-time performance across all campaigns. Last updated 4 min ago.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Spend (MTD)"
          value={formatCurrency(m.totalSpend)}
          trend={-3.2}
          target="$63,000"
          icon={<DollarSign className="w-4 h-4" />}
        />
        <MetricCard
          label="Total Revenue (MTD)"
          value={formatCurrency(m.totalRevenue)}
          trend={8.4}
          icon={<TrendingUp className="w-4 h-4" />}
        />
        <MetricCard
          label="Blended ROAS"
          value={`${m.blendedRoas}x`}
          trend={-10.3}
          target="3.5x"
          icon={<Target className="w-4 h-4" />}
        />
        <MetricCard
          label="Blended CPA"
          value={`$${m.blendedCpa}`}
          trend={12.1}
          target="$28"
          icon={<MousePointerClick className="w-4 h-4" />}
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Avg CTR"
          value={`${m.avgCtr}%`}
          trend={-5.8}
          icon={<Activity className="w-4 h-4" />}
        />
        <MetricCard
          label="Active Campaigns"
          value={`${m.activeCampaigns}`}
          icon={<BarChart3 className="w-4 h-4" />}
        />
        <MetricCard
          label="Budget Utilization"
          value={`${m.budgetUtilization}%`}
          trend={-18}
          target="95-105%"
          icon={<Gauge className="w-4 h-4" />}
        />
        <MetricCard
          label="Active Anomalies"
          value={`${m.anomalyCount}`}
          icon={<AlertTriangle className="w-4 h-4" />}
        />
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">
          Spend vs Revenue (Last 14 Days)
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spendHistory}>
              <defs>
                <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis
                tick={{ fontSize: 12 }}
                stroke="#94a3b8"
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
              />
              <Area
                type="monotone"
                dataKey="spend"
                stroke="#6366f1"
                strokeWidth={2}
                fill="url(#colorSpend)"
                name="Spend"
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#22c55e"
                strokeWidth={2}
                fill="url(#colorRevenue)"
                name="Revenue"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Campaign Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-700">
            Campaign Performance
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-5 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide">
                  Campaign
                </th>
                <th className="px-3 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide text-right">
                  Spend
                </th>
                <th className="px-3 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide text-right">
                  Revenue
                </th>
                <th className="px-3 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide text-right">
                  ROAS
                </th>
                <th className="px-3 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide text-right">
                  CPA
                </th>
                <th className="px-3 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide text-right">
                  CTR
                </th>
                <th className="px-3 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide text-right">
                  Freq
                </th>
                <th className="px-3 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide text-center">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {campaigns.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      {c.severity && <SeverityBadge severity={c.severity} />}
                      <span className="font-medium text-gray-900 truncate max-w-[200px]">
                        {c.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right text-gray-700 font-medium">
                    {formatCurrency(c.spend)}
                  </td>
                  <td className="px-3 py-3 text-right text-gray-700">
                    {formatCurrency(c.revenue)}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <span
                      className={`font-semibold ${
                        c.roas >= 3.5
                          ? 'text-green-600'
                          : c.roas >= 2.0
                          ? 'text-amber-600'
                          : 'text-red-600'
                      }`}
                    >
                      {c.roas.toFixed(2)}x
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right text-gray-700">
                    ${c.cpa.toFixed(2)}
                  </td>
                  <td className="px-3 py-3 text-right text-gray-700">
                    {c.ctr.toFixed(1)}%
                  </td>
                  <td className="px-3 py-3 text-right">
                    <span
                      className={`font-medium ${
                        c.frequency > 3.0 ? 'text-red-600' : 'text-gray-700'
                      }`}
                    >
                      {c.frequency.toFixed(1)}x
                    </span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span
                      className={`inline-flex px-2 py-0.5 text-xs rounded-full font-medium ${
                        c.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
