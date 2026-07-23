'use client'

import { Fragment, useMemo, useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import SearchInput from '@/components/ui/SearchInput'
import { MESES_EVOLUCAO_MENTORADOS, getEvolucaoMentorados } from '@/lib/mentorias'
import type { MesAdesao } from '@/types/mentoria'

type StatusFiltro = 'todos' | 'atingiu' | 'nao_atingiu'

const STATUS_OPTIONS: { label: string; value: StatusFiltro }[] = [
  { label: 'Todos os status', value: 'todos' },
  { label: 'Atingiu meta', value: 'atingiu' },
  { label: 'Não atingiu', value: 'nao_atingiu' },
]

const MES_OPTIONS = [{ label: 'Todos os meses', value: 'todos' }, ...MESES_EVOLUCAO_MENTORADOS.map(m => ({ label: m, value: m }))]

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
]

function formatAdesao(value: number): string {
  return Number.isInteger(value) ? `${value}%` : `${value.toFixed(2).replace('.', ',')}%`
}

function AdesaoBadge({ mes, meta }: { mes: MesAdesao; meta: number }) {
  if (mes.media === null) {
    return null
  }
  const atingiu = mes.media >= meta
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        atingiu ? 'border-green-200 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-700'
      }`}
    >
      {formatAdesao(mes.media)}
    </span>
  )
}

type Aba = 'tabela' | 'grafico'

export default function EvolucaoMentoradosTable() {
  const evolucao = getEvolucaoMentorados()
  const mentoradoOptions = useMemo(
    () => [{ label: 'Todos os mentorados', value: 'todos' }, ...evolucao.map(m => ({ label: m.nome, value: m.nome }))],
    [evolucao]
  )

  const [aba, setAba] = useState<Aba>('tabela')
  const [busca, setBusca] = useState('')
  const [mentoradoFiltro, setMentoradoFiltro] = useState('todos')
  const [mesFiltro, setMesFiltro] = useState('todos')
  const [statusFiltro, setStatusFiltro] = useState<StatusFiltro>('todos')
  const [expandido, setExpandido] = useState<string | null>(null)

  const filtrados = useMemo(
    () =>
      evolucao.filter(mentorado => {
        if (mentoradoFiltro !== 'todos' && mentorado.nome !== mentoradoFiltro) return false
        if (busca && !mentorado.nome.toLowerCase().includes(busca.toLowerCase())) return false
        if (statusFiltro !== 'todos') {
          const valor =
            mesFiltro === 'todos' ? mentorado.mediaTotal : mentorado.meses.find(m => m.mes === mesFiltro)?.media ?? null
          if (valor === null) return false
          const atingiu = valor >= mentorado.meta
          if (statusFiltro === 'atingiu' && !atingiu) return false
          if (statusFiltro === 'nao_atingiu' && atingiu) return false
        }
        return true
      }),
    [evolucao, mentoradoFiltro, busca, mesFiltro, statusFiltro]
  )

  const mediasPorMes = useMemo(
    () =>
      MESES_EVOLUCAO_MENTORADOS.map(mesNome => {
        const valores = filtrados
          .map(mentorado => mentorado.meses.find(m => m.mes === mesNome)?.media)
          .filter((v): v is number => v !== null && v !== undefined)
        if (valores.length === 0) return null
        return valores.reduce((soma, v) => soma + v, 0) / valores.length
      }),
    [filtrados]
  )

  const mediaGeralFiltrados =
    filtrados.length === 0 ? null : filtrados.reduce((soma, m) => soma + m.mediaTotal, 0) / filtrados.length

  const chartData = MESES_EVOLUCAO_MENTORADOS.map(mesNome => {
    const ponto: Record<string, number | string | null> = { mes: mesNome }
    for (const mentorado of filtrados) {
      const mes = mentorado.meses.find(m => m.mes === mesNome)
      ponto[mentorado.nome] = mes ? mes.media : null
    }
    return ponto
  })

  return (
    <Card className="p-5">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-700">Evolução dos mentorados na visão dos mentores</h2>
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
      <p className="mb-4 text-xs text-gray-400">Adesão mensal (% de semanas com mentoria realizada) por mentorado</p>

      <div className="mb-4 flex flex-wrap items-end gap-3">
        <SearchInput value={busca} onChange={setBusca} placeholder="Buscar mentorado..." />
        <Select label="Mentorado" value={mentoradoFiltro} onChange={setMentoradoFiltro} options={mentoradoOptions} />
        <Select label="Mês" value={mesFiltro} onChange={setMesFiltro} options={MES_OPTIONS} />
        <Select
          label="Status"
          value={statusFiltro}
          onChange={v => setStatusFiltro(v as StatusFiltro)}
          options={STATUS_OPTIONS}
        />
      </div>

      {aba === 'tabela' ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2 pr-4 font-medium">Mentorado</th>
                <th className="py-2 pr-4 font-medium">Meta</th>
                {MESES_EVOLUCAO_MENTORADOS.map(mes => (
                  <th key={mes} className="py-2 pr-4 font-medium">
                    {mes}
                  </th>
                ))}
                <th className="py-2 pr-4 font-medium">Média total</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map(mentorado => {
                const isExpandido = expandido === mentorado.nome
                return (
                  <Fragment key={mentorado.nome}>
                    <tr
                      onClick={() => setExpandido(isExpandido ? null : mentorado.nome)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setExpandido(isExpandido ? null : mentorado.nome)
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-expanded={isExpandido}
                      className="cursor-pointer border-b border-gray-100 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                    >
                      <td className="py-2 pr-4 text-gray-900">{mentorado.nome}</td>
                      <td className="py-2 pr-4 text-gray-600">{mentorado.meta}%</td>
                      {MESES_EVOLUCAO_MENTORADOS.map(mesNome => {
                        const mes = mentorado.meses.find(m => m.mes === mesNome)
                        return (
                          <td key={mesNome} className="py-2 pr-4">
                            {mes ? <AdesaoBadge mes={mes} meta={mentorado.meta} /> : '—'}
                          </td>
                        )
                      })}
                      <td
                        className={`py-2 pr-4 font-medium ${
                          mentorado.mediaTotal >= mentorado.meta ? 'text-green-700' : 'text-red-700'
                        }`}
                      >
                        {formatAdesao(mentorado.mediaTotal)}
                      </td>
                    </tr>
                    {isExpandido && (
                      <tr className="border-b border-gray-100 bg-gray-50">
                        <td colSpan={7} className="py-3 pr-4">
                          <p className="mb-2 text-xs font-medium text-gray-600">
                            O mentorado evoluiu de forma clara com relação aos pontos discutidos nas semanas anteriores?
                          </p>
                          <div className="flex gap-6 text-xs text-gray-600">
                            <span>
                              Sim: <span className="font-semibold text-gray-900">{mentorado.evolucaoClara?.sim ?? '—'}</span>
                            </span>
                            <span>
                              Não: <span className="font-semibold text-gray-900">{mentorado.evolucaoClara?.nao ?? '—'}</span>
                            </span>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
            {filtrados.length > 0 && (
              <tfoot>
                <tr className="border-t-2 border-gray-200">
                  <td className="py-2 pr-4 font-semibold text-gray-700">Média geral</td>
                  <td className="py-2 pr-4" />
                  {mediasPorMes.map((media, i) => (
                    <td key={MESES_EVOLUCAO_MENTORADOS[i]} className="py-2 pr-4">
                      {media === null ? (
                        <span className="text-xs text-gray-400">—</span>
                      ) : (
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            media >= 80 ? 'border-green-200 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-700'
                          }`}
                        >
                          {formatAdesao(media)}
                        </span>
                      )}
                    </td>
                  ))}
                  <td
                    className={`py-2 pr-4 font-semibold ${
                      mediaGeralFiltrados !== null && mediaGeralFiltrados >= 80 ? 'text-green-700' : 'text-red-700'
                    }`}
                  >
                    {mediaGeralFiltrados !== null && formatAdesao(mediaGeralFiltrados)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
          {filtrados.length === 0 && (
            <p className="py-6 text-center text-sm text-gray-400">Nenhum mentorado encontrado para os filtros selecionados.</p>
          )}
        </div>
      ) : filtrados.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-400">Nenhum mentorado encontrado para os filtros selecionados.</p>
      ) : (
        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <Tooltip formatter={(value: number | string) => (typeof value === 'number' ? `${value}%` : value)} />
            <Legend />
            {filtrados.map(mentorado => (
              <Line
                key={mentorado.nome}
                type="monotone"
                dataKey={mentorado.nome}
                stroke={CORES_LINHA[evolucao.indexOf(mentorado) % CORES_LINHA.length]}
                strokeWidth={2}
                dot
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
