import { useState } from 'react'

import { CardHistoricoSimulation } from '@/components/features/historico/CardHistoricoSimulation'
import { PageHero } from '@/components/shared/PageHero'

interface SimulationStorageItem {
  id: string
  goalName: string
  goalAmount: string
  goalDeadline: string
  expenses: string
}

export function HistoricoSimulations() {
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

      <div className="mt-8 flex flex-col gap-4">
        {simulations.map((itemHistorico) => (
          <CardHistoricoSimulation
            key={itemHistorico.id}
            tiltle={itemHistorico.goalName}
            meta={itemHistorico.goalAmount}
            prazo={itemHistorico.goalDeadline}
            economia={itemHistorico.expenses}
            onDelete={() => handleDeleteSimulation(itemHistorico.id)}
          />
        ))}
      </div>
    </main>
  )
}
