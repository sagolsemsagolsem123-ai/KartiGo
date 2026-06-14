import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Listings from './pages/Listings'
import ProductDetail from './pages/ProductDetail'
import SellItem from './pages/SellItem'
import Delivery from './pages/Delivery'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <div style={{ minHeight: '100vh', backgroundColor: '#12002E', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/sell" element={<SellItem />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App