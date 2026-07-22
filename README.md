# Dashboard de Metas de Mentoria

Visualização do cumprimento de metas de sessões de mentoria por mentor, com base em dados reais de março a julho.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Recharts
- Vitest

## Dados

Os dados em `data/mentorias.json` foram gerados a partir da planilha `Métricas Mentorias - Qtde Mentorias.csv`. São 10 mentores com sessões semanais (S01–S04) por mês. Julho está em andamento (dados parciais).

## Desenvolvimento

```bash
npm install
npm run dev       # http://localhost:3000
npm test          # testes unitários da camada de agregação
npm run build     # build de produção
```

## Widgets

| Widget | Descrição |
|--------|-----------|
| **Overview Cards** | Total de sessões, mentores ativos, mentorados atendidos, taxa de atingimento de meta |
| **Monthly Trend** | Barras por mês (sessões realizadas) + linha de meta agregada |
| **Mentor Ranking** | Ranking de mentores por total geral de sessões |
| **Goal Adherence** | Donut: proporção de meses em que a meta foi atingida, não atingida ou está em andamento |
| **Tabela de Detalhes** | 10 mentores × 5 meses, expansível por semana, com filtros por mentor/mês/status |

## Observações sobre os dados

- `totalGeral` de cada mentor inclui sessões parciais do mês em andamento (Julho), mesmo com `mes.total = null` nesse mês
- Os cards de Overview e a linha de tendência mensal somam apenas meses fechados (`mes.total !== null`)
- Julho nunca é marcado como "não atingiu meta" — fica em andamento até o mês fechar
