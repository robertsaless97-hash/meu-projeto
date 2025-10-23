'use client'

import { useState } from 'react'
import { Eye, EyeOff, ArrowLeft, Shield, Smartphone, CreditCard, User, Lock } from 'lucide-react'

export default function CaixaLogin() {
  const [currentStep, setCurrentStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    cpf: '',
    password: '',
    cardNumber: '',
    registerNumber: '',
    verificationCode: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  }

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4')
  }

  const validateCPF = (cpf: string) => {
    const numbers = cpf.replace(/\D/g, '')
    return numbers.length === 11
  }

  const validateCardNumber = (cardNumber: string) => {
    const numbers = cardNumber.replace(/\D/g, '')
    return numbers.length === 16
  }

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value

    if (field === 'cpf') {
      formattedValue = formatCPF(value)
    } else if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value)
    }

    setFormData(prev => ({ ...prev, [field]: formattedValue }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleNext = () => {
    const newErrors: Record<string, string> = {}

    switch (currentStep) {
      case 1:
        if (!formData.cpf) {
          newErrors.cpf = 'CPF é obrigatório'
        } else if (!validateCPF(formData.cpf)) {
          newErrors.cpf = 'CPF inválido'
        }
        break
      case 2:
        if (!formData.password) {
          newErrors.password = 'Senha é obrigatória'
        } else if (formData.password.length < 6) {
          newErrors.password = 'Senha deve ter pelo menos 6 caracteres'
        }
        break
      case 3:
        if (!formData.cardNumber) {
          newErrors.cardNumber = 'Número do cartão é obrigatório'
        } else if (!validateCardNumber(formData.cardNumber)) {
          newErrors.cardNumber = 'Número do cartão inválido'
        }
        break
      case 4:
        if (!formData.registerNumber) {
          newErrors.registerNumber = 'Número de cadastro é obrigatório'
        } else if (formData.registerNumber.length < 8) {
          newErrors.registerNumber = 'Número de cadastro deve ter pelo menos 8 dígitos'
        }
        break
      case 5:
        if (!formData.verificationCode) {
          newErrors.verificationCode = 'Código de verificação é obrigatório'
        } else if (formData.verificationCode.length !== 6) {
          newErrors.verificationCode = 'Código deve ter 6 dígitos'
        }
        break
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    } else {
      // Simulate successful login
      alert('Login realizado com sucesso!')
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return <User className="w-6 h-6" />
      case 2: return <Lock className="w-6 h-6" />
      case 3: return <CreditCard className="w-6 h-6" />
      case 4: return <Shield className="w-6 h-6" />
      case 5: return <Smartphone className="w-6 h-6" />
      default: return null
    }
  }

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Informe seu CPF'
      case 2: return 'Digite sua senha'
      case 3: return 'Número do cartão'
      case 4: return 'Confirme seu cadastro'
      case 5: return 'Código de verificação'
      default: return ''
    }
  }

  const getStepDescription = (step: number) => {
    switch (step) {
      case 1: return 'Digite o CPF cadastrado na Caixa'
      case 2: return 'Informe sua senha de acesso'
      case 3: return 'Digite os números do seu cartão'
      case 4: return 'Confirme seu número de cadastro'
      case 5: return 'Digite o código enviado para seu celular'
      default: return ''
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col">
      {/* Header */}
      <div className="bg-blue-700 px-4 py-6 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-between">
          {currentStep > 1 && (
            <button
              onClick={handleBack}
              className="p-2 text-white hover:bg-blue-600 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <div className="flex-1 text-center">
            <h1 className="text-white text-xl font-bold">Caixa Cartões</h1>
            <p className="text-blue-100 text-sm">Acesso seguro</p>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white px-4 py-3 shadow-sm">
        <div className="max-w-md mx-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Etapa {currentStep} de 5</span>
            <span className="text-sm text-blue-600 font-medium">{Math.round((currentStep / 5) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / 5) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Step Icon and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4">
              <div className="text-blue-600">
                {getStepIcon(currentStep)}
              </div>
            </div>
            <h2 className="text-white text-2xl font-bold mb-2">{getStepTitle(currentStep)}</h2>
            <p className="text-blue-100">{getStepDescription(currentStep)}</p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            {/* Step 1: CPF */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    CPF
                  </label>
                  <input
                    type="text"
                    value={formData.cpf}
                    onChange={(e) => handleInputChange('cpf', e.target.value)}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      errors.cpf ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.cpf && <p className="text-red-500 text-sm mt-1">{errors.cpf}</p>}
                </div>
              </div>
            )}

            {/* Step 2: Password */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Senha
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      placeholder="Digite sua senha"
                      className={`w-full px-4 py-3 pr-12 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                        errors.password ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                </div>
              </div>
            )}

            {/* Step 3: Card Number */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Número do Cartão
                  </label>
                  <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      errors.cardNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                </div>
                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-blue-800 text-sm">
                    <Shield className="w-4 h-4 inline mr-2" />
                    Seus dados estão protegidos com criptografia de ponta a ponta
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Register Number */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Número de Cadastro
                  </label>
                  <input
                    type="text"
                    value={formData.registerNumber}
                    onChange={(e) => handleInputChange('registerNumber', e.target.value)}
                    placeholder="Digite seu número de cadastro"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      errors.registerNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.registerNumber && <p className="text-red-500 text-sm mt-1">{errors.registerNumber}</p>}
                </div>
                <div className="bg-yellow-50 p-4 rounded-xl">
                  <p className="text-yellow-800 text-sm">
                    Este é o número que você recebeu no momento do cadastro na Caixa
                  </p>
                </div>
              </div>
            )}

            {/* Step 5: Verification Code */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Código de Verificação
                  </label>
                  <input
                    type="text"
                    value={formData.verificationCode}
                    onChange={(e) => handleInputChange('verificationCode', e.target.value)}
                    placeholder="000000"
                    maxLength={6}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-center text-2xl tracking-widest ${
                      errors.verificationCode ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.verificationCode && <p className="text-red-500 text-sm mt-1">{errors.verificationCode}</p>}
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <p className="text-green-800 text-sm">
                    <Smartphone className="w-4 h-4 inline mr-2" />
                    Código enviado para o celular terminado em ****1234
                  </p>
                </div>
                <button className="w-full text-blue-600 text-sm font-medium py-2 hover:bg-blue-50 rounded-xl transition-colors">
                  Reenviar código
                </button>
              </div>
            )}

            {/* Continue Button */}
            <button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-[1.02] shadow-lg mt-6"
            >
              {currentStep === 5 ? 'Finalizar Login' : 'Continuar'}
            </button>
          </div>

          {/* Security Info */}
          <div className="mt-6 text-center">
            <p className="text-blue-100 text-sm">
              <Shield className="w-4 h-4 inline mr-1" />
              Conexão segura e criptografada
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-blue-800 px-4 py-4">
        <div className="max-w-md mx-auto text-center">
          <p className="text-blue-200 text-xs">
            © 2024 Caixa Econômica Federal - Todos os direitos reservados
          </p>
        </div>
      </div>
    </div>
  )
}
