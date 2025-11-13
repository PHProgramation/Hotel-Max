import { NavLink } from 'react-router-dom'
import { Home, Users, User, Settings } from 'lucide-react'
import { clsx } from 'clsx'

const Sidebar = () => {
  const navItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: Home
    },
    {
      path: '/usuarios',
      label: 'Usuários',
      icon: Users
    },
    {
      path: '/perfil',
      label: 'Meu Perfil',
      icon: User
    }
  ]

  return (
    <aside className="w-64 bg-surface border-r border-light min-h-screen">
      <div className="p-6">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-secondary hover:bg-border-light hover:text-primary'
                  )
                }
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar
