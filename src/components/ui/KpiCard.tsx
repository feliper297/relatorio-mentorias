import type { ReactNode } from 'react'
import Card from './Card'

type KpiCardProps = {
  label: string
  value: string
  sublabel?: string
  icon?: ReactNode
}

export default function KpiCard({ label, value, sublabel, icon }: KpiCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">{label}</div>
        {icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">{icon}</div>
        )}
      </div>
      <div className="mt-1 text-3xl font-semibold text-gray-900">{value}</div>
      {sublabel && <div className="mt-1 text-xs text-gray-400">{sublabel}</div>}
    </Card>
  )
}
