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

function renderValueLabel({ cx, cy, midAngle, outerRadius, value }: any) {
  const RADIAN = Math.PI / 180
  const radius = outerRadius + 18
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs font-medium fill-gray-700">
      {value}
    </text>
  )
}

export default function GoalAdherenceChart({ mentores }: { mentores: Mentor[] }) {
  const data = getGoalAdherence(mentores)

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-700">Aderência à meta (mentor × mês)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart margin={{ top: 30, right: 40, bottom: 30, left: 40 }}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="status"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={2}
            label={renderValueLabel}
            labelLine={false}
          >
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
