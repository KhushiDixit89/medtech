import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { mockMonthlyMovement } from '@/data/mockData';

export const StockMovementChart: React.FC = () => {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div>
          <CardTitle>Inventory Velocity & Dispense Trends</CardTitle>
          <CardDescription>Stock received vs dispensed vs expired units (Last 6 Months)</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockMonthlyMovement} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorDispensed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-navy-100 bg-white p-3 shadow-dropdown text-xs space-y-1">
                        <div className="font-bold text-navy-900 mb-1">{label} Month Report</div>
                        <div className="flex items-center justify-between gap-4 text-brand-700">
                          <span>Dispensed to Patients:</span>
                          <span className="font-semibold">{payload[0].value} units</span>
                        </div>
                        <div className="flex items-center justify-between gap-4 text-emerald-700">
                          <span>Stock Inward Received:</span>
                          <span className="font-semibold">{payload[1]?.value} units</span>
                        </div>
                        <div className="flex items-center justify-between gap-4 text-rose-600">
                          <span>Expired Waste:</span>
                          <span className="font-semibold">{payload[2]?.value} units</span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                wrapperStyle={{ paddingBottom: '12px', fontSize: '12px' }}
              />
              <Area
                type="monotone"
                name="Dispensed Units"
                dataKey="dispensed"
                stroke="#0284c7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorDispensed)"
              />
              <Area
                type="monotone"
                name="Received Stock"
                dataKey="received"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorReceived)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

