import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { mockExpiryRiskDistribution } from '@/data/mockData';

export const ExpiryDistributionChart: React.FC = () => {
  const totalBatches = mockExpiryRiskDistribution.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div>
          <CardTitle>Batch Expiry Risk Breakdown</CardTitle>
          <CardDescription>Active inventory grouped by shelf-life urgency</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockExpiryRiskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {mockExpiryRiskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={1} stroke="#ffffff" />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    const percent = Math.round((data.value / totalBatches) * 100);
                    return (
                      <div className="rounded-lg border border-navy-100 bg-white p-2.5 shadow-dropdown text-xs">
                        <div className="font-semibold text-navy-900">{data.name}</div>
                        <div className="text-navy-500 mt-0.5">
                          {data.value} batches ({percent}%)
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-2 w-full pt-2 border-t border-navy-100">
          {mockExpiryRiskDistribution.map((item) => (
            <div key={item.name} className="flex items-center gap-2 text-xs">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="truncate text-navy-600 font-medium">{item.name}</span>
              <span className="ml-auto font-semibold text-navy-900">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

