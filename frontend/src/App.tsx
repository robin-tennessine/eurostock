import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import LowStock from './pages/LowStock'
import Orders from './pages/Orders'
import Origins from './pages/Origins'
import ColdChain from './pages/ColdChain'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/low-stock" element={<LowStock />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/origins" element={<Origins />} />
          <Route path="/cold-chain" element={<ColdChain />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
