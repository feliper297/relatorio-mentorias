'use client'

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import Card from '@/components/ui/Card'
import { getGoalAdherence } from '@/lib/mentorias'
import type { GoalStatus } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

const COLORS: Record<GoalStatus, string> = {
  atingiu: '#16a34a',
  nao_atingiu: '#dc2626',
  em_andamento: '#9ca3af',
}

export default function GoalAdherenceChart({ mentores }: { mentores: Mentor[] }) {
  const data = getGoalAdherence(mentores)

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-700">Aderência à meta (mentor × mês)</h2>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="status" innerRadius={60} outerRadius={90} paddingAngle={2}>
            {data.map(entry => (
              <Cell key={entry.statusKey} fill={COLORS[entry.statusKey]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
