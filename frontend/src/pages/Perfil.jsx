import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext'
import { Eye, EyeOff, Save, User, Lock } from 'lucide-react'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'

const Perfil = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const { user, atualizarUsuario, alterarSenha } = useAuth()

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: errorsProfile }
  } = useForm({
    defaultValues: {
      nome: user?.nome || '',
      email: user?.email || '',
      telefone: user?.telefone || '',
      endereco: user?.endereco || '',
      pronome: user?.pronome || '',
      data_nascimento: user?.data_nascimento || '',
      cpf: user?.cpf || ''
    }
  })

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    watch,
    reset: resetPassword,
    formState: { errors: errorsPassword }
  } = useForm()

  const novaSenha = watch('nova_senha')

  const onSubmitProfile = async (data) => {
    try {
      setIsLoading(true)
      await atualizarUsuario(data)
    } catch (error) {
      // Erro já é tratado no contexto
    } finally {
      setIsLoading(false)
    }
  }

  const onSubmitPassword = async (data) => {
    try {
      setIsChangingPassword(true)
      await alterarSenha(data.senha_atual, data.nova_senha)
      resetPassword()
    } catch (error) {
      // Erro já é tratado no contexto
    } finally {
      setIsChangingPassword(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-primary mb-2">
          Meu Perfil
        </h1>
        <p className="text-secondary">
          Gerencie suas informações pessoais e configurações de conta.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações Pessoais */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-primary">
                Informações Pessoais
              </h2>
            </div>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmitProfile(onSubmitProfile)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  label="Nome Completo"
                  placeholder="Seu nome completo"
                  required
                  error={errorsProfile.nome?.message}
                  {...registerProfile('nome', {
                    required: 'Nome é obrigatório',
                    minLength: {
                      value: 2,
                      message: 'Nome deve ter pelo menos 2 caracteres'
                    }
                  })}
                />

                <FormInput
                  label="CPF"
                  placeholder="000.000.000-00"
                  required
                  error={errorsProfile.cpf?.message}
                  {...registerProfile('cpf', {
                    required: 'CPF é obrigatório',
                    pattern: {
                      value: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
                      message: 'CPF deve estar no formato 000.000.000-00'
                    }
                  })}
                />

                <FormInput
                  label="Email"
                  type="email"
                  placeholder="seu@email.com"
                  required
                  error={errorsProfile.email?.message}
                  {...registerProfile('email', {
                    required: 'Email é obrigatório',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Email inválido'
                    }
                  })}
                />

                <FormInput
                  label="Telefone"
                  placeholder="(00) 00000-0000"
                  error={errorsProfile.telefone?.message}
                  {...registerProfile('telefone', {
                    pattern: {
                      value: /^\(\d{2}\)\s\d{4,5}-\d{4}$/,
                      message: 'Telefone deve estar no formato (00) 00000-0000'
                    }
                  })}
                />

                <FormInput
                  label="Data de Nascimento"
                  type="date"
                  error={errorsProfile.data_nascimento?.message}
                  {...registerProfile('data_nascimento')}
                />

                <FormInput
                  label="Pronome"
                  placeholder="ele/dele, ela/dela, etc."
                  error={errorsProfile.pronome?.message}
                  {...registerProfile('pronome', {
                    maxLength: {
                      value: 20,
                      message: 'Pronome deve ter no máximo 20 caracteres'
                    }
                  })}
                />
              </div>

              <FormInput
                label="Endereço"
                placeholder="Rua, número, bairro, cidade"
                error={errorsProfile.endereco?.message}
                {...registerProfile('endereco', {
                  maxLength: {
                    value: 500,
                    message: 'Endereço deve ter no máximo 500 caracteres'
                  }
                })}
              />

              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Salvar Alterações
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Alterar Senha */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-warning rounded-lg flex items-center justify-center">
                <Lock className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-primary">
                Alterar Senha
              </h2>
            </div>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmitPassword(onSubmitPassword)} className="space-y-4">
              {/* Senha Atual */}
              <div className="form-group">
                <label className="form-label">
                  Senha Atual <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    placeholder="Sua senha atual"
                    className={`form-input pr-12 ${errorsPassword.senha_atual ? 'border-error' : ''}`}
                    {...registerPassword('senha_atual', {
                      required: 'Senha atual é obrigatória'
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errorsPassword.senha_atual && (
                  <p className="form-error">{errorsPassword.senha_atual.message}</p>
                )}
              </div>

              {/* Nova Senha */}
              <div className="form-group">
                <label className="form-label">
                  Nova Senha <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="Mínimo 6 caracteres"
                    className={`form-input pr-12 ${errorsPassword.nova_senha ? 'border-error' : ''}`}
                    {...registerPassword('nova_senha', {
                      required: 'Nova senha é obrigatória',
                      minLength: {
                        value: 6,
                        message: 'Senha deve ter pelo menos 6 caracteres'
                      }
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errorsPassword.nova_senha && (
                  <p className="form-error">{errorsPassword.nova_senha.message}</p>
                )}
              </div>

              {/* Confirmar Nova Senha */}
              <div className="form-group">
                <label className="form-label">
                  Confirmar Nova Senha <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirme sua nova senha"
                    className={`form-input pr-12 ${errorsPassword.confirmar_senha ? 'border-error' : ''}`}
                    {...registerPassword('confirmar_senha', {
                      required: 'Confirmação de senha é obrigatória',
                      validate: (value) =>
                        value === novaSenha || 'As senhas não coincidem'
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
                {errorsPassword.confirmar_senha && (
                  <p className="form-error">{errorsPassword.confirmar_senha.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isChangingPassword}
                className="btn btn-warning w-full"
              >
                {isChangingPassword ? (
                  <>
                    <LoadingSpinner size="sm" />
                    Alterando senha...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Alterar Senha
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Perfil
