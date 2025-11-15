'use client';

import { Crown, Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function PremiumPage() {
  const features = [
    'Banco completo de alimentos brasileiros',
    'Todos os planos de dieta personalizados',
    'Todos os programas de treino',
    'Análise completa de micronutrientes',
    'Histórico ilimitado de peso e medidas',
    'Todos os protocolos de jejum intermitente',
    'Rastreamento de hábitos e psicologia',
    'Receitas exclusivas e personalizadas',
    'Gráficos e relatórios avançados',
    'Suporte prioritário',
    'Sem anúncios',
    'Atualizações exclusivas primeiro'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600">
      {/* Header */}
      <div className="pt-12 pb-8 px-4">
        <Link href="/" className="text-white/80 hover:text-white text-sm font-medium">
          ← Voltar
        </Link>
      </div>

      <main className="px-4 max-w-lg mx-auto pb-12">
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl mb-4 shadow-2xl">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">NutriFit Premium</h1>
          <p className="text-lg text-white/90">
            Desbloqueie todo o potencial da sua jornada de saúde
          </p>
        </div>

        {/* Planos */}
        <div className="space-y-4 mb-8">
          {/* Plano Anual - DESTAQUE */}
          <div className="bg-white rounded-3xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-emerald-400 to-emerald-600 text-white px-4 py-1 rounded-bl-2xl text-xs font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              MAIS POPULAR
            </div>
            
            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-1">Plano Anual</div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-5xl font-bold text-gray-900">R$ 199</span>
                <span className="text-gray-500 mb-2">,90/ano</span>
              </div>
              <div className="inline-block bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                Economize R$ 99 (33% OFF)
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Apenas R$ 16,66 por mês</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Cancele quando quiser</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>7 dias de garantia</span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all">
              Assinar Plano Anual
            </button>
          </div>

          {/* Plano Mensal */}
          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-1">Plano Mensal</div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-bold text-gray-900">R$ 24</span>
                <span className="text-gray-500 mb-1">,90/mês</span>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span>Cobrança mensal</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span>Cancele quando quiser</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span>7 dias de garantia</span>
              </div>
            </div>

            <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all">
              Assinar Plano Mensal
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mb-8">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Tudo que você ganha com Premium
          </h3>
          
          <div className="grid grid-cols-1 gap-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-white/90">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Garantia */}
        <div className="text-center text-white/80 text-sm">
          <p className="mb-2">
            🛡️ Garantia de 7 dias - Se não gostar, devolvemos seu dinheiro
          </p>
          <p>
            Pagamento seguro via Google Play ou App Store
          </p>
        </div>
      </main>
    </div>
  );
}
