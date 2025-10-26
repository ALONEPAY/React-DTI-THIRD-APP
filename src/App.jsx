import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PageA from './page/pageA.jsx'
import PageB from './page/pageB.jsx'
import PageC from './page/pageC.jsx'
import PageD from './page/pageD.jsx'
import Tital from './components/Tital.jsx'
import './App.css'
import PageE from './page/pageE.jsx'
import PageF from './page/pageF.jsx'
import PageG from './page/pageG.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/pageA" element={<PageA />} />
        <Route path="/pageB" element={<PageB />} />
        <Route path="/pageC" element={<PageC />} />
        <Route path="/pageD" element={<PageD />} />
        <Route path="/Tital" element={<Tital />} />
        <Route path="/pageE" element={<PageE />} />
        <Route path="/pageF" element={<PageF />} />
        <Route path="/pageG" element={<PageG />} />
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
