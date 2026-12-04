//import type { LucideIcon } from 'lucide-react'
import { ExternalLink, Goal, Trash2 } from 'lucide-react'

import { Button } from '@/components/shared/Button'

export function CardHistoricoSimulation() {
  return (
    <div className="flex items-center justify-around rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)]">
      <div className="bg-secondary-button flex h-12 w-12 items-center justify-center rounded-4xl">
        <Goal className="text-primary" size={32} />
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground font-semibold">Viagem Para o Japão</p>
        <p className="text-foreground/70 mt-1 text-sm">24/10/2028</p>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground/70 mt-1 text-sm">Custo da Meta</p>
        <p className="text-foreground font-semibold">15.0000</p>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground/70 mt-1 text-sm">Prazo</p>
        <p className="text-foreground font-semibold">18 meses</p>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-foreground/70 mt-1 text-sm">Economia Mensal</p>
        <p className="text-foreground font-semibold">1.2000</p>
      </div>

      <Button variant="ghost">
        <Trash2 size={22} className="text-red-500" />
      </Button>

      <Button variant="secondary" icon={ExternalLink}>
        Ver Detalhes
      </Button>
    </div>
  )
}
