import type { GoalStatus } from '@/lib/mentorias'

const STATUS_LABEL: Record<GoalStatus, string> = {
  atingiu: 'Atingiu meta',
  nao_atingiu: 'Não atingiu',
  em_andamento: 'Em andamento',
}

const STATUS_CLASSES: Record<GoalStatus, string> = {
  atingiu: 'bg-green-50 text-green-700 border-green-200',
  nao_atingiu: 'bg-red-50 text-red-700 border-red-200',
  em_andamento: 'bg-gray-100 text-gray-600 border-gray-200',
}

export default function StatusBadge({ status }: { status: GoalStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_CLASSES[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  )
}
