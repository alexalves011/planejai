import { ExternalLink, Goal, Trash2 } from 'lucide-react'

import { Button } from '@/components/shared/Button'

interface CardHistoricoProps {
  tiltle: string
  meta: string
  prazo: string
  economia: string
  onDelete: () => void
  onNavigate: () => void
}

export function CardHistoricoSimulation({
  tiltle,
  meta,
  prazo,
  economia,
  onDelete,
  onNavigate,
}: CardHistoricoProps) {
  return (
    <div className="mb-1.5 flex flex-col gap-5 rounded-2xl p-5 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] sm:p-6 lg:grid lg:grid-cols-[auto_1.5fr_1fr_1fr_1fr_auto_auto] lg:items-center lg:gap-6">
      {/* Cabeçalho Mobile (Ícone + Título) -> No Desktop viram as 2 primeiras colunas do Grid */}
      <div className="flex items-center gap-4 lg:contents">
        <div className="bg-secondary-button flex h-12 w-12 shrink-0 items-center justify-center rounded-4xl">
          <Goal className="text-primary" size={32} />
        </div>

        <div className="flex min-w-0 flex-col items-start">
          <p className="text-foreground w-full truncate font-semibold">
            {tiltle}
          </p>
          <p className="text-foreground/70 mt-1 text-sm">24/10/2028</p>
        </div>
      </div>

      {/* Bloco de Métricas (Grade de 3 colunas no Mobile) -> No Desktop viram as colunas 3, 4 e 5 */}
      <div className="border-border grid grid-cols-3 gap-2 border-y py-4 text-center lg:contents lg:border-none lg:py-0">
        <div className="flex flex-col items-center">
          <p className="text-foreground/70 text-xs sm:text-sm">Custo da Meta</p>
          <p className="text-foreground mt-0.5 text-sm font-semibold sm:text-base">
            {meta}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-foreground/70 text-xs sm:text-sm">Prazo</p>
          <p className="text-foreground mt-0.5 text-sm font-semibold sm:text-base">
            {prazo} meses
          </p>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-foreground/70 text-xs sm:text-sm">
            Debito Mensal
          </p>
          <p className="text-foreground mt-0.5 text-sm font-semibold sm:text-base">
            {economia}
          </p>
        </div>
      </div>

      {/* Rodapé de Ações no Mobile -> No Desktop viram as 2 últimas colunas */}
      <div className="flex items-center justify-end gap-3 lg:contents">
        <Button variant="ghost" onClick={onDelete}>
          <Trash2 size={22} className="text-red-500" />
        </Button>

        <Button
          variant="secondary"
          icon={ExternalLink}
          onClick={onNavigate}
          className="flex-1 justify-center sm:flex-initial"
        >
          Ver Detalhes
        </Button>
      </div>
    </div>
  )
}