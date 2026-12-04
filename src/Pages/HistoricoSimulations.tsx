import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { CardHistoricoSimulation } from '@/components/features/historico/CardHistoricoSimulation'
import { PageHero } from '@/components/shared/PageHero'

interface SimulationStorageItem {
  id: string
  goalName: string
  goalAmount: string
  goalDeadline: string
  debts: string
}

export function HistoricoSimulations() {
  const navigate = useNavigate()
  const [simulations, setSimulations] = useState<SimulationStorageItem[]>(
    () => {
      return JSON.parse(localStorage.getItem('simulation-data') ?? '[]')
    },
  )

  function handleDeleteSimulation(idToDelete: string) {
    // 1. Filtra mantendo todos os itens, exceto o que tem o ID clicado
    const updatedSimulations = simulations.filter(
      (item) => item.id !== idToDelete,
    )

    // 2. Atualiza a tela imediatamente
    setSimulations(updatedSimulations)

    // 3. Salva a nova lista no localStorage
    localStorage.setItem('simulation-data', JSON.stringify(updatedSimulations))
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        tiltle="Histórico de simulações"
        subTiltle="Acompanhe o histórico de seus planos finaceiros."
      />

      {simulations.length === 0 ? (
        <>
          <h2 className="text-foreground text-lg font-semibold" > Nenhuma simulação encontrada </h2>
          <p className="text-muted-foreground mt-1.5 max-w-md text-sm">
            Você ainda não criou nenhum plano financeiro. Comece agora mesmo
            para acompanhar suas metas por aqui.
          </p>
        </>
      ) : (
        <div className="mt-8 flex flex-col gap-4">
          {simulations.map((itemHistorico) => (
            <CardHistoricoSimulation
              key={itemHistorico.id}
              tiltle={itemHistorico.goalName}
              meta={itemHistorico.goalAmount}
              prazo={itemHistorico.goalDeadline}
              economia={itemHistorico.debts}
              onDelete={() => handleDeleteSimulation(itemHistorico.id)}
              onNavigate={() => navigate(`/resultado/${itemHistorico.id}`)}
            />
          ))}
        </div>
      )}
    </main>
  )
}
