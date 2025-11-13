import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext'
import { Eye, EyeOff, UserPlus, ArrowLeft, ChefHat, Heart, Home, Coffee } from 'lucide-react'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'

const Cadastro = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { cadastrar } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm()

  const senha = watch('senha')

  const onSubmit = async (data) => {
    try {
      setIsLoading(true)
      await cadastrar(data)
      navigate('/dashboard')
    } catch (error) {
      // Erro já é tratado no contexto
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4">
      <div className="w-full max-w-lg">
        {/* Card de Cadastro */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-amber-100 overflow-hidden fade-in aspect-square flex flex-col">
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-6 py-4 flex-shrink-0">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <ChefHat className="w-8 h-8 text-amber-700" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-1">
                Bem-vindo à Família!
              </h1>
              <p className="text-amber-50 text-sm">
                Cadastre-se para saborear nossos pratos especiais
              </p>
            </div>
          </div>

          <div className="px-6 py-4 flex-1 flex flex-col justify-center overflow-y-auto">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <div className="grid grid-cols-1 gap-3">
                {/* Nome */}
                <FormInput
                  label="Nome Completo"
                  placeholder="Seu nome completo"
                  required
                  error={errors.nome?.message}
                  {...register('nome', {
                    required: 'Nome é obrigatório',
                    minLength: {
                      value: 2,
                      message: 'Nome deve ter pelo menos 2 caracteres'
                    },
                    maxLength: {
                      value: 255,
                      message: 'Nome deve ter no máximo 255 caracteres'
                    }
                  })}
                />

                {/* CPF */}
                <FormInput
                  label="CPF"
                  placeholder="000.000.000-00"
                  required
                  error={errors.cpf?.message}
                  {...register('cpf', {
                    required: 'CPF é obrigatório',
                    pattern: {
                      value: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
                      message: 'CPF deve estar no formato 000.000.000-00'
                    }
                  })}
                />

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

                {/* Telefone */}
                <FormInput
                  label="Telefone"
                  placeholder="(00) 00000-0000"
                  error={errors.telefone?.message}
                  {...register('telefone', {
                    pattern: {
                      value: /^\(\d{2}\)\s\d{4,5}-\d{4}$/,
                      message: 'Telefone deve estar no formato (00) 00000-0000'
                    }
                  })}
                />

                {/* Data de Nascimento */}
                <FormInput
                  label="Data de Nascimento"
                  type="date"
                  error={errors.data_nascimento?.message}
                  {...register('data_nascimento', {
                    validate: (value) => {
                      if (!value) return true // Opcional
                      const date = new Date(value)
                      const today = new Date()
                      if (date > today) {
                        return 'Data de nascimento não pode ser futura'
                      }
                      return true
                    }
                  })}
                />

                {/* Pronome */}
                <FormInput
                  label="Pronome"
                  placeholder="ele/dele, ela/dela, etc."
                  error={errors.pronome?.message}
                  {...register('pronome', {
                    maxLength: {
                      value: 20,
                      message: 'Pronome deve ter no máximo 20 caracteres'
                    }
                  })}
                />
              </div>

              {/* Endereço */}
              <FormInput
                label="Endereço"
                placeholder="Rua, número, bairro, cidade"
                error={errors.endereco?.message}
                {...register('endereco', {
                  maxLength: {
                    value: 500,
                    message: 'Endereço deve ter no máximo 500 caracteres'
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
                    placeholder="Mínimo 6 caracteres"
                    className={`form-input pr-12 ${errors.senha ? 'border-error' : ''}`}
                    {...register('senha', {
                      required: 'Senha é obrigatória',
                      minLength: {
                        value: 6,
                        message: 'Senha deve ter pelo menos 6 caracteres'
                      },
                      maxLength: {
                        value: 100,
                        message: 'Senha deve ter no máximo 100 caracteres'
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

              {/* Confirmar Senha */}
              <div className="form-group">
                <label className="form-label">
                  Confirmar Senha <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirme sua senha"
                    className={`form-input pr-12 ${errors.confirmarSenha ? 'border-error' : ''}`}
                    {...register('confirmarSenha', {
                      required: 'Confirmação de senha é obrigatória',
                      validate: (value) =>
                        value === senha || 'As senhas não coincidem'
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.confirmarSenha && (
                  <p className="form-error">{errors.confirmarSenha.message}</p>
                )}
              </div>

              {/* Botão de Cadastro */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    Preparando seu cadastro...
                  </>
                ) : (
                  <>
                    <Heart className="w-5 h-5" />
                    Entrar para a família
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="px-6 pb-4 flex-shrink-0">
            <div className="text-center">
              <p className="text-amber-700 text-sm">
                Já faz parte da família?{' '}
                <Link
                  to="/login"
                  className="text-amber-800 hover:text-orange-700 font-bold transition-colors underline"
                >
                  Faça login
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Botão Voltar */}
        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 transition-colors font-medium"
          >
            <Home className="w-4 h-4" />
            Voltar ao aconchego do login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cadastro
