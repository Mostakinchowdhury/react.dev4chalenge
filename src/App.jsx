/* Challenge 4 of 4: Remove unnecessary state
When the button is clicked, this example should ask for the user’s name and then display an alert greeting them. You tried to use state to keep the name, but for some reason the first time it shows “Hello, !”, and then “Hello, [name]!” with the previous input every time after.

To fix this code, remove the unnecessary state variable. (We will discuss about why this didn’t work later.)

Can you explain why this state variable was unnecessary? */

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
