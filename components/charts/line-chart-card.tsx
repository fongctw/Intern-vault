'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface LineChartCardProps {
  title: string;
  description: string;
  data: Array<Record<string, any>>;
  dataKey: string;
  xKey: string;
}

export function LineChartCard({ title, description, data, dataKey, xKey }: LineChartCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d7e2e8" />
            <XAxis dataKey={xKey} tick={{ fontSize: 12 }} stroke="#64748b" />
            <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
            <Tooltip />
            <Line type="monotone" dataKey={dataKey} stroke="#245f73" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
