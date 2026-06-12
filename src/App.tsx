import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MediaLibrary from './pages/MediaLibrary'
import AIEditor from './pages/AIEditor'
import AdminPanel from './pages/AdminPanel'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MediaLibrary />} />
        <Route path="/editor" element={<AIEditor />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  )
}

export default App
