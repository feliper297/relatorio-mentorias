# Dashboard de Metas de Mentoria — Design

Data: 2026-07-22
Status: Aprovado pelo usuário (brainstorming), aguardando plano de implementação

## Contexto

Projeto novo e independente (não faz parte do repositório Yby-front). Objetivo: visualizar
em um dashboard web o cumprimento de metas de sessões de mentoria por mentor, com base nos
dados reais já existentes em planilha (`Métricas Mentorias - Qtde Mentorias.csv`).

A planilha real contém, por mentor: quantidade de mentorados, meta mensal de sessões, e o
número de sessões realizadas por semana (S01–S04) em cada mês de Março a Julho, com total
mensal e total geral. **Não existem** no dado real: nome do mentorado, data exata da sessão,
duração, tópicos abordados, nota/feedback ou status por sessão — por isso o dashboard foi
desenhado em torno do que existe de fato (cumprimento de meta), em vez de forçar métricas
que os dados não sustentam.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Recharts (gráficos)
- Sem backend — dados vêm de `data/mentorias.json`, gerado a partir do CSV real
- Projeto standalone em `C:\Users\Alinqueson\Relatorio-mentorias` (fora do Yby-front)

## Modelo de dados (`data/mentorias.json`)

```ts
type MesData = {
  mes: 'Março' | 'Abril' | 'Maio' | 'Junho' | 'Julho'
  semanas: (number | null)[]   // S01–S04, null = sem sessão registrada
  total: number | null         // null = mês em andamento / sem dados fechados
}

type Mentor = {
  id: string
  nome: string
  qtdeMentorados: number
  metaMensal: number           // meta de sessões por mês
  meses: MesData[]
  totalGeral: number
}
```

Julho é tratado como mês em andamento (dados parciais na planilha de origem), nunca como
"meta não atingida" — evita falso negativo enquanto o mês não fecha.

## Métricas derivadas (`lib/mentorias.ts`, funções puras)

- **Total de sessões realizadas**: soma de `total` de todos os meses fechados, todos os mentores
- **Mentores ativos**: contagem de mentores
- **Mentorados atendidos**: soma de `qtdeMentorados`
- **Taxa de atingimento de meta**: % de combinações mentor×mês (meses fechados) em que
  `total >= metaMensal`
- **Ranking de mentores**: ordenação por `totalGeral` desc
- **Linha de tendência mensal**: soma de `total` por mês (todos os mentores) + soma das
  `metaMensal` dos mentores ativos naquele mês (linha de referência)

## Páginas e componentes

Página única (`app/page.tsx`) com:

1. **OverviewCards** — 4 KPI cards: Total de sessões, Mentores ativos, Mentorados atendidos,
   Taxa de atingimento de meta
2. **MonthlyTrendChart** — barras (sessões realizadas por mês) + linha (meta total do mês)
3. **MentorRankingChart** — barra horizontal, `totalGeral` por mentor, ordenado desc
4. **GoalAdherenceChart** — donut: % de meses "atingiu meta" vs "não atingiu" vs "em andamento"
   (agregado de todos os mentores/meses)
5. **MentoriasTable** — uma linha por mentor × mês (50 linhas: 10 mentores × 5 meses),
   expansível para ver o breakdown semanal (S01–S04). Filtros: mentor, mês, status
   (Atingiu/Não atingiu/Em andamento). Busca por nome do mentor.

Componentes de UI reutilizáveis (`components/ui/`): `Card`, `KpiCard`, `Select`,
`SearchInput`, `StatusBadge`.

## Estrutura de pastas

```
Relatorio-mentorias/
├── data/
│   └── mentorias.json
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── OverviewCards.tsx
│   │   │   ├── MonthlyTrendChart.tsx
│   │   │   ├── MentorRankingChart.tsx
│   │   │   ├── GoalAdherenceChart.tsx
│   │   │   └── MentoriasTable.tsx
│   │   └── ui/
│   │       ├── Card.tsx
│   │       ├── KpiCard.tsx
│   │       ├── Select.tsx
│   │       ├── SearchInput.tsx
│   │       └── StatusBadge.tsx
│   ├── lib/
│   │   ├── mentorias.ts
│   │   └── format.ts
│   └── types/
│       └── mentoria.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## Responsividade

- Cards de visão geral: grid 4 colunas (desktop) → 2 (tablet) → 1 (mobile)
- Gráficos: empilham verticalmente abaixo de ~768px
- Tabela: scroll horizontal em telas estreitas, sem quebra de layout

## Fora de escopo (por falta de dado real)

- Duração média de sessão
- Tópicos abordados
- Nota/feedback de sessão
- Nome do mentorado individual
- Data exata da sessão (apenas semana dentro do mês)

Esses campos poderão ser adicionados ao modelo de dados no futuro, se a fonte real passar
a registrá-los — a estrutura em `types/mentoria.ts` deve deixar isso fácil de estender sem
quebrar o que já existe.

## Testes

Sem suíte de testes obrigatória para este projeto (dashboard de visualização simples,
dados estáticos). As funções de agregação em `lib/mentorias.ts` são puras e podem ganhar
testes unitários depois, se o usuário quiser.
