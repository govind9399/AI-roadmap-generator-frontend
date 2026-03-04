  import './App.css'
import AISuggestions from './pages/aisuggestionpage'
import Dashboard from './pages/dashboard'
import LandingPage from './pages/landingpage'
import RoadmapPage from './pages/roadmap'

import {Routes,Route} from "react-router-dom"
function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/roadmap" element={<RoadmapPage />} />
      <Route path="/ai-suggestions" element={<AISuggestions />} />
    </Routes>
  )
}

export default App
