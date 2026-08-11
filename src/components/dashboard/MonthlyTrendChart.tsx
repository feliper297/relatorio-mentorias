'use client'

import { useState } from 'react'
import { Bar, CartesianGrid, ComposedChart, Legend, Line, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import { getMonthlyTrend } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

type Aba = 'linhas' | 'barras'

export default function MonthlyTrendChart({ mentores }: { mentores: Mentor[] }) {
  const metaTotal = mentores.reduce((soma, mentor) => {
    const agosto = mentor.meses.find(m => m.mes === 'Agosto')
    return soma + (agosto?.metaAgregadoOverride ?? mentor.metaMensal)
  }, 0)
  const agostoParcial = mentores.reduce((soma, mentor) => {
    const agosto = mentor.meses.find(m => m.mes === 'Agosto')
    const parcial = agosto ? agosto.semanas.reduce((s: number, v) => s + (v ?? 0), 0) : 0
    return soma + parcial
  }, 0)
  const data = getMonthlyTrend(mentores).map(d =>
    d.mes === 'Agosto' ? { ...d, sessoes: agostoParcial, meta: d.meta ?? metaTotal } : d
  )
  const [aba, setAba] = useState<Aba>('barras')

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-700">Sessões realizadas por mês</h2>
        <div className="flex gap-1 rounded-lg border border-gray-200 p-0.5">
          <button
            type="button"
            onClick={() => setAba('barras')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              aba === 'barras' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Barras
          </button>
          <button
            type="button"
            onClick={() => setAba('linhas')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              aba === 'linhas' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Linhas
          </button>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
          <Tooltip />
          <Legend />
          {aba === 'barras' ? (
            <Bar dataKey="sessoes" name="Sessões realizadas" fill="#2563eb" radius={[4, 4, 0, 0]}>
              <LabelList dataKey="sessoes" position="top" style={{ fontSize: 12, fill: '#374151' }} />
            </Bar>
          ) : (
            <Line
              type="monotone"
              dataKey="sessoes"
              name="Sessões realizadas"
              stroke="#2563eb"
              strokeWidth={2}
              dot
              connectNulls
            >
              <LabelList dataKey="sessoes" position="top" style={{ fontSize: 12, fill: '#374151' }} />
            </Line>
          )}
          <Line
            type="monotone"
            dataKey="meta"
            name="Meta total do mês"
            stroke="#f59e0b"
            strokeWidth={2}
            dot
            connectNulls
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  )
}
