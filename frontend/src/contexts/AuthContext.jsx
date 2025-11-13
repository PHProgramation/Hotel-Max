import { createContext, useContext, useReducer, useEffect } from 'react'
import { usuarioService, authUtils } from '../services/api'
import toast from 'react-hot-toast'

// Estado inicial
const initialState = {
  user: null,
  token: null,
  loading: true,
  error: null
}

// Tipos de ações
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_ERROR: 'LOGIN_ERROR',
  LOGOUT: 'LOGOUT',
  UPDATE_USER: 'UPDATE_USER',
  SET_LOADING: 'SET_LOADING',
  CLEAR_ERROR: 'CLEAR_ERROR'
}

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
      return {
        ...state,
        loading: true,
        error: null
      }
    
    case AUTH_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        error: null
      }
    
    case AUTH_ACTIONS.LOGIN_ERROR:
      return {
        ...state,
        user: null,
        token: null,
        loading: false,
        error: action.payload
      }
    
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        token: null,
        loading: false,
        error: null
      }
    
    case AUTH_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: action.payload
      }
    
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      }
    
    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      }
    
    default:
      return state
  }
}

// Context
const AuthContext = createContext()

// Provider
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Verificar autenticação ao carregar a aplicação
  useEffect(() => {
    const verificarAuth = async () => {
      const token = authUtils.obterToken()
      const user = authUtils.obterUsuario()

      if (token && user) {
        try {
          // Verificar se o token ainda é válido
          const response = await usuarioService.obterPerfil()
          dispatch({
            type: AUTH_ACTIONS.LOGIN_SUCCESS,
            payload: {
              user: response.data.usuario,
              token
            }
          })
        } catch (error) {
          // Token inválido, limpar dados
          authUtils.limparAuth()
          dispatch({ type: AUTH_ACTIONS.LOGOUT })
        }
      } else {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false })
      }
    }

    verificarAuth()
  }, [])

  // Função de login
  const login = async (email, senha) => {
    try {
      dispatch({ type: AUTH_ACTIONS.LOGIN_START })
      
      const response = await usuarioService.login(email, senha)
      
      // Salvar dados de autenticação
      authUtils.salvarAuth(response.data.token, response.data.usuario)
      
      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: {
          user: response.data.usuario,
          token: response.data.token
        }
      })
      
      toast.success('Login realizado com sucesso!')
      return response
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_ERROR,
        payload: error.message
      })
      toast.error(error.message)
      throw error
    }
  }

  // Função de cadastro
  const cadastrar = async (dadosUsuario) => {
    try {
      dispatch({ type: AUTH_ACTIONS.LOGIN_START })
      
      const response = await usuarioService.cadastrar(dadosUsuario)
      
      // Salvar dados de autenticação
      authUtils.salvarAuth(response.data.token, response.data.usuario)
      
      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: {
          user: response.data.usuario,
          token: response.data.token
        }
      })
      
      toast.success('Cadastro realizado com sucesso!')
      return response
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_ERROR,
        payload: error.message
      })
      toast.error(error.message)
      throw error
    }
  }

  // Função de logout
  const logout = () => {
    authUtils.limparAuth()
    dispatch({ type: AUTH_ACTIONS.LOGOUT })
    toast.success('Logout realizado com sucesso!')
  }

  // Atualizar dados do usuário
  const atualizarUsuario = async (dadosUsuario) => {
    try {
      const response = await usuarioService.atualizarPerfil(dadosUsuario)
      
      // Atualizar usuário no estado e localStorage
      const usuarioAtualizado = response.data.usuario
      authUtils.salvarAuth(state.token, usuarioAtualizado)
      
      dispatch({
        type: AUTH_ACTIONS.UPDATE_USER,
        payload: usuarioAtualizado
      })
      
      toast.success('Perfil atualizado com sucesso!')
      return response
    } catch (error) {
      toast.error(error.message)
      throw error
    }
  }

  // Alterar senha
  const alterarSenha = async (senhaAtual, novaSenha) => {
    try {
      const response = await usuarioService.alterarSenha(senhaAtual, novaSenha)
      toast.success('Senha alterada com sucesso!')
      return response
    } catch (error) {
      toast.error(error.message)
      throw error
    }
  }

  // Limpar erro
  const limparErro = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR })
  }

  const value = {
    // Estado
    user: state.user,
    token: state.token,
    loading: state.loading,
    error: state.error,
    
    // Funções
    login,
    cadastrar,
    logout,
    atualizarUsuario,
    alterarSenha,
    limparErro,
    
    // Utilitários
    estaAutenticado: !!state.user && !!state.token
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook personalizado
export const useAuth = () => {
  const context = useContext(AuthContext)
  
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  
  return context
}

export default AuthContext
