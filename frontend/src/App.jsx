import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import RegistroChurrasco from './pages/RegistroChurrasco'
import Dashboard from './pages/Dashboard'
import Perfil from './pages/Perfil'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <Routes>
      {/* Rotas públicas */}
      <Route 
        path="/login" 
        element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
      />
      <Route 
        path="/cadastro" 
        element={user ? <Navigate to="/dashboard" replace /> : <Cadastro />} 
      />
      <Route 
        path="/registro-churrasco" 
        element={user ? <Navigate to="/dashboard" replace /> : <RegistroChurrasco />} 
      />
      
      {/* Rotas protegidas */}
      <Route 
        path="/" 
        element={user ? <Layout /> : <Navigate to="/login" replace />} 
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="perfil" element={<Perfil />} />
      </Route>
      
      {/* Rota padrão */}
      <Route 
        path="*" 
        element={<Navigate to={user ? "/dashboard" : "/login"} replace />} 
      />
    </Routes>
  )
}

export default App
