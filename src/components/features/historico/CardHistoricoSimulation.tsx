//import type { LucideIcon } from 'lucide-react'
import { ExternalLink, Goal, Trash2 } from 'lucide-react'

import { Button } from '@/components/shared/Button'

interface CardHistoricoProps {
  tiltle: string
  meta: string
  prazo: string
  economia: string
  onDelete: () => void
}

export function CardHistoricoSimulation({
  tiltle,
  meta,
  prazo,
  economia,
  onDelete
}: CardHistoricoProps) {
  return (
    <div className="flex items-center justify-around rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] mb-1.5">
      <div className="bg-secondary-button flex h-12 w-12 items-center justify-center rounded-4xl">
        <Goal className="text-primary" size={32} />
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground font-semibold">{tiltle}</p>
        <p className="text-foreground/70 mt-1 text-sm">24/10/2028</p>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground/70 mt-1 text-sm">Custo da Meta</p>
        <p className="text-foreground font-semibold">{meta}</p>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground/70 mt-1 text-sm">Prazo</p>
        <p className="text-foreground font-semibold">{prazo} messes</p>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground/70 mt-1 text-sm">Economia Mensal</p>
        <p className="text-foreground font-semibold">{economia}</p>
      </div>

      <Button variant="ghost" onClick={onDelete}>
        <Trash2 size={22} className="text-red-500" />
      </Button>

      <Button variant="secondary" icon={ExternalLink} >
        Ver Detalhes
      </Button>
    </div>
  )
}
