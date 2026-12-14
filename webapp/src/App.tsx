import { BrowserRouter, Route, Routes } from "react-router-dom"
import { TrcpProvider } from "./lib/trpc"
import { AllIdeasPage } from './pages/AllIdeasPage'
import { ViewIdeaPage } from "./pages/ViewIdeaPage"
import { getViewIdeaRoute } from "./lib/routes"

export const App = () => {
  return (
    <TrcpProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AllIdeasPage />} />
          <Route path={getViewIdeaRoute({ideaNick: ':ideaNick'})} element={<ViewIdeaPage />} />
        </Routes>
      </BrowserRouter>
    </TrcpProvider>
  )
}
