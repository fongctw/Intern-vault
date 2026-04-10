'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { chartColors } from '@/lib/constants';

interface PieChartCardProps {
  title: string;
  description: string;
  data: Array<Record<string, any>>;
  nameKey: string;
  dataKey: string;
}

export function PieChartCard({
  title,
  description,
  data,
  nameKey,
  dataKey,
}: PieChartCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} nameKey={nameKey} dataKey={dataKey} innerRadius={58} outerRadius={92}>
              {data.map((entry, index) => (
                <Cell key={`${entry[nameKey]}-${index}`} fill={chartColors[index % chartColors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
