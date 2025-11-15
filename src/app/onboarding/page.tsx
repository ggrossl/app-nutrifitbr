'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, Calendar, Ruler, Weight, Target, Activity, ChevronRight } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    height: '',
    weight: '',
    gender: '',
    goal: '',
    activityLevel: '',
  });

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Salvar dados e redirecionar para dashboard
      router.push('/');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-4 shadow-lg">
            <span className="text-3xl font-bold text-emerald-600">N</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">NutriFit BR</h1>
          <p className="text-white/90">Sua jornada de saúde começa aqui</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-white/80">Passo {step} de 5</span>
            <span className="text-sm text-white/80">{(step / 5) * 100}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-white h-full rounded-full transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          {/* Step 1: Dados Pessoais */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Bem-vindo(a)!</h2>
              <p className="text-gray-600 mb-6">Vamos começar com seus dados básicos</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nome completo</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateFormData('name', e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Seu nome"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => updateFormData('password', e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Mínimo 6 caracteres"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Dados Físicos */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Seus dados físicos</h2>
              <p className="text-gray-600 mb-6">Precisamos dessas informações para calcular suas metas</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Idade</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => updateFormData('age', e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Ex: 28"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Altura (cm)</label>
                  <div className="relative">
                    <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) => updateFormData('height', e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Ex: 165"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Peso atual (kg)</label>
                  <div className="relative">
                    <Weight className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.weight}
                      onChange={(e) => updateFormData('weight', e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Ex: 70"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Sexo biológico</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Masculino', 'Feminino', 'Outro'].map((gender) => (
                      <button
                        key={gender}
                        onClick={() => updateFormData('gender', gender)}
                        className={`py-3 rounded-xl font-semibold transition-all ${
                          formData.gender === gender
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {gender}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Objetivo */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Qual seu objetivo?</h2>
              <p className="text-gray-600 mb-6">Vamos personalizar seu plano baseado nisso</p>

              <div className="space-y-3">
                {[
                  { value: 'lose', label: 'Emagrecer', icon: Target, desc: 'Perder peso de forma saudável' },
                  { value: 'maintain', label: 'Manter Peso', icon: Activity, desc: 'Manter peso atual e saúde' },
                  { value: 'gain', label: 'Ganhar Massa', icon: Activity, desc: 'Ganhar músculos e força' },
                ].map((goal) => {
                  const Icon = goal.icon;
                  return (
                    <button
                      key={goal.value}
                      onClick={() => updateFormData('goal', goal.value)}
                      className={`w-full p-4 rounded-2xl text-left transition-all ${
                        formData.goal === goal.value
                          ? 'bg-emerald-600 text-white shadow-lg'
                          : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-6 h-6" />
                        <div className="flex-1">
                          <div className="font-semibold">{goal.label}</div>
                          <div className={`text-sm ${formData.goal === goal.value ? 'text-white/80' : 'text-gray-500'}`}>
                            {goal.desc}
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Nível de Atividade */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Nível de atividade</h2>
              <p className="text-gray-600 mb-6">Quão ativo você é no dia a dia?</p>

              <div className="space-y-3">
                {[
                  { value: 'sedentary', label: 'Sedentário', desc: 'Pouco ou nenhum exercício' },
                  { value: 'light', label: 'Levemente Ativo', desc: 'Exercício leve 1-3 dias/semana' },
                  { value: 'moderate', label: 'Moderadamente Ativo', desc: 'Exercício moderado 3-5 dias/semana' },
                  { value: 'active', label: 'Muito Ativo', desc: 'Exercício intenso 6-7 dias/semana' },
                  { value: 'very_active', label: 'Extremamente Ativo', desc: 'Exercício muito intenso diariamente' },
                ].map((level) => (
                  <button
                    key={level.value}
                    onClick={() => updateFormData('activityLevel', level.value)}
                    className={`w-full p-4 rounded-2xl text-left transition-all ${
                      formData.activityLevel === level.value
                        ? 'bg-emerald-600 text-white shadow-lg'
                        : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <div className="font-semibold mb-1">{level.label}</div>
                    <div className={`text-sm ${formData.activityLevel === level.value ? 'text-white/80' : 'text-gray-500'}`}>
                      {level.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Resumo */}
          {step === 5 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Tudo pronto! 🎉</h2>
              <p className="text-gray-600 mb-6">Calculamos suas metas personalizadas</p>

              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 mb-6">
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-emerald-600 mb-1">1.800</div>
                  <div className="text-sm text-gray-600">Calorias diárias recomendadas</div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">120g</div>
                    <div className="text-xs text-gray-600">Proteína</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">180g</div>
                    <div className="text-xs text-gray-600">Carboidratos</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">60g</div>
                    <div className="text-xs text-gray-600">Gorduras</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-600">
                <p>✅ Plano personalizado criado</p>
                <p>✅ Metas calculadas com base nos seus dados</p>
                <p>✅ Pronto para começar sua jornada</p>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Voltar
              </button>
            )}
            <button
              onClick={handleNext}
              className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              {step === 5 ? 'Começar' : 'Continuar'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-white/80 text-sm">
          Ao continuar, você concorda com nossos Termos de Uso e Política de Privacidade
        </div>
      </div>
    </div>
  );
}
