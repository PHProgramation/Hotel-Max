import { useAuth } from '../contexts/AuthContext'
import { Users, User, Calendar, Star, Mail, ChefHat, Utensils, Coffee, Heart, Home } from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()

  const stats = [
    {
      title: 'Clientes Felizes',
      value: '1.247',
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Reservas Hoje',
      value: '24',
      icon: Coffee,
      color: 'text-amber-700',
      bgColor: 'bg-amber-50'
    },
    {
      title: 'Pratos Servidos',
      value: '3.847',
      icon: Utensils,
      color: 'text-orange-700',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Avaliação',
      value: '4.9',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header acolhedor */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-md">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-amber-800 mb-1">
                Bem-vindo ao Cantinho Caseiro!
              </h1>
              <p className="text-amber-700 text-lg">
                Que alegria te ver aqui, <span className="font-bold text-amber-900">{user?.nome}</span>! 🍽️
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Estatísticas com visual caseiro */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 border-2 border-amber-100 hover:shadow-lg hover:border-amber-200 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl ${stat.bgColor} border-2 border-current/20`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
            </div>
            <h3 className="text-lg font-semibold text-amber-800 mb-1">{stat.title}</h3>
            <p className="text-sm text-amber-600">🌟 Nosso restaurante está prosperando!</p>
          </div>
        ))}
      </div>

      {/* Informações do Usuário com visual caseiro */}
      <div className="bg-white rounded-2xl p-6 border-2 border-amber-100 mb-8 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-xl font-bold text-amber-800">
            Suas Informações Pessoais
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-amber-50/50 rounded-xl p-4 border border-amber-100">
            <h3 className="text-sm font-bold text-amber-700 mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              Nome
            </h3>
            <p className="text-amber-900 font-medium text-lg">{user?.nome}</p>
          </div>
          <div className="bg-orange-50/50 rounded-xl p-4 border border-orange-100">
            <h3 className="text-sm font-bold text-orange-700 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email
            </h3>
            <p className="text-orange-900 font-medium">{user?.email}</p>
          </div>
          <div className="bg-yellow-50/50 rounded-xl p-4 border border-yellow-100">
            <h3 className="text-sm font-bold text-yellow-700 mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Telefone
            </h3>
            <p className="text-yellow-900 font-medium">{user?.telefone || 'Não informado'}</p>
          </div>
          <div className="bg-red-50/50 rounded-xl p-4 border border-red-100">
            <h3 className="text-sm font-bold text-red-700 mb-2 flex items-center gap-2">
              <Home className="w-4 h-4" />
              Endereço
            </h3>
            <p className="text-red-900 font-medium">
              {user?.endereco?.rua ? `${user.endereco.rua}, ${user.endereco.numero} - ${user.endereco.cidade}` : 'Não informado'}
            </p>
          </div>
        </div>
      </div>

      {/* User Info Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface rounded-2xl shadow-xl border border-gold/10 overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary-dark p-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <User className="w-6 h-6 text-gold" />
              Meu Perfil
            </h2>
            <p className="text-gold/80 text-sm mt-1">Informações cadastrais</p>
          </div>
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl border border-gold/10">
                <div className="w-14 h-14 bg-gradient-to-br from-gold to-secondary rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-text-primary text-lg">{user?.nome}</p>
                  <p className="text-sm text-text-secondary">{user?.email}</p>
                </div>
              </div>
              
              {user?.telefone && (
                <div className="flex items-center gap-4 p-3 bg-secondary/5 rounded-lg border border-secondary/20">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span className="text-text-primary font-medium">{user.telefone}</span>
                </div>
              )}
              
              {user?.endereco && (
                <div className="flex items-center gap-4 p-3 bg-secondary/5 rounded-lg border border-secondary/20">
                  <MapPin className="w-5 h-5 text-secondary" />
                  <span className="text-text-primary font-medium">{user.endereco}</span>
                </div>
              )}
              
              {user?.data_nascimento && (
                <div className="flex items-center gap-4 p-3 bg-secondary/5 rounded-lg border border-secondary/20">
                  <Calendar className="w-5 h-5 text-secondary" />
                  <span className="text-text-primary font-medium">
                    {new Date(user.data_nascimento).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

      {/* Ações Rápidas */}
      <div className="bg-surface rounded-lg p-6 border border-light">
        <h2 className="text-xl font-semibold text-primary mb-4">
          Ações Rápidas
        </h2>
        <div className="space-y-3">
          <a
            href="/perfil"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-border-light transition-colors"
          >
            <User className="w-5 h-5 text-primary" />
            <span className="text-primary">Editar Perfil</span>
          </a>
          <a
            href="/reservas"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-border-light transition-colors"
          >
            <Calendar className="w-5 h-5 text-primary" />
            <span className="text-primary">Gerenciar Reservas</span>
          </a>
          <a
            href="/comunicacoes"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-border-light transition-colors"
          >
            <Mail className="w-5 h-5 text-primary" />
            <span className="text-primary">Comunicações</span>
          </a>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Dashboard
