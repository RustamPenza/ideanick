import { TrcpProvider } from "./lib/trpc"
import { AllIdeasPage } from './pages/AllIdeasPage'

export const App = () => {
  return (
    <TrcpProvider>
      <AllIdeasPage />
    </TrcpProvider>
  )
}
