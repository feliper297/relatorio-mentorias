import KpiCard from '@/components/ui/KpiCard'
import { getOverview } from '@/lib/mentorias'
import { formatPercent } from '@/lib/format'
import type { Mentor } from '@/types/mentoria'

function IconCalendarCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  )
}

function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function IconUserCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="m16 11 2 2 4-4" />
    </svg>
  )
}

function IconTarget() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}

export default function OverviewCards({ mentores }: { mentores: Mentor[] }) {
  const { totalSessoes, mentoresAtivos, mentoradosAtendidos, taxaAtingimento } = getOverview(mentores)

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        label="Sessões realizadas"
        value={String(totalSessoes)}
        sublabel="Total no período (Mar–Jul)"
        icon={<IconCalendarCheck />}
      />
      <KpiCard label="Mentores ativos" value={String(mentoresAtivos)} icon={<IconUsers />} />
      <KpiCard label="Mentorados atendidos" value={String(mentoradosAtendidos)} icon={<IconUserCheck />} />
      <KpiCard
        label="Taxa de atingimento de meta"
        value={formatPercent(taxaAtingimento)}
        sublabel="Meses fechados"
        icon={<IconTarget />}
      />
    </div>
  )
}
