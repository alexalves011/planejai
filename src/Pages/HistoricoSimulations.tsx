import { CardHistoricoSimulation } from '@/components/features/historico/CardHistoricoSimulation'
import { PageHero } from '@/components/shared/PageHero'

export function HistoricoSimulations() {
  return (
    <>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <PageHero
          tiltle="Histórico de simulações"
          subTiltle="Acompanhe o histórico de seus planos finaceiros."
        />

        <CardHistoricoSimulation />
      </main>
    </>
  )
}
