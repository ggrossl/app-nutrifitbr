'use client';

import { useState, useEffect } from 'react';
import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { Flame, Droplet, TrendingDown, Clock, Dumbbell, BookOpen, ChevronRight, Crown, Target } from 'lucide-react';
import Link from 'next/link';
import { loadPlanConfig, PlanConfig } from '@/lib/planConfig';

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Gratuito');
  const [planConfig, setPlanConfig] = useState<PlanConfig | null>(null);

  useEffect(() => {
    setMounted(true);
    
    // Carregar plano selecionado e configuração
    const savedPlan = localStorage.getItem('selectedPlan');
    const config = loadPlanConfig();
    
    if (savedPlan) {
      setSelectedPlan(savedPlan);
    }
    
    if (config) {
      setPlanConfig(config);
    }
  }, []);

  // Usar dados do plano configurado ou dados mockados
  const dailyGoals = planConfig ? {
    calories: planConfig.calories,
    protein: planConfig.protein,
    carbs: planConfig.carbs,
    fat: planConfig.fat,
    water: planConfig.water,
  } : {
    calories: 1800,
    protein: 120,
    carbs: 180,
    fat: 60,
    water: 2500,
  };

  // Dados mockados do usuário (consumo atual)
  const userData = {
    name: 'Maria',
    caloriesConsumed: 1450,
    proteinConsumed: 85,
    carbsConsumed: 150,
    fatConsumed: 45,
    waterConsumed: 1500,
    weight: 68.5,
    fastingActive: true,
    fastingTimeRemaining: 14400, // 4 horas em segundos
  };

  const caloriesPercent = (userData.caloriesConsumed / dailyGoals.calories) * 100;
  const proteinPercent = (userData.proteinConsumed / dailyGoals.protein) * 100;
  const carbsPercent = (userData.carbsConsumed / dailyGoals.carbs) * 100;
  const fatPercent = (userData.fatConsumed / dailyGoals.fat) * 100;
  const waterPercent = (userData.waterConsumed / dailyGoals.water) * 100;

  const formatFastingTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        {/* Saudação */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Olá, {userData.name}! 👋</h2>
          <p className="text-gray-600 mt-1">Vamos continuar sua jornada de saúde hoje</p>
        </div>

        {/* Badge do Plano Atual */}
        {selectedPlan !== 'Gratuito' && (
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-4 mb-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6" />
                <div>
                  <div className="font-bold text-lg">Plano {selectedPlan}</div>
                  <div className="text-sm opacity-90">Metas personalizadas ativas!</div>
                </div>
              </div>
              <Link href="/dieta">
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                  Ver Dieta
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* Card de Metas Diárias */}
        {planConfig && (
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5" />
              <span className="font-semibold">Suas Metas de Hoje</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <div className="text-xs opacity-90 mb-1">Calorias</div>
                <div className="text-2xl font-bold">{dailyGoals.calories}</div>
                <div className="text-xs opacity-75">kcal</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <div className="text-xs opacity-90 mb-1">Água</div>
                <div className="text-2xl font-bold">{dailyGoals.water}</div>
                <div className="text-xs opacity-75">ml</div>
              </div>
            </div>
          </div>
        )}

        {/* Card Principal - Calorias */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 mb-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-6 h-6" />
              <span className="font-semibold">Calorias Hoje</span>
            </div>
            <span className="text-sm opacity-90">Meta diária</span>
          </div>
          
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="text-4xl font-bold">{userData.caloriesConsumed}</div>
              <div className="text-sm opacity-90">de {dailyGoals.calories} kcal</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-semibold">{dailyGoals.calories - userData.caloriesConsumed}</div>
              <div className="text-xs opacity-90">restantes</div>
            </div>
          </div>

          {/* Barra de progresso */}
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-white h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(caloriesPercent, 100)}%` }}
            />
          </div>
        </div>

        {/* Macros */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Proteína</div>
            <div className="text-xl font-bold text-blue-600">{userData.proteinConsumed}g</div>
            <div className="text-xs text-gray-400">de {dailyGoals.protein}g</div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
              <div 
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${Math.min(proteinPercent, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Carboidratos</div>
            <div className="text-xl font-bold text-orange-600">{userData.carbsConsumed}g</div>
            <div className="text-xs text-gray-400">de {dailyGoals.carbs}g</div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
              <div 
                className="bg-orange-600 h-full rounded-full"
                style={{ width: `${Math.min(carbsPercent, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Gorduras</div>
            <div className="text-xl font-bold text-purple-600">{userData.fatConsumed}g</div>
            <div className="text-xs text-gray-400">de {dailyGoals.fat}g</div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
              <div 
                className="bg-purple-600 h-full rounded-full"
                style={{ width: `${Math.min(fatPercent, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Água e Peso */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Droplet className="w-5 h-5 text-cyan-500" />
              <span className="text-sm font-semibold text-gray-700">Água</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{userData.waterConsumed}ml</div>
            <div className="text-xs text-gray-500 mb-2">de {dailyGoals.water}ml</div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className="bg-cyan-500 h-full rounded-full"
                style={{ width: `${Math.min(waterPercent, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-semibold text-gray-700">Peso Atual</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{userData.weight} kg</div>
            <div className="text-xs text-emerald-600 font-medium">-2.5 kg este mês</div>
          </div>
        </div>

        {/* Treinos Recomendados */}
        {planConfig && planConfig.workoutTypes.length > 0 && (
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-5 mb-6 border border-orange-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-orange-600" />
                <h3 className="font-bold text-gray-900">Treinos desta Semana</h3>
              </div>
              <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full font-semibold">
                {planConfig.workoutsPerWeek}x
              </span>
            </div>
            <div className="space-y-2">
              {planConfig.workoutTypes.slice(0, 3).map((workout, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  <span>{workout}</span>
                </div>
              ))}
            </div>
            <Link href="/treino">
              <button className="w-full mt-3 bg-orange-600 text-white py-2 rounded-xl font-semibold text-sm hover:bg-orange-700 transition-colors">
                Ver Todos os Treinos
              </button>
            </Link>
          </div>
        )}

        {/* Jejum Intermitente */}
        {userData.fastingActive && (
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">Jejum Intermitente 16:8</span>
              </div>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">Ativo</span>
            </div>
            <div className="text-3xl font-bold mb-1">{formatFastingTime(userData.fastingTimeRemaining)}</div>
            <div className="text-sm opacity-90">restantes para completar o jejum</div>
          </div>
        )}

        {/* Ações Rápidas */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Ações Rápidas</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/diario" className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
                <BookOpen className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="font-semibold text-gray-900">Adicionar Refeição</div>
              <div className="text-xs text-gray-500 mt-1">Registre o que comeu</div>
            </Link>

            <Link href="/treino" className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
                <Dumbbell className="w-6 h-6 text-orange-600" />
              </div>
              <div className="font-semibold text-gray-900">Iniciar Treino</div>
              <div className="text-xs text-gray-500 mt-1">Comece a se exercitar</div>
            </Link>
          </div>
        </div>

        {/* Lição do Dia */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 mb-6 border border-amber-200">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-xs text-amber-600 font-semibold mb-1">LIÇÃO DO DIA</div>
              <h4 className="font-bold text-gray-900">A Importância da Hidratação</h4>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Beber água adequadamente ajuda no metabolismo, controle de apetite e recuperação muscular. Mantenha-se hidratado!
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
