import KpiCard from '@/components/ui/KpiCard'
import { getOverview } from '@/lib/mentorias'
import { formatPercent } from '@/lib/format'
import type { Mentor } from '@/types/mentoria'

export default function OverviewCards({ mentores }: { mentores: Mentor[] }) {
  const { totalSessoes, mentoresAtivos, mentoradosAtendidos, taxaAtingimento } = getOverview(mentores)

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard label="Sessões realizadas" value={String(totalSessoes)} sublabel="Total no período (Mar–Jul)" />
      <KpiCard label="Mentores ativos" value={String(mentoresAtivos)} />
      <KpiCard label="Mentorados atendidos" value={String(mentoradosAtendidos)} />
      <KpiCard
        label="Taxa de atingimento de meta"
        value={formatPercent(taxaAtingimento)}
        sublabel="Meses fechados"
      />
    </div>
  )
}
