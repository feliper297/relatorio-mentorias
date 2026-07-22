'use client'

import { Fragment, useMemo, useState } from 'react'
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import SearchInput from '@/components/ui/SearchInput'
import StatusBadge from '@/components/ui/StatusBadge'
import { MESES, getTableRows } from '@/lib/mentorias'
import type { GoalStatus } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

const STATUS_OPTIONS: { label: string; value: GoalStatus | 'todos' }[] = [
  { label: 'Todos os status', value: 'todos' },
  { label: 'Atingiu meta', value: 'atingiu' },
  { label: 'Não atingiu', value: 'nao_atingiu' },
  { label: 'Em andamento', value: 'em_andamento' },
]

export default function MentoriasTable({ mentores }: { mentores: Mentor[] }) {
  const rows = useMemo(() => getTableRows(mentores), [mentores])

  const mentorOptions = useMemo(
    () => [{ label: 'Todos os mentores', value: 'todos' }, ...mentores.map(m => ({ label: m.nome, value: m.id }))],
    [mentores]
  )
  const mesOptions = [{ label: 'Todos os meses', value: 'todos' }, ...MESES.map(m => ({ label: m, value: m }))]

  const [mentorFiltro, setMentorFiltro] = useState('todos')
  const [mesFiltro, setMesFiltro] = useState('todos')
  const [statusFiltro, setStatusFiltro] = useState<GoalStatus | 'todos'>('todos')
  const [busca, setBusca] = useState('')
  const [expandido, setExpandido] = useState<string | null>(null)

  const filtradas = rows.filter(row => {
    if (mentorFiltro !== 'todos' && row.mentorId !== mentorFiltro) return false
    if (mesFiltro !== 'todos' && row.mes !== mesFiltro) return false
    if (statusFiltro !== 'todos' && row.status !== statusFiltro) return false
    if (busca && !row.mentorNome.toLowerCase().includes(busca.toLowerCase())) return false
    return true
  })

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-700">Detalhamento por mentor e mês</h2>

      <div className="mb-4 flex flex-wrap items-end gap-3">
        <SearchInput value={busca} onChange={setBusca} placeholder="Buscar mentor..." />
        <Select label="Mentor" value={mentorFiltro} onChange={setMentorFiltro} options={mentorOptions} />
        <Select label="Mês" value={mesFiltro} onChange={setMesFiltro} options={mesOptions} />
        <Select
          label="Status"
          value={statusFiltro}
          onChange={v => setStatusFiltro(v as GoalStatus | 'todos')}
          options={STATUS_OPTIONS}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
              <th className="py-2 pr-4 font-medium">Mentor</th>
              <th className="py-2 pr-4 font-medium">Mês</th>
              <th className="py-2 pr-4 font-medium">Mentorados</th>
              <th className="py-2 pr-4 font-medium">Sessões</th>
              <th className="py-2 pr-4 font-medium">Meta</th>
              <th className="py-2 pr-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtradas.map(row => {
              const key = `${row.mentorId}-${row.mes}`
              const isExpandida = expandido === key
              return (
                <Fragment key={key}>
                  <tr
                    onClick={() => setExpandido(isExpandida ? null : key)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setExpandido(isExpandida ? null : key)
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-expanded={isExpandida}
                    className="cursor-pointer border-b border-gray-100 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                  >
                    <td className="py-2 pr-4 text-gray-900">{row.mentorNome}</td>
                    <td className="py-2 pr-4 text-gray-600">{row.mes}</td>
                    <td className="py-2 pr-4 text-gray-600">{row.qtdeMentorados}</td>
                    <td className="py-2 pr-4 text-gray-900">{row.sessoesRealizadas ?? '—'}</td>
                    <td className="py-2 pr-4 text-gray-600">{row.metaMensal}</td>
                    <td className="py-2 pr-4">
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                  {isExpandida && (
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <td colSpan={6} className="py-2 pr-4 text-xs text-gray-500">
                        Semanas: {row.semanas.map((s, i) => `S0${i + 1}: ${s ?? '—'}`).join('  ·  ')}
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
        {filtradas.length === 0 && (
          <p className="py-6 text-center text-sm text-gray-400">Nenhum registro encontrado para os filtros selecionados.</p>
        )}
      </div>
    </Card>
  )
}
