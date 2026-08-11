'use client'

import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import { getMentorRanking } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

export default function MentorRankingChart({ mentores }: { mentores: Mentor[] }) {
  const data = getMentorRanking(mentores)
  const height = Math.max(240, data.length * 36)

  return (
    <Card className="p-5">
      <h2 className="text-sm font-semibold text-gray-700">Ranking de mentores (total geral de sessões)</h2>
      <p className="mb-4 text-xs text-gray-400">Inclui sessões parciais do mês em andamento (Julho)</p>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} layout="vertical" margin={{ left: 24, right: 24 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 12 }} allowDecimals={false} domain={[0, 'dataMax + 4']} />
          <YAxis type="category" dataKey="nome" tick={{ fontSize: 12 }} width={90} />
          <Tooltip />
          <Bar dataKey="totalGeral" name="Sessões" fill="#2563eb" radius={[0, 4, 4, 0]}>
            <LabelList dataKey="totalGeral" position="right" style={{ fontSize: 12, fill: '#374151' }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
