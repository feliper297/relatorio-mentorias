import Card from '@/components/ui/Card'
import { getMentoresInativos15Dias } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

export default function InactiveMentorsAlert({ mentores }: { mentores: Mentor[] }) {
  const inativos = getMentoresInativos15Dias(mentores)

  if (inativos.length === 0) return null

  return (
    <Card className="border-amber-200 bg-amber-50 p-5">
      <h2 className="text-sm font-semibold text-amber-900">
        Mentores sem mentorias nos últimos 15 dias
      </h2>
      <p className="mb-4 text-xs text-amber-700">
        Sem sessões registradas na 4ª semana de Julho e na 1ª semana de Agosto
      </p>
      <ul className="flex flex-wrap gap-2">
        {inativos.map(mentor => (
          <li
            key={mentor.id}
            className="rounded-full border border-amber-300 bg-white px-3 py-1 text-xs font-medium text-amber-900"
          >
            {mentor.nome}
          </li>
        ))}
      </ul>
    </Card>
  )
}
