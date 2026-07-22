'use client'

import { Bar, CartesianGrid, Cell, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import { getMonthlyTrend } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

export default function MonthlyTrendChart({ mentores }: { mentores: Mentor[] }) {
  const data = getMonthlyTrend(mentores)

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-700">Sessões realizadas por mês</h2>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="sessoes" name="Sessões realizadas" radius={[4, 4, 0, 0]}>
            {data.map(point => (
              <Cell key={point.mes} fill={point.meta === null ? '#d1d5db' : '#2563eb'} />
            ))}
          </Bar>
          <Line
            type="monotone"
            dataKey="meta"
            name="Meta total do mês"
            stroke="#f59e0b"
            strokeWidth={2}
            dot
            connectNulls={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  )
}
