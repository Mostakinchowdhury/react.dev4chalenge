

import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Chalence1 from './pages/Chalence1'
import Chalence2 from './pages/Chalence2'
import Chalence3 from './pages/Chalence3'
import Chalence4 from './pages/Chalence4'

function App() {
  return (
    <div>
      <nav style={{ display: 'flex', gap: '10px' }}>
        <Link to="/">Chalence1</Link>
        <Link to="/chalence2">Chalence2</Link>
        <Link to="/chalence3">Chalence3</Link>
        <Link to="/chalence4">Chalence4</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Chalence1 />} />
        <Route path="/chalence2" element={<Chalence2 />} />
        <Route path="/chalence3" element={<Chalence3 />} />
        <Route path="/chalence4" element={<Chalence4 />} />
      </Routes>
    </div>
  )
}

export default App
