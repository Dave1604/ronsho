import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Search from './pages/Search'
import Tailors from './pages/Tailors'
import TailorProfile from './pages/TailorProfile'
import OrderFlow from './pages/OrderFlow'
import VendorDashboard from './pages/VendorDashboard'
import Checkout from './pages/Checkout'
import CheckoutCallback from './pages/CheckoutCallback'
import Fabrics from './pages/Fabrics'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/tailors" element={<Tailors />} />
      <Route path="/tailors/:id" element={<TailorProfile />} />
      <Route path="/tailors/:id/order" element={<OrderFlow />} />
      <Route path="/fabrics" element={<Fabrics />} />
      <Route path="/vendor" element={<VendorDashboard />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/checkout/callback" element={<CheckoutCallback />} />
    </Routes>
  )
}
