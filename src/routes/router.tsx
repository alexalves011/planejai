import { createBrowserRouter } from 'react-router-dom'

import { RootLayout } from '@/components/Layout/RootLayout'
import { HistoricoSimulations } from '@/Pages/HistoricoSimulations'
import { SimulationFormPage } from '@/Pages/SimulationFormPage'
import { SimulationResultsPage } from '@/Pages/SimulationResultsPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: (
          <>
            <SimulationFormPage />
          </>
        ),
      },
      {
        path: '/resultado/:id',
        element: (
          <>
            <SimulationResultsPage />
          </>
        ),
      },
      {
        path: '/historico',
        element: <HistoricoSimulations />,
      },
    ],
  },
])
