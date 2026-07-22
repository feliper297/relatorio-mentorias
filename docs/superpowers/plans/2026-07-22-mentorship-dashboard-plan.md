# Dashboard de Metas de Mentoria Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone Next.js dashboard that visualizes mentorship-session goal attainment per mentor, from the real spreadsheet data (no mocked/fictional data).

**Architecture:** Static Next.js 14 App Router site with a single dashboard page. Real data lives in `data/mentorias.json` at the project root; a pure-function aggregation layer (`src/lib/mentorias.ts`) derives all metrics (overview KPIs, monthly trend, ranking, goal-adherence breakdown, detail-table rows) from that data. Presentational components (Tailwind CSS) render the derived data; Recharts renders the three charts. No backend, no network calls.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, Recharts, Vitest (for the aggregation library only).

**Spec:** `docs/2026-07-22-mentorship-dashboard-design.md`

**Project root for all paths below:** `C:\Users\Alinqueson\Relatorio-mentorias`

---

### Task 1: Project scaffold

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `next-env.d.ts`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `.eslintrc.json`
- Create: `.gitignore`
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "relatorio-mentorias",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run"
  },
  "dependencies": {
    "next": "^14.2.35",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "recharts": "^2.13.0"
  },
  "devDependencies": {
    "@types/node": "^20.14.0",
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.1",
    "autoprefixer": "^10.4.20",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.35",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.13",
    "typescript": "^5.5.4",
    "vite-tsconfig-paths": "^5.0.1",
    "vitest": "^2.1.1"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.mjs`**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {}

export default nextConfig
```

- [ ] **Step 4: Create `next-env.d.ts`**

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

- [ ] **Step 5: Create `tailwind.config.ts`**

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}

export default config
```

- [ ] **Step 6: Create `postcss.config.mjs`**

```js
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

export default config
```

- [ ] **Step 7: Create `.eslintrc.json`**

```json
{
  "extends": "next/core-web-vitals"
}
```

- [ ] **Step 8: Create `.gitignore`**

```
node_modules
.next
out
.env*.local
*.log
.DS_Store
```

- [ ] **Step 9: Create `src/app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

- [ ] **Step 10: Create `src/app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dashboard de Mentorias',
  description: 'Acompanhamento de metas de sessões de mentoria por mentor',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
```

- [ ] **Step 11: Create placeholder `src/app/page.tsx`** (replaced with the real dashboard in Task 8)

```tsx
export default function DashboardPage() {
  return <main className="p-8 text-gray-500">Carregando dashboard…</main>
}
```

- [ ] **Step 12: Install dependencies**

Run: `npm install`
Expected: exits 0, creates `node_modules/` and `package-lock.json`

- [ ] **Step 13: Verify the project builds**

Run: `npm run build`
Expected: `✓ Compiled successfully` and a `.next/` folder is created, exit code 0

- [ ] **Step 14: Initialize git and commit**

```bash
git init
git add package.json tsconfig.json next.config.mjs next-env.d.ts tailwind.config.ts postcss.config.mjs .eslintrc.json .gitignore src/app/globals.css src/app/layout.tsx src/app/page.tsx package-lock.json
git commit -m "chore: scaffold Next.js + Tailwind project"
```

---

### Task 2: Data model and real dataset

**Files:**
- Create: `src/types/mentoria.ts`
- Create: `data/mentorias.json`

- [ ] **Step 1: Create `src/types/mentoria.ts`**

```ts
export type MesNome = 'Março' | 'Abril' | 'Maio' | 'Junho' | 'Julho'

export type MesData = {
  mes: MesNome
  semanas: (number | null)[] // [S01, S02, S03, S04]
  total: number | null // null = mês em andamento / total não fechado
}

export type Mentor = {
  id: string
  nome: string
  qtdeMentorados: number
  metaMensal: number
  meses: MesData[]
  totalGeral: number
}
```

- [ ] **Step 2: Create `data/mentorias.json`** with the real data transcribed from `Métricas Mentorias - Qtde Mentorias.csv`

```json
[
  {
    "id": "alejandro",
    "nome": "Alejandro",
    "qtdeMentorados": 2,
    "metaMensal": 4,
    "meses": [
      { "mes": "Março", "semanas": [null, null, null, 2], "total": 2 },
      { "mes": "Abril", "semanas": [null, null, null, null], "total": 0 },
      { "mes": "Maio", "semanas": [null, 2, null, 2], "total": 4 },
      { "mes": "Junho", "semanas": [null, null, 2, 2], "total": 4 },
      { "mes": "Julho", "semanas": [null, null, null, null], "total": null }
    ],
    "totalGeral": 10
  },
  {
    "id": "alexandre",
    "nome": "Alexandre",
    "qtdeMentorados": 4,
    "metaMensal": 8,
    "meses": [
      { "mes": "Março", "semanas": [null, null, null, 2], "total": 2 },
      { "mes": "Abril", "semanas": [null, null, null, null], "total": 0 },
      { "mes": "Maio", "semanas": [null, 3, null, 4], "total": 7 },
      { "mes": "Junho", "semanas": [null, null, 4, 4], "total": 8 },
      { "mes": "Julho", "semanas": [null, 4, null, null], "total": null }
    ],
    "totalGeral": 21
  },
  {
    "id": "caio",
    "nome": "Caio",
    "qtdeMentorados": 2,
    "metaMensal": 4,
    "meses": [
      { "mes": "Março", "semanas": [null, null, null, 3], "total": 3 },
      { "mes": "Abril", "semanas": [2, 1, 1, 1], "total": 5 },
      { "mes": "Maio", "semanas": [2, 1, 2, 1], "total": 6 },
      { "mes": "Junho", "semanas": [2, null, null, null], "total": 2 },
      { "mes": "Julho", "semanas": [null, null, null, null], "total": null }
    ],
    "totalGeral": 16
  },
  {
    "id": "daniel",
    "nome": "Daniel",
    "qtdeMentorados": 3,
    "metaMensal": 6,
    "meses": [
      { "mes": "Março", "semanas": [null, null, null, null], "total": 0 },
      { "mes": "Abril", "semanas": [2, null, null, null], "total": 2 },
      { "mes": "Maio", "semanas": [null, null, 2, null], "total": 2 },
      { "mes": "Junho", "semanas": [null, null, 3, 3], "total": 6 },
      { "mes": "Julho", "semanas": [null, null, null, null], "total": null }
    ],
    "totalGeral": 10
  },
  {
    "id": "davi",
    "nome": "Davi",
    "qtdeMentorados": 3,
    "metaMensal": 6,
    "meses": [
      { "mes": "Março", "semanas": [null, null, null, 3], "total": 3 },
      { "mes": "Abril", "semanas": [null, 3, 1, 3], "total": 7 },
      { "mes": "Maio", "semanas": [3, null, 3, null], "total": 6 },
      { "mes": "Junho", "semanas": [null, null, 3, 3], "total": 6 },
      { "mes": "Julho", "semanas": [3, null, null, null], "total": null }
    ],
    "totalGeral": 25
  },
  {
    "id": "guilherme",
    "nome": "Guilherme",
    "qtdeMentorados": 2,
    "metaMensal": 4,
    "meses": [
      { "mes": "Março", "semanas": [null, null, null, 2], "total": 2 },
      { "mes": "Abril", "semanas": [2, null, 2, null], "total": 4 },
      { "mes": "Maio", "semanas": [2, null, 2, null], "total": 4 },
      { "mes": "Junho", "semanas": [2, null, 1, 2], "total": 5 },
      { "mes": "Julho", "semanas": [null, 2, null, null], "total": null }
    ],
    "totalGeral": 17
  },
  {
    "id": "joao",
    "nome": "João",
    "qtdeMentorados": 2,
    "metaMensal": 4,
    "meses": [
      { "mes": "Março", "semanas": [null, 2, null, 2], "total": 4 },
      { "mes": "Abril", "semanas": [2, null, null, 2], "total": 4 },
      { "mes": "Maio", "semanas": [2, null, 2, null], "total": 4 },
      { "mes": "Junho", "semanas": [null, null, null, null], "total": 0 },
      { "mes": "Julho", "semanas": [null, 2, null, null], "total": null }
    ],
    "totalGeral": 14
  },
  {
    "id": "matheus",
    "nome": "Matheus",
    "qtdeMentorados": 3,
    "metaMensal": 6,
    "meses": [
      { "mes": "Março", "semanas": [3, null, 2, 1], "total": 6 },
      { "mes": "Abril", "semanas": [2, 1, null, 2], "total": 5 },
      { "mes": "Maio", "semanas": [1, 2, null, 2], "total": 5 },
      { "mes": "Junho", "semanas": [null, null, null, 2], "total": 2 },
      { "mes": "Julho", "semanas": [1, null, null, null], "total": null }
    ],
    "totalGeral": 19
  },
  {
    "id": "morvan",
    "nome": "Morvan",
    "qtdeMentorados": 3,
    "metaMensal": 6,
    "meses": [
      { "mes": "Março", "semanas": [null, 3, null, 3], "total": 6 },
      { "mes": "Abril", "semanas": [null, 3, null, 3], "total": 6 },
      { "mes": "Maio", "semanas": [null, null, 3, 3], "total": 6 },
      { "mes": "Junho", "semanas": [null, null, null, 3], "total": 3 },
      { "mes": "Julho", "semanas": [null, null, null, null], "total": null }
    ],
    "totalGeral": 21
  },
  {
    "id": "tonny",
    "nome": "Tonny",
    "qtdeMentorados": 2,
    "metaMensal": 4,
    "meses": [
      { "mes": "Março", "semanas": [2, null, null, 2], "total": 4 },
      { "mes": "Abril", "semanas": [2, null, 2, null], "total": 4 },
      { "mes": "Maio", "semanas": [2, null, null, 2], "total": 4 },
      { "mes": "Junho", "semanas": [null, null, null, 2], "total": 2 },
      { "mes": "Julho", "semanas": [null, null, null, null], "total": null }
    ],
    "totalGeral": 14
  }
]
```

- [ ] **Step 3: Commit**

```bash
git add src/types/mentoria.ts data/mentorias.json
git commit -m "feat: add mentorship data model and real dataset"
```

---

### Task 3: Aggregation library (TDD)

**Files:**
- Create: `vitest.config.ts`
- Create: `src/lib/format.ts`
- Create: `src/lib/mentorias.ts`
- Test: `src/lib/mentorias.test.ts`

- [ ] **Step 1: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: 'node',
  },
})
```

- [ ] **Step 2: Create `src/lib/format.ts`**

```ts
export function formatPercent(value: number): string {
  return `${value}%`
}
```

- [ ] **Step 3: Write the failing test file `src/lib/mentorias.test.ts`**

```ts
import { describe, expect, it } from 'vitest'
import {
  getOverview,
  getMonthlyTrend,
  getMentorRanking,
  getGoalAdherence,
  getTableRows,
  getStatus,
} from './mentorias'
import type { Mentor } from '@/types/mentoria'

const fixture: Mentor[] = [
  {
    id: 'ana',
    nome: 'Ana',
    qtdeMentorados: 2,
    metaMensal: 4,
    totalGeral: 8,
    meses: [
      { mes: 'Março', semanas: [null, null, null, 4], total: 4 },
      { mes: 'Abril', semanas: [null, 1, null, 1], total: 2 },
      { mes: 'Maio', semanas: [null, null, null, null], total: null },
      { mes: 'Junho', semanas: [null, null, null, null], total: null },
      { mes: 'Julho', semanas: [null, null, null, null], total: null },
    ],
  },
  {
    id: 'bruno',
    nome: 'Bruno',
    qtdeMentorados: 1,
    metaMensal: 2,
    totalGeral: 3,
    meses: [
      { mes: 'Março', semanas: [null, null, null, 1], total: 1 },
      { mes: 'Abril', semanas: [null, null, 2, null], total: 2 },
      { mes: 'Maio', semanas: [null, null, null, null], total: null },
      { mes: 'Junho', semanas: [null, null, null, null], total: null },
      { mes: 'Julho', semanas: [null, null, null, null], total: null },
    ],
  },
]

describe('getOverview', () => {
  it('soma sessões apenas dos meses fechados e calcula taxa de meta', () => {
    const result = getOverview(fixture)
    expect(result.totalSessoes).toBe(9) // 4+2+1+2
    expect(result.mentoresAtivos).toBe(2)
    expect(result.mentoradosAtendidos).toBe(3)
    // fechados: Ana Mar(4>=4 atingiu), Ana Abr(2<4 não), Bruno Mar(1<2 não), Bruno Abr(2>=2 atingiu)
    // 2 de 4 fechados = 50%
    expect(result.taxaAtingimento).toBe(50)
  })
})

describe('getStatus', () => {
  it('retorna em_andamento quando total é null', () => {
    expect(getStatus({ total: null }, 4)).toBe('em_andamento')
  })

  it('retorna atingiu quando total >= meta', () => {
    expect(getStatus({ total: 4 }, 4)).toBe('atingiu')
  })

  it('retorna nao_atingiu quando total < meta', () => {
    expect(getStatus({ total: 2 }, 4)).toBe('nao_atingiu')
  })
})

describe('getMonthlyTrend', () => {
  it('soma sessões por mês e a meta total dos mentores com dado fechado', () => {
    const trend = getMonthlyTrend(fixture)
    const marco = trend.find(t => t.mes === 'Março')!
    expect(marco.sessoes).toBe(5) // 4+1
    expect(marco.meta).toBe(6) // 4+2
    const maio = trend.find(t => t.mes === 'Maio')!
    expect(maio.sessoes).toBe(0)
    expect(maio.meta).toBeNull()
  })
})

describe('getMentorRanking', () => {
  it('ordena mentores por totalGeral decrescente', () => {
    const ranking = getMentorRanking(fixture)
    expect(ranking.map(r => r.nome)).toEqual(['Ana', 'Bruno'])
  })
})

describe('getGoalAdherence', () => {
  it('conta status atingiu/não atingiu/em andamento entre todos mentor×mês', () => {
    const adherence = getGoalAdherence(fixture)
    const byKey = Object.fromEntries(adherence.map(a => [a.statusKey, a.value]))
    // 10 combinações mentor×mês (2 mentores x 5 meses); 4 fechadas, 6 em andamento
    expect(byKey.atingiu).toBe(2)
    expect(byKey.nao_atingiu).toBe(2)
    expect(byKey.em_andamento).toBe(6)
  })
})

describe('getTableRows', () => {
  it('gera uma linha por mentor x mês com status correto', () => {
    const rows = getTableRows(fixture)
    expect(rows).toHaveLength(10)
    const anaMarco = rows.find(r => r.mentorId === 'ana' && r.mes === 'Março')!
    expect(anaMarco.status).toBe('atingiu')
    expect(anaMarco.sessoesRealizadas).toBe(4)
  })
})
```

- [ ] **Step 4: Run the test to verify it fails (module doesn't exist yet)**

Run: `npx vitest run src/lib/mentorias.test.ts`
Expected: FAIL with `Cannot find module './mentorias'` (or similar resolution error)

- [ ] **Step 5: Implement `src/lib/mentorias.ts`**

```ts
import mentoresJson from '../../data/mentorias.json'
import type { Mentor, MesData, MesNome } from '@/types/mentoria'

export const MESES: MesNome[] = ['Março', 'Abril', 'Maio', 'Junho', 'Julho']

export function getMentores(): Mentor[] {
  return mentoresJson as Mentor[]
}

export type Overview = {
  totalSessoes: number
  mentoresAtivos: number
  mentoradosAtendidos: number
  taxaAtingimento: number
}

export function getOverview(mentores: Mentor[]): Overview {
  let totalSessoes = 0
  let mentoradosAtendidos = 0
  let mesesFechados = 0
  let mesesAtingiram = 0

  for (const mentor of mentores) {
    mentoradosAtendidos += mentor.qtdeMentorados
    for (const mes of mentor.meses) {
      if (mes.total !== null) {
        totalSessoes += mes.total
        mesesFechados += 1
        if (mes.total >= mentor.metaMensal) mesesAtingiram += 1
      }
    }
  }

  const taxaAtingimento = mesesFechados > 0 ? Math.round((mesesAtingiram / mesesFechados) * 100) : 0

  return {
    totalSessoes,
    mentoresAtivos: mentores.length,
    mentoradosAtendidos,
    taxaAtingimento,
  }
}

export type MonthlyTrendPoint = {
  mes: MesNome
  sessoes: number
  meta: number | null
}

export function getMonthlyTrend(mentores: Mentor[]): MonthlyTrendPoint[] {
  return MESES.map(mesNome => {
    let sessoes = 0
    let metaTotal = 0
    let temFechado = false
    for (const mentor of mentores) {
      const mesData = mentor.meses.find(m => m.mes === mesNome)
      if (mesData && mesData.total !== null) {
        sessoes += mesData.total
        metaTotal += mentor.metaMensal
        temFechado = true
      }
    }
    return { mes: mesNome, sessoes, meta: temFechado ? metaTotal : null }
  })
}

export type RankingEntry = { nome: string; totalGeral: number }

export function getMentorRanking(mentores: Mentor[]): RankingEntry[] {
  return [...mentores]
    .sort((a, b) => b.totalGeral - a.totalGeral)
    .map(m => ({ nome: m.nome, totalGeral: m.totalGeral }))
}

export type GoalStatus = 'atingiu' | 'nao_atingiu' | 'em_andamento'

export function getStatus(mes: Pick<MesData, 'total'>, metaMensal: number): GoalStatus {
  if (mes.total === null) return 'em_andamento'
  return mes.total >= metaMensal ? 'atingiu' : 'nao_atingiu'
}

export type GoalAdherenceSlice = { status: string; value: number; statusKey: GoalStatus }

export function getGoalAdherence(mentores: Mentor[]): GoalAdherenceSlice[] {
  let atingiu = 0
  let naoAtingiu = 0
  let emAndamento = 0

  for (const mentor of mentores) {
    for (const mes of mentor.meses) {
      const status = getStatus(mes, mentor.metaMensal)
      if (status === 'atingiu') atingiu += 1
      else if (status === 'nao_atingiu') naoAtingiu += 1
      else emAndamento += 1
    }
  }

  return [
    { status: 'Atingiu meta', value: atingiu, statusKey: 'atingiu' },
    { status: 'Não atingiu', value: naoAtingiu, statusKey: 'nao_atingiu' },
    { status: 'Em andamento', value: emAndamento, statusKey: 'em_andamento' },
  ]
}

export type MentorMonthRow = {
  mentorId: string
  mentorNome: string
  mes: MesNome
  qtdeMentorados: number
  sessoesRealizadas: number | null
  metaMensal: number
  status: GoalStatus
  semanas: (number | null)[]
}

export function getTableRows(mentores: Mentor[]): MentorMonthRow[] {
  const rows: MentorMonthRow[] = []
  for (const mentor of mentores) {
    for (const mes of mentor.meses) {
      rows.push({
        mentorId: mentor.id,
        mentorNome: mentor.nome,
        mes: mes.mes,
        qtdeMentorados: mentor.qtdeMentorados,
        sessoesRealizadas: mes.total,
        metaMensal: mentor.metaMensal,
        status: getStatus(mes, mentor.metaMensal),
        semanas: mes.semanas,
      })
    }
  }
  return rows
}
```

- [ ] **Step 6: Run the test to verify it passes**

Run: `npx vitest run src/lib/mentorias.test.ts`
Expected: all tests PASS (7 passed)

- [ ] **Step 7: Commit**

```bash
git add vitest.config.ts src/lib/format.ts src/lib/mentorias.ts src/lib/mentorias.test.ts
git commit -m "feat: add mentorship aggregation library with tests"
```

---

### Task 4: Reusable UI primitives

**Files:**
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/KpiCard.tsx`
- Create: `src/components/ui/StatusBadge.tsx`
- Create: `src/components/ui/Select.tsx`
- Create: `src/components/ui/SearchInput.tsx`

- [ ] **Step 1: Create `src/components/ui/Card.tsx`**

```tsx
export default function Card({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  )
}
```

- [ ] **Step 2: Create `src/components/ui/KpiCard.tsx`**

```tsx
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
```

- [ ] **Step 3: Create `src/components/ui/StatusBadge.tsx`**

```tsx
import type { GoalStatus } from '@/lib/mentorias'

const STATUS_LABEL: Record<GoalStatus, string> = {
  atingiu: 'Atingiu meta',
  nao_atingiu: 'Não atingiu',
  em_andamento: 'Em andamento',
}

const STATUS_CLASSES: Record<GoalStatus, string> = {
  atingiu: 'bg-green-50 text-green-700 border-green-200',
  nao_atingiu: 'bg-red-50 text-red-700 border-red-200',
  em_andamento: 'bg-gray-100 text-gray-600 border-gray-200',
}

export default function StatusBadge({ status }: { status: GoalStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_CLASSES[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  )
}
```

- [ ] **Step 4: Create `src/components/ui/Select.tsx`**

```tsx
type Option = { label: string; value: string }

type SelectProps = {
  label: string
  value: string
  options: Option[]
  onChange: (value: string) => void
}

export default function Select({ label, value, options, onChange }: SelectProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-gray-500">{label}</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  )
}
```

- [ ] **Step 5: Create `src/components/ui/SearchInput.tsx`**

```tsx
type SearchInputProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchInput({ value, onChange, placeholder = 'Buscar...' }: SearchInputProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-gray-500">Busca</span>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none"
      />
    </label>
  )
}
```

- [ ] **Step 6: Verify the project still type-checks and builds**

Run: `npm run build`
Expected: `✓ Compiled successfully`, exit code 0

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/Card.tsx src/components/ui/KpiCard.tsx src/components/ui/StatusBadge.tsx src/components/ui/Select.tsx src/components/ui/SearchInput.tsx
git commit -m "feat: add reusable UI primitives"
```

---

### Task 5: Overview cards and monthly trend chart

**Files:**
- Create: `src/components/dashboard/OverviewCards.tsx`
- Create: `src/components/dashboard/MonthlyTrendChart.tsx`

- [ ] **Step 1: Create `src/components/dashboard/OverviewCards.tsx`**

```tsx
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
```

- [ ] **Step 2: Add the `recharts` types check by creating `src/components/dashboard/MonthlyTrendChart.tsx`**

```tsx
'use client'

import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import { getMonthlyTrend } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

export default function MonthlyTrendChart({ mentores }: { mentores: Mentor[] }) {
  const data = getMonthlyTrend(mentores)

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-700">Sessões realizadas por mês</h2>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="sessoes" name="Sessões realizadas" fill="#2563eb" radius={[4, 4, 0, 0]} />
          <Line
            type="monotone"
            dataKey="meta"
            name="Meta total do mês"
            stroke="#f59e0b"
            strokeWidth={2}
            dot
            connectNulls={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  )
}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: `✓ Compiled successfully`, exit code 0

- [ ] **Step 4: Commit**

```bash
git add src/components/dashboard/OverviewCards.tsx src/components/dashboard/MonthlyTrendChart.tsx
git commit -m "feat: add overview cards and monthly trend chart"
```

---

### Task 6: Mentor ranking and goal-adherence charts

**Files:**
- Create: `src/components/dashboard/MentorRankingChart.tsx`
- Create: `src/components/dashboard/GoalAdherenceChart.tsx`

- [ ] **Step 1: Create `src/components/dashboard/MentorRankingChart.tsx`**

```tsx
'use client'

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import { getMentorRanking } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

export default function MentorRankingChart({ mentores }: { mentores: Mentor[] }) {
  const data = getMentorRanking(mentores)
  const height = Math.max(240, data.length * 36)

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-700">Ranking de mentores (total geral de sessões)</h2>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} layout="vertical" margin={{ left: 24 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 12 }} allowDecimals={false} />
          <YAxis type="category" dataKey="nome" tick={{ fontSize: 12 }} width={90} />
          <Tooltip />
          <Bar dataKey="totalGeral" name="Sessões" fill="#2563eb" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
```

- [ ] **Step 2: Create `src/components/dashboard/GoalAdherenceChart.tsx`**

```tsx
'use client'

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import Card from '@/components/ui/Card'
import { getGoalAdherence } from '@/lib/mentorias'
import type { GoalStatus } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

const COLORS: Record<GoalStatus, string> = {
  atingiu: '#16a34a',
  nao_atingiu: '#dc2626',
  em_andamento: '#9ca3af',
}

export default function GoalAdherenceChart({ mentores }: { mentores: Mentor[] }) {
  const data = getGoalAdherence(mentores)

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-700">Aderência à meta (mentor × mês)</h2>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="status" innerRadius={60} outerRadius={90} paddingAngle={2}>
            {data.map(entry => (
              <Cell key={entry.statusKey} fill={COLORS[entry.statusKey]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: `✓ Compiled successfully`, exit code 0

- [ ] **Step 4: Commit**

```bash
git add src/components/dashboard/MentorRankingChart.tsx src/components/dashboard/GoalAdherenceChart.tsx
git commit -m "feat: add mentor ranking and goal adherence charts"
```

---

### Task 7: Detailed, filterable table

**Files:**
- Create: `src/components/dashboard/MentoriasTable.tsx`

- [ ] **Step 1: Create `src/components/dashboard/MentoriasTable.tsx`**

```tsx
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
                    className="cursor-pointer border-b border-gray-100 hover:bg-gray-50"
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
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: `✓ Compiled successfully`, exit code 0

- [ ] **Step 3: Commit**

```bash
git add src/components/dashboard/MentoriasTable.tsx
git commit -m "feat: add filterable mentorship detail table"
```

---

### Task 8: Wire the dashboard page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Replace `src/app/page.tsx` with the full dashboard**

```tsx
import { getMentores } from '@/lib/mentorias'
import OverviewCards from '@/components/dashboard/OverviewCards'
import MonthlyTrendChart from '@/components/dashboard/MonthlyTrendChart'
import MentorRankingChart from '@/components/dashboard/MentorRankingChart'
import GoalAdherenceChart from '@/components/dashboard/GoalAdherenceChart'
import MentoriasTable from '@/components/dashboard/MentoriasTable'

export default function DashboardPage() {
  const mentores = getMentores()

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold text-gray-900">Dashboard de Metas de Mentoria</h1>
      <p className="mt-1 text-sm text-gray-500">Acompanhamento de sessões realizadas vs. meta, por mentor.</p>

      <div className="mt-6">
        <OverviewCards mentores={mentores} />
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
    </main>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: `✓ Compiled successfully`, exit code 0

- [ ] **Step 3: Manually verify in the browser**

Run: `npm run dev`
Open: `http://localhost:3000`
Expected: page shows 4 overview cards, monthly trend chart, goal-adherence donut, mentor ranking bar chart, and the filterable table with 50 rows (10 mentors × 5 months). Resize the window to ~375px wide and confirm cards stack to 1 column and the table scrolls horizontally instead of breaking the layout.

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: wire dashboard page with all widgets"
```

---

### Task 9: Final verification and README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create `README.md`**

```markdown
# Dashboard de Metas de Mentoria

Dashboard read-only para acompanhar o cumprimento de metas de sessões de mentoria por
mentor, com base nos dados reais em `data/mentorias.json` (transcritos da planilha
`Métricas Mentorias - Qtde Mentorias.csv`).

## Rodando localmente

\`\`\`bash
npm install
npm run dev
\`\`\`

Abra http://localhost:3000.

## Testes

\`\`\`bash
npm run test
\`\`\`

Cobre as funções de agregação em `src/lib/mentorias.ts` (cálculo de KPIs, tendência
mensal, ranking, aderência à meta e linhas da tabela).

## Trocando pelos dados reais mais recentes

Edite `data/mentorias.json` seguindo o formato descrito em `src/types/mentoria.ts`.
Cada mentor tem uma entrada por mês (Março a Julho); o campo `total` de um mês deve
ficar `null` enquanto o mês ainda estiver em andamento (sem fechamento).

## Fora de escopo (dado não existe na fonte real)

Duração de sessão, tópicos abordados, nota/feedback, nome do mentorado individual e
data exata da sessão. Ver `docs/2026-07-22-mentorship-dashboard-design.md` para o
racional completo.
```

- [ ] **Step 2: Run the full verification suite**

Run: `npm run lint`
Expected: no errors (warnings acceptable)

Run: `npm run test`
Expected: all tests pass

Run: `npm run build`
Expected: `✓ Compiled successfully`, exit code 0

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: add project README"
```

---

## Plan self-review notes

- **Spec coverage:** all 5 widgets from the design doc map to Tasks 5–7; data model and
  derived metrics map to Tasks 2–3; folder structure matches the design doc exactly;
  responsiveness is checked manually in Task 8 Step 3; out-of-scope fields are documented
  in the README (Task 9) and in the design doc.
- **Type consistency:** `GoalStatus`, `Mentor`, `MesData`, `MesNome`, `MentorMonthRow` are
  defined once (Task 2 / Task 3) and imported everywhere else — no redefinitions.
- **No placeholders:** every step has literal, complete file contents; no "add tests for
  the above" or "TBD" steps remain.
