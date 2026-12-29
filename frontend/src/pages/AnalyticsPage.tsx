import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { mockMonthlyMovement } from '@/data/mockData';
import { useInventory } from '@/context/InventoryContext';
import { TrendingUp, Award, DollarSign } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const { medicines } = useInventory();

  const categoryStats = useMemo(() => {
    const map = new Map<string, { category: string; stock: number; value: number }>();
    for (const med of medicines) {
      const existing = map.get(med.category) ?? { category: med.category, stock: 0, value: 0 };
      for (const batch of med.batches) {
        existing.stock += batch.quantity;
        existing.value += batch.quantity * batch.costPrice;
      }
      map.set(med.category, existing);
    }
    return Array.from(map.values())
      .map((item) => ({ ...item, value: Math.round(item.value * 100) / 100 }))
      .sort((a, b) => b.value - a.value);
  }, [medicines]);
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950">
            Pharmacy Analytics & Expiry Forecasting
          </h1>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
            Audit Ready
          </span>
        </div>
        <p className="mt-1 text-xs sm:text-sm text-navy-500">
          Historical consumption trends, stock velocity metrics, and waste prevention ROI.
        </p>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-br from-emerald-50/50 to-white border-emerald-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              FEFO Adherence Rate
            </span>
            <Award className="h-5 w-5 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-950">96.8%</div>
          <p className="mt-1 text-xs text-emerald-700">
            +4.2% improvement since automated expiry prioritization enabled
          </p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-brand-50/50 to-white border-brand-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-brand-800 uppercase tracking-wider">
              Avoided Expiry Loss (YTD)
            </span>
            <DollarSign className="h-5 w-5 text-brand-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-navy-950">$8,420.00</div>
          <p className="mt-1 text-xs text-navy-600">
            Saved through 30-day early clearance discounts and supplier returns
          </p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-navy-50 to-white border-navy-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-navy-700 uppercase tracking-wider">
              Monthly Waste Rate
            </span>
            <TrendingUp className="h-5 w-5 text-navy-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-navy-950">0.42%</div>
          <p className="mt-1 text-xs text-navy-500">
            Industry benchmark for retail pharmacy is 2.5% – 4.0%
          </p>
        </Card>
      </div>

      {/* Category Capital Allocation Chart */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Therapeutic Category Capital Valuation ($)</CardTitle>
            <CardDescription>Stock units and dollar value invested by therapeutic class</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryStats} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="category" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border border-navy-100 bg-white p-3 shadow-dropdown text-xs space-y-1">
                          <div className="font-bold text-navy-900">{label}</div>
                          <div className="text-brand-700">Stock Valuation: ${payload[0].value?.toLocaleString()}</div>
                          <div className="text-navy-500">Stock Units: {payload[0].payload.stock} units</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="value" name="Valuation ($)" fill="#0284c7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      {/* Monthly Expired Waste Trend Chart */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Monthly Expired Waste Trend (Units)</CardTitle>
            <CardDescription>Reduction in expired batch disposal over the past 6 months</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockMonthlyMovement} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border border-navy-100 bg-white p-3 shadow-dropdown text-xs space-y-1">
                          <div className="font-bold text-navy-900">{label}</div>
                          <div className="text-rose-600 font-semibold">
                            Expired Waste: {payload[0].value} units
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="expiredWaste"
                  name="Expired Waste"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#ffffff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
