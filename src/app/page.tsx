import { getMentores } from '@/lib/mentorias'
import OverviewCards from '@/components/dashboard/OverviewCards'
import MonthlyTrendChart from '@/components/dashboard/MonthlyTrendChart'
import MentorRankingChart from '@/components/dashboard/MentorRankingChart'
import GoalAdherenceChart from '@/components/dashboard/GoalAdherenceChart'
import MentoriasTable from '@/components/dashboard/MentoriasTable'
import InactiveMentorsAlert from '@/components/dashboard/InactiveMentorsAlert'
import EvolucaoMentoradosTable from '@/components/dashboard/EvolucaoMentoradosTable'

export default function DashboardPage() {
  const mentores = getMentores()

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold text-gray-900">Relatório de Mentorias</h1>
      <p className="mt-1 text-sm text-gray-500">Acompanhamento de sessões realizadas vs. meta, por mentor.</p>

      <div className="mt-6">
        <OverviewCards mentores={mentores} />
      </div>

      <div className="mt-6">
        <InactiveMentorsAlert mentores={mentores} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MonthlyTrendChart mentores={mentores} />
        </div>
        <GoalAdherenceChart mentores={mentores} />
      </div>

      <div className="mt-6">
        <MentorRankingChart mentores={mentores} />
      </div>

      <div className="mt-6">
        <MentoriasTable mentores={mentores} />
      </div>

      <div className="mt-6">
        <EvolucaoMentoradosTable />
      </div>
    </main>
  )
}
