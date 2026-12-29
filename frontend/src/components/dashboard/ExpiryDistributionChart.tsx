import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useInventory } from '@/context/InventoryContext';

export const ExpiryDistributionChart: React.FC = () => {
  const { medicines } = useInventory();

  const distribution = useMemo(() => {
    let safe = 0;
    let expiringSoon = 0;
    let critical = 0;
    let expired = 0;

    for (const med of medicines) {
      for (const batch of med.batches) {
        if (batch.daysUntilExpiry <= 0) expired += 1;
        else if (batch.daysUntilExpiry <= 30) critical += 1;
        else if (batch.daysUntilExpiry <= 90) expiringSoon += 1;
        else safe += 1;
      }
    }

    return [
      { name: 'Safe (>90 Days)', value: safe, color: '#10b981' },
      { name: 'Expiring (30-90 Days)', value: expiringSoon, color: '#f59e0b' },
      { name: 'Critical (<30 Days)', value: critical, color: '#f97316' },
      { name: 'Expired', value: expired, color: '#ef4444' },
    ];
  }, [medicines]);

  const totalBatches = distribution.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div>
          <CardTitle>Batch Expiry Risk Breakdown</CardTitle>
          <CardDescription>Live inventory grouped by shelf-life urgency</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distribution.filter((d) => d.value > 0)}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {distribution
                  .filter((d) => d.value > 0)
                  .map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={1} stroke="#ffffff" />
                  ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length && totalBatches > 0) {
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
          {distribution.map((item) => (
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
