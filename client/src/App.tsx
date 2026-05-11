import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Search from './pages/Search'
import Tailors from './pages/Tailors'
import TailorProfile from './pages/TailorProfile'
import Fabrics from './pages/Fabrics'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/tailors" element={<Tailors />} />
      <Route path="/tailors/:id" element={<TailorProfile />} />
      <Route path="/fabrics" element={<Fabrics />} />
    </Routes>
  )
}
