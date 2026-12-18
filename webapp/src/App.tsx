import { BrowserRouter, Route, Routes } from "react-router-dom"
import { TrcpProvider } from "./lib/trpc"
import { AllIdeasPage } from './pages/AllIdeasPage'
import { ViewIdeaPage } from "./pages/ViewIdeaPage"
import { getViewIdeaRoute, viewIdeaRouteParams } from "./lib/routes"

export const App = () => {
  return (
    <TrcpProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AllIdeasPage />} />
          <Route path={getViewIdeaRoute(viewIdeaRouteParams)} element={<ViewIdeaPage />} />
        </Routes>
      </BrowserRouter>
    </TrcpProvider>
  )
}
