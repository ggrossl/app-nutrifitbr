'use client';

import { useState, useEffect } from 'react';
import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { TrendingDown, Zap, Heart, Crown, ChevronRight, Check, X } from 'lucide-react';
import { savePlanConfig } from '@/lib/planConfig';

interface DietPlan {
  id: string;
  name: string;
  description: string;
  calories: number;
  duration: string;
  difficulty: 'Fácil' | 'Moderado' | 'Avançado';
  category: 'Emagrecimento' | 'Ganho de Massa' | 'Low Carb' | 'Manutenção';
  isPremium: boolean;
  benefits: string[];
}

export default function PlanosPage() {
  const [selectedFilter, setSelectedFilter] = useState('Todos');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    // Carregar plano selecionado e dados do usuário
    const savedPlan = localStorage.getItem('selectedPlan');
    const savedUserData = localStorage.getItem('userData');
    
    if (savedPlan) {
      setSelectedPlan(savedPlan);
    }
    
    if (savedUserData) {
      setUserData(JSON.parse(savedUserData));
    }
  }, []);

  const plans: DietPlan[] = [
    {
      id: '1',
      name: 'Emagrecimento Saudável',
      description: 'Plano balanceado para perda de peso gradual e sustentável',
      calories: 1600,
      duration: '12 semanas',
      difficulty: 'Fácil',
      category: 'Emagrecimento',
      isPremium: false,
      benefits: ['Déficit calórico controlado', 'Refeições balanceadas', 'Receitas brasileiras']
    },
    {
      id: '2',
      name: 'Emagrecimento Acelerado',
      description: 'Déficit calórico maior para resultados mais rápidos',
      calories: 1400,
      duration: '8 semanas',
      difficulty: 'Moderado',
      category: 'Emagrecimento',
      isPremium: true,
      benefits: ['Déficit de 25%', 'Resultados rápidos', 'Acompanhamento nutricional', 'Receitas exclusivas']
    },
    {
      id: '3',
      name: 'Ganho de Massa Muscular',
      description: 'Dieta hipercalórica com foco em proteínas para hipertrofia',
      calories: 2400,
      duration: '16 semanas',
      difficulty: 'Moderado',
      category: 'Ganho de Massa',
      isPremium: true,
      benefits: ['Alta proteína', 'Superávit calórico', 'Timing nutricional', 'Suplementação']
    },
    {
      id: '4',
      name: 'Ganho de Massa Limpo',
      description: 'Hipertrofia com mínimo ganho de gordura',
      calories: 2200,
      duration: '20 semanas',
      difficulty: 'Avançado',
      category: 'Ganho de Massa',
      isPremium: true,
      benefits: ['Superávit moderado', 'Alimentos limpos', 'Controle de macros', 'Cardio estratégico']
    },
    {
      id: '5',
      name: 'Low Carb Brasileiro',
      description: 'Redução de carboidratos com alimentos típicos do Brasil',
      calories: 1400,
      duration: '8 semanas',
      difficulty: 'Moderado',
      category: 'Low Carb',
      isPremium: true,
      benefits: ['Baixo carboidrato', 'Cetose nutricional', 'Receitas adaptadas', 'Controle glicêmico']
    },
    {
      id: '6',
      name: 'Low Carb Intensivo',
      description: 'Protocolo cetogênico para máxima queima de gordura',
      calories: 1300,
      duration: '6 semanas',
      difficulty: 'Avançado',
      category: 'Low Carb',
      isPremium: true,
      benefits: ['Cetose profunda', 'Queima acelerada', 'Suplementação específica', 'Monitoramento']
    },
    {
      id: '7',
      name: 'Manutenção Equilibrada',
      description: 'Mantenha seu peso ideal com alimentação balanceada',
      calories: 2000,
      duration: 'Contínuo',
      difficulty: 'Fácil',
      category: 'Manutenção',
      isPremium: false,
      benefits: ['Equilíbrio nutricional', 'Flexibilidade alimentar', 'Sustentável']
    },
  ];

  const filters = ['Todos', 'Emagrecimento', 'Ganho de Massa', 'Low Carb'];

  const filteredPlans = plans.filter(plan => {
    if (selectedFilter === 'Todos') return true;
    return plan.category === selectedFilter;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fácil': return 'text-emerald-600 bg-emerald-50';
      case 'Moderado': return 'text-amber-600 bg-amber-50';
      case 'Avançado': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const handlePlanClick = (plan: DietPlan) => {
    if (plan.isPremium) {
      setShowPremiumModal(true);
    } else {
      // Verificar se usuário está logado
      if (!userData) {
        alert('Por favor, faça login na aba Perfil para ativar um plano personalizado.');
        return;
      }

      // Salvar configuração do plano
      savePlanConfig(plan.name, userData);
      setSelectedPlan(plan.name);
      
      alert(`✅ Plano "${plan.name}" ativado com sucesso!\n\n🎯 Suas metas foram calculadas automaticamente\n📊 Veja sua dieta personalizada na aba "Dieta"\n💪 Treinos recomendados na aba "Treino"`);
    }
  };

  const handlePremiumSubscribe = () => {
    alert('Redirecionando para página de assinatura Premium...');
    setShowPremiumModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Planos de Dieta</h2>
          <p className="text-gray-600 mt-1">Escolha o plano ideal para seu objetivo</p>
        </div>

        {/* Filtros */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                selectedFilter === filter
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Lista de Planos */}
        <div className="space-y-4 mb-6">
          {filteredPlans.map((plan) => (
            <div key={plan.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {plan.isPremium && (
                <div className="bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 flex items-center gap-2">
                  <Crown className="w-4 h-4 text-white" />
                  <span className="text-xs font-semibold text-white">PLANO PREMIUM</span>
                </div>
              )}
              
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{plan.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{plan.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-full">
                    <Zap className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-medium text-gray-700">{plan.calories} kcal/dia</span>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-full">
                    <Heart className="w-4 h-4 text-pink-600" />
                    <span className="text-xs font-medium text-gray-700">{plan.duration}</span>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${getDifficultyColor(plan.difficulty)}`}>
                    <span className="text-xs font-medium">{plan.difficulty}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {plan.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{benefit}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => handlePlanClick(plan)}
                  className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                    plan.isPremium
                      ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:shadow-lg'
                      : selectedPlan === plan.name
                      ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-600'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {plan.isPremium ? (
                    <>
                      <Crown className="w-5 h-5" />
                      Desbloquear com Premium
                    </>
                  ) : selectedPlan === plan.name ? (
                    <>
                      <Check className="w-5 h-5" />
                      Plano Ativo
                    </>
                  ) : (
                    <>
                      Usar este Plano
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredPlans.length === 0 && (
          <div className="text-center py-12">
            <TrendingDown className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Nenhum plano disponível neste filtro</p>
          </div>
        )}

        {/* Banner Premium */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Crown className="w-6 h-6" />
            <h3 className="text-xl font-bold">Desbloqueie Todos os Planos</h3>
          </div>
          <p className="text-sm opacity-90 mb-4">
            Acesse planos exclusivos, receitas personalizadas e acompanhamento nutricional completo
          </p>
          <button 
            onClick={handlePremiumSubscribe}
            className="w-full bg-white text-purple-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Assinar Premium - R$ 24,90/mês
          </button>
        </div>
      </main>

      {/* Modal Premium */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-amber-500" />
                <h3 className="text-xl font-bold text-gray-900">Premium Necessário</h3>
              </div>
              <button 
                onClick={() => setShowPremiumModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <p className="text-gray-600 mb-6">
              Este plano está disponível apenas para assinantes Premium. Assine agora e tenha acesso a todos os planos exclusivos!
            </p>

            <div className="space-y-3">
              <button 
                onClick={handlePremiumSubscribe}
                className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Assinar Premium - R$ 24,90/mês
              </button>
              <button 
                onClick={() => setShowPremiumModal(false)}
                className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Talvez Depois
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
