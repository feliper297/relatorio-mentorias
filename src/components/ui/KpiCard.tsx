import Card from './Card'

type KpiCardProps = {
  label: string
  value: string
  sublabel?: string
}

export default function KpiCard({ label, value, sublabel }: KpiCardProps) {
  return (
    <Card className="p-5">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 text-3xl font-semibold text-gray-900">{value}</div>
      {sublabel && <div className="mt-1 text-xs text-gray-400">{sublabel}</div>}
    </Card>
  )
}
