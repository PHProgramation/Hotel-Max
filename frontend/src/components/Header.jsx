import { useAuth } from '../contexts/AuthContext'
import { LogOut, User, Settings, Utensils, ChefHat } from 'lucide-react'
import { useState } from 'react'

const Header = () => {
  const { user, logout } = useAuth()
  const [showDropdown, setShowDropdown] = useState(false)

  const handleLogout = () => {
    logout()
    setShowDropdown(false)
  }

  return (
    <header className="bg-gradient-to-r from-amber-100 via-orange-50 to-yellow-50 border-b-2 border-amber-200 shadow-lg">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Título com tema restaurante */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-600 rounded-full flex items-center justify-center shadow-md">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-amber-800">
                Cantinho Caseiro
              </h1>
              <p className="text-sm text-amber-600 font-medium">Restaurante Familiar</p>
            </div>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/70 backdrop-blur-sm border border-amber-200 hover:bg-white/90 hover:shadow-md transition-all duration-200"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-sm">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-amber-800">
                  {user?.nome}
                </p>
                <p className="text-xs text-amber-600">
                  {user?.email}
                </p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute right-0 mt-3 w-52 bg-white rounded-2xl shadow-xl border-2 border-amber-200 py-2 z-50 backdrop-blur-sm">
                <a
                  href="/perfil"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-amber-800 hover:bg-amber-50 hover:text-amber-900 transition-colors mx-2 rounded-lg"
                  onClick={() => setShowDropdown(false)}
                >
                  <Settings className="w-4 h-4" />
                  Configurações
                </a>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-700 hover:bg-red-50 hover:text-red-800 transition-colors mx-2 rounded-lg text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay para fechar dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </header>
  )
}

export default Header
