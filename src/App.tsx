import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import WarehouseDashboard from './components/WarehouseDashboard'
import StoreDashboard from './components/StoreDashboard'
import NewOrderPage from './components/NewOrderPage'
import { AuthProvider } from './context/AuthContext'

type Page = 'login' | 'warehouse' | 'store'

function AppContent() {
  const navigate = useNavigate()

  const handleNavigate = (page: Page) => {
    navigate(page === 'login' ? '/login' : `/dashboard/${page}`)
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
      <Route path="/login" element={<LoginPage onBackHome={() => navigate('/')} />} />
      <Route path="/dashboard/warehouse" element={<WarehouseDashboard />} />
      <Route path="/dashboard/store" element={<StoreDashboard />} />
      <Route path="/dashboard/store/new-order" element={<NewOrderPage />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
