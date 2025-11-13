import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext'
import { Eye, EyeOff, LogIn, UserPlus, ChefHat, Coffee, Heart } from 'lucide-react'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const onSubmit = async (data) => {
    try {
      setIsLoading(true)
      await login(data.email, data.senha)
      navigate('/dashboard')
    } catch (error) {
      // Erro já é tratado no contexto
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4">
      <div className="w-full max-w-sm">
        {/* Card de Login */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-amber-100 overflow-hidden fade-in aspect-square flex flex-col">
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-6 py-4 flex-shrink-0">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <ChefHat className="w-8 h-8 text-amber-700" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-1">
                Cantinho Caseiro
              </h1>
              <p className="text-amber-50 text-sm">
                Entre com amor e carinho
              </p>
            </div>
          </div>

          <div className="px-6 py-4 flex-1 flex flex-col justify-center">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Email */}
              <FormInput
                label="Email"
                type="email"
                placeholder="seu@email.com"
                required
                error={errors.email?.message}
                {...register('email', {
                  required: 'Email é obrigatório',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email inválido'
                  }
                })}
              />

              {/* Senha */}
              <div className="form-group">
                <label className="form-label">
                  Senha <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Sua senha"
                    className={`form-input pr-12 ${errors.senha ? 'border-error' : ''}`}
                    {...register('senha', {
                      required: 'Senha é obrigatória',
                      minLength: {
                        value: 6,
                        message: 'Senha deve ter pelo menos 6 caracteres'
                      }
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.senha && (
                  <p className="form-error">{errors.senha.message}</p>
                )}
              </div>

              {/* Botão de Login */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    Preparando seu acesso...
                  </>
                ) : (
                  <>
                    <Heart className="w-5 h-5" />
                    Entrar com carinho
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="px-6 pb-4 flex-shrink-0">
            <div className="text-center space-y-3">
              <p className="text-amber-700 text-sm">
                Novo por aqui?{' '}
                <Link
                  to="/cadastro"
                  className="text-amber-800 hover:text-orange-700 font-bold transition-colors underline"
                >
                  Cadastre-se
                </Link>
              </p>
              <p className="text-xs text-amber-600">
                Ou crie uma conta especial:{' '}
                <Link
                  to="/registro-churrasco"
                  className="text-orange-700 hover:text-orange-800 font-bold transition-colors underline"
                >
                  Registro Churrasco
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Informações adicionais */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Coffee className="w-4 h-4 text-amber-600" />
            <p className="text-sm text-amber-700 font-medium">
              Feito com amor e carinho
            </p>
            <Heart className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-xs text-amber-500">
            Cantinho Caseiro - Todos os direitos reservados
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
