import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Header from './components/Header.tsx'
import Footer from './components/Footer.tsx'
import Grain from './components/Grain.tsx'
import Pambungad from './pages/Pambungad.tsx'
import Mapa from './pages/Mapa.tsx'
import Datos from './pages/Datos.tsx'
import MagAmbag from './pages/MagAmbag.tsx'
import Sanggunian from './pages/Sanggunian.tsx'

export default function App() {
  const { pathname, hash } = useLocation()

  // Router doesn't scroll on navigation: top of page, or to #anchor (e.g. /#tungkol)
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Pambungad />} />
          <Route path="/mapa" element={<Mapa />} />
          <Route path="/datos" element={<Datos />} />
          <Route path="/mag-ambag" element={<MagAmbag />} />
          <Route path="/sanggunian" element={<Sanggunian />} />
        </Routes>
      </main>
      <Footer />
      <Grain />
    </div>
  )
}
