import axios from 'axios'

// Configuração base da API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para tratar respostas e erros
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    
    const errorMessage = error.response?.data?.message || 'Erro interno do servidor'
    return Promise.reject(new Error(errorMessage))
  }
)

// Serviços da API
export const usuarioService = {
  // Cadastrar usuário
  cadastrar: async (dadosUsuario) => {
    const response = await api.post('/api/usuarios/cadastro', dadosUsuario)
    return response
  },

  // Login
  login: async (email, senha) => {
    const response = await api.post('/api/usuarios/login', { email, senha })
    return response
  },

  // Obter perfil do usuário logado
  obterPerfil: async () => {
    const response = await api.get('/api/usuarios/perfil')
    return response
  },

  // Atualizar perfil
  atualizarPerfil: async (dadosUsuario) => {
    const response = await api.put('/api/usuarios/perfil', dadosUsuario)
    return response
  },

  // Alterar senha do perfil
  alterarSenha: async (senhaAtual, novaSenha) => {
    const response = await api.put('/api/usuarios/perfil/senha', {
      senha_atual: senhaAtual,
      nova_senha: novaSenha
    })
    return response
  },

  // Listar usuários (com paginação)
  listar: async (page = 1, limit = 10) => {
    const response = await api.get(`/api/usuarios?page=${page}&limit=${limit}`)
    return response
  },

  // Buscar usuário por ID
  buscarPorId: async (id) => {
    const response = await api.get(`/api/usuarios/${id}`)
    return response
  },

  // Atualizar usuário por ID
  atualizar: async (id, dadosUsuario) => {
    const response = await api.put(`/api/usuarios/${id}`, dadosUsuario)
    return response
  },

  // Alterar senha por ID
  alterarSenhaPorId: async (id, senhaAtual, novaSenha) => {
    const response = await api.put(`/api/usuarios/${id}/senha`, {
      senha_atual: senhaAtual,
      nova_senha: novaSenha
    })
    return response
  },

  // Desativar usuário (soft delete)
  desativar: async (id) => {
    const response = await api.delete(`/api/usuarios/${id}`)
    return response
  },

  // Remover usuário permanentemente
  removerPermanentemente: async (id) => {
    const response = await api.delete(`/api/usuarios/${id}/permanent`)
    return response
  }
}

// Utilitários
export const authUtils = {
  // Salvar dados de autenticação
  salvarAuth: (token, user) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
  },

  // Obter token
  obterToken: () => {
    return localStorage.getItem('token')
  },

  // Obter usuário
  obterUsuario: () => {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  // Limpar dados de autenticação
  limparAuth: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  // Verificar se está autenticado
  estaAutenticado: () => {
    const token = localStorage.getItem('token')
    return !!token
  }
}

export default api
