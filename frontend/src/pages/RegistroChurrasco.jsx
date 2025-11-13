import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext'
import { Eye, EyeOff, UserPlus, ArrowLeft, Beef, Flame, Award, Star } from 'lucide-react'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'

const RegistroChurrasco = () => {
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
    <div className="min-h-screen flex items-center justify-center bbq-bg-gradient p-4 relative overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-orange-200 to-red-200 rounded-full opacity-20 bbq-pulse"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full opacity-15 bbq-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-red-200 to-amber-200 rounded-full opacity-25 bbq-pulse delay-500"></div>
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Card de Cadastro */}
        <div className="bbq-card rounded-3xl overflow-hidden transform hover:scale-[1.01] transition-all duration-300">
          {/* Header com tema churrasco */}
          <div className="bbq-header-gradient px-8 py-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/20 to-transparent rounded-full -translate-y-12 translate-x-12"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-white/15 to-transparent rounded-full translate-y-8 -translate-x-8"></div>
            
            <div className="text-center relative z-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Beef className="w-7 h-7 text-white" />
                </div>
                <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Award className="w-7 h-7 text-white" />
                </div>
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-2 relative z-10">Crie sua Conta</h2>
              <p className="text-white/90 relative z-10">Junte-se a nós para a melhor experiência em churrascos</p>
            </div>
          </div>

          <div className="px-8 py-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nome Completo */}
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
                      if (!value) return true
                      const date = new Date(value)
                      const today = new Date()
                      if (date > today) {
                        return 'Data de nascimento não pode ser futura'
                      }
                      return true
                    }
                  })}
                />

                {/* Preferência de Carne */}
                <div className="form-group">
                  <label className="form-label bbq-text-secondary">
                    Preferência de Carne
                  </label>
                  <select
                    className="form-input bbq-input"
                    {...register('preferencia_carne')}
                  >
                    <option value="">Selecione sua preferência</option>
                    <option value="picanha">Picanha</option>
                    <option value="maminha">Maminha</option>
                    <option value="alcatra">Alcatra</option>
                    <option value="contrafile">Contra-filé</option>
                    <option value="fraldinha">Fraldinha</option>
                    <option value="costela">Costela</option>
                    <option value="todos">Gosto de todos!</option>
                  </select>
                </div>
              </div>

              {/* Alergias / Restrições */}
              <div className="form-group">
                <label className="form-label bbq-text-secondary">
                  Alergias ou Restrições Alimentares
                </label>
                <textarea
                  placeholder="Informe sobre alergias ou restrições alimentares (opicional)"
                  className="form-input bbq-input h-20 resize-none"
                  {...register('alergias', {
                    maxLength: {
                      value: 500,
                      message: 'Máximo 500 caracteres'
                    }
                  })}
                />
                {errors.alergias && (
                  <p className="form-error">{errors.alergias.message}</p>
                )}
              </div>

              {/* Endereço */}
              <FormInput
                label="Endereço Completo"
                placeholder="Rua, número, bairro, cidade, estado"
                error={errors.endereco?.message}
                {...register('endereco', {
                  maxLength: {
                    value: 500,
                    message: 'Endereço deve ter no máximo 500 caracteres'
                  }
                })}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Senha */}
                <div className="form-group">
                  <label className="form-label bbq-text-secondary">
                    Senha <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Mínimo 6 caracteres"
                      className={`form-input bbq-input pr-12 ${errors.senha ? 'border-red-500' : ''}`}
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
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.senha && (
                    <p className="form-error text-red-500">{errors.senha.message}</p>
                  )}
                </div>

                {/* Confirmar Senha */}
                <div className="form-group">
                  <label className="form-label bbq-text-secondary">
                    Confirmar Senha <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirme sua senha"
                      className={`form-input bbq-input pr-12 ${errors.confirmarSenha ? 'border-red-500' : ''}`}
                      {...register('confirmarSenha', {
                        required: 'Confirmação de senha é obrigatória',
                        validate: (value) =>
                          value === senha || 'As senhas não coincidem'
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-600 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmarSenha && (
                    <p className="form-error text-red-500">{errors.confirmarSenha.message}</p>
                  )}
                </div>
              </div>

              {/* Botão de Cadastro */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bbq-button text-white py-4 px-6 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span>Criando sua conta...</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-6 h-6" />
                    <span>Criar Minha Conta VIP</span>
                    <Star className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="px-8 pb-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Já tem uma conta?{' '}
                <Link
                  to="/login"
                  className="bbq-text-primary hover:bbq-text-secondary font-bold transition-colors"
                >
                  Entre agora
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Botão Voltar */}
        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-gray-600 hover:bbq-text-primary transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default RegistroChurrasco