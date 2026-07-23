'use client'

import { Fragment, useMemo, useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import SearchInput from '@/components/ui/SearchInput'
import { MESES, getStatus, getTableRows } from '@/lib/mentorias'
import type { GoalStatus } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

const STATUS_OPTIONS: { label: string; value: GoalStatus | 'todos' }[] = [
  { label: 'Todos os status', value: 'todos' },
  { label: 'Atingiu meta', value: 'atingiu' },
  { label: 'Não atingiu', value: 'nao_atingiu' },
  { label: 'Em andamento', value: 'em_andamento' },
]

const CORES_LINHA = [
  '#2563eb',
  '#dc2626',
  '#16a34a',
  '#d97706',
  '#7c3aed',
  '#0891b2',
  '#db2777',
  '#65a30d',
  '#4b5563',
  '#0d9488',
]

function SessoesBadge({ status, valor, semanas }: { status: GoalStatus; valor: number | null; semanas: (number | null)[] }) {
  if (status === 'em_andamento') {
    const parcial = semanas.reduce((soma: number, s) => soma + (s ?? 0), 0)
    return (
      <span className="inline-flex rounded-full border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-500">
        {parcial > 0 ? parcial : '—'}
      </span>
    )
  }
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        status === 'atingiu' ? 'border-green-200 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-700'
      }`}
    >
      {valor}
    </span>
  )
}

type Aba = 'tabela' | 'grafico'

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
  const [aba, setAba] = useState<Aba>('tabela')

  const mentoresFiltrados = mentores.filter(mentor => {
    if (mentorFiltro !== 'todos' && mentor.id !== mentorFiltro) return false
    if (busca && !mentor.nome.toLowerCase().includes(busca.toLowerCase())) return false
    if (statusFiltro !== 'todos') {
      if (mesFiltro !== 'todos') {
        const mes = mentor.meses.find(m => m.mes === mesFiltro)
        if (!mes || getStatus(mes, mentor.metaMensal) !== statusFiltro) return false
      } else {
        const algumMesBate = mentor.meses.some(mes => getStatus(mes, mentor.metaMensal) === statusFiltro)
        if (!algumMesBate) return false
      }
    }
    return true
  })

  const chartData = MESES.map(mesNome => {
    const ponto: Record<string, number | string | null> = { mes: mesNome }
    for (const mentor of mentoresFiltrados) {
      const row = rows.find(r => r.mentorId === mentor.id && r.mes === mesNome)
      if (!row) {
        ponto[mentor.nome] = null
      } else if (row.sessoesRealizadas !== null) {
        ponto[mentor.nome] = row.sessoesRealizadas
      } else {
        // mês em andamento (ex.: Julho): usa o parcial das semanas já lançadas para a linha chegar até o mês atual
        const parcial = row.semanas.reduce((soma: number, s) => soma + (s ?? 0), 0)
        ponto[mentor.nome] = parcial
      }
    }
    return ponto
  })

  return (
    <Card className="p-5">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-700">Detalhamento por mentor e mês</h2>
        <div className="flex gap-1 rounded-lg border border-gray-200 p-0.5">
          <button
            type="button"
            onClick={() => setAba('tabela')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              aba === 'tabela' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Tabela
          </button>
          <button
            type="button"
            onClick={() => setAba('grafico')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              aba === 'grafico' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Gráfico
          </button>
        </div>
      </div>

      <div className="mb-4 mt-3 flex flex-wrap items-end gap-3">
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

      {aba === 'grafico' ? (
        mentoresFiltrados.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-400">Nenhum registro encontrado para os filtros selecionados.</p>
        ) : (
          <ResponsiveContainer width="100%" height={340}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Legend />
              {mentoresFiltrados.map((mentor, i) => (
                <Line
                  key={mentor.id}
                  type="monotone"
                  dataKey={mentor.nome}
                  stroke={CORES_LINHA[i % CORES_LINHA.length]}
                  strokeWidth={2}
                  dot
                  connectNulls
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2 pr-4 font-medium">Mentor</th>
                <th className="py-2 pr-4 font-medium">Mentorados</th>
                <th className="py-2 pr-4 font-medium">Meta</th>
                {MESES.map(mes => (
                  <th key={mes} className="py-2 pr-4 font-medium">
                    {mes}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mentoresFiltrados.map(mentor => {
                const isExpandido = expandido === mentor.id
                return (
                  <Fragment key={mentor.id}>
                    <tr
                      onClick={() => setExpandido(isExpandido ? null : mentor.id)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setExpandido(isExpandido ? null : mentor.id)
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-expanded={isExpandido}
                      className="cursor-pointer border-b border-gray-100 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                    >
                      <td className="py-2 pr-4 text-gray-900">{mentor.nome}</td>
                      <td className="py-2 pr-4 text-gray-600">{mentor.qtdeMentorados}</td>
                      <td className="py-2 pr-4 text-gray-600">{mentor.metaMensal}</td>
                      {mentor.meses.map(mes => (
                        <td key={mes.mes} className="py-2 pr-4">
                          <SessoesBadge status={getStatus(mes, mentor.metaMensal)} valor={mes.total} semanas={mes.semanas} />
                        </td>
                      ))}
                    </tr>
                    {isExpandido && (
                      <tr className="border-b border-gray-100 bg-gray-50">
                        <td colSpan={3 + MESES.length} className="py-3 pr-4 text-xs text-gray-500">
                          <div className="flex flex-col gap-2">
                            {mentor.meses.map(mes => (
                              <div key={mes.mes}>
                                <span className="font-semibold text-gray-700">{mes.mes}:</span>{' '}
                                <span className="inline-flex flex-wrap gap-x-6 gap-y-1">
                                  {mes.semanas.map((s, i) => (
                                    <span key={i}>
                                      <span className="font-semibold text-gray-700">Semana {i + 1}:</span> {s ?? '—'}
                                    </span>
                                  ))}
                                </span>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
          {mentoresFiltrados.length === 0 && (
            <p className="py-6 text-center text-sm text-gray-400">Nenhum registro encontrado para os filtros selecionados.</p>
          )}
        </div>
      )}
    </Card>
  )
}
