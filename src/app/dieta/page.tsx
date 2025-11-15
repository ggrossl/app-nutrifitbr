'use client';

import { useState, useEffect } from 'react';
import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { loadPlanConfig, PlanConfig, FoodSuggestion } from '@/lib/planConfig';
import { Coffee, Sun, Moon, Apple, ChevronDown, ChevronUp, RefreshCw, Target, Flame, Droplet } from 'lucide-react';

export default function DietaPage() {
  const [planConfig, setPlanConfig] = useState<PlanConfig | null>(null);
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);

  useEffect(() => {
    const config = loadPlanConfig();
    setPlanConfig(config);
  }, []);

  if (!planConfig) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <TopNav />
        
        <main className="pt-20 px-4 max-w-lg mx-auto">
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Apple className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Nenhum Plano Ativo</h2>
            <p className="text-gray-600 mb-6">
              Selecione um plano na aba "Planos" para ver sua dieta personalizada
            </p>
          </div>
        </main>

        <BottomNav />
      </div>
    );
  }

  const meals = [
    { id: 'breakfast', name: 'Café da Manhã', icon: Coffee, color: 'from-amber-400 to-orange-500', foods: planConfig.mealPlan.breakfast },
    { id: 'lunch', name: 'Almoço', icon: Sun, color: 'from-emerald-400 to-green-500', foods: planConfig.mealPlan.lunch },
    { id: 'dinner', name: 'Jantar', icon: Moon, color: 'from-indigo-400 to-purple-500', foods: planConfig.mealPlan.dinner },
    { id: 'snacks', name: 'Lanches', icon: Apple, color: 'from-pink-400 to-rose-500', foods: planConfig.mealPlan.snacks },
  ];

  const toggleMeal = (mealId: string) => {
    setExpandedMeal(expandedMeal === mealId ? null : mealId);
  };

  const calculateMealTotals = (foods: FoodSuggestion[]) => {
    return foods.reduce(
      (acc, food) => ({
        calories: acc.calories + food.calories,
        protein: acc.protein + food.protein,
        carbs: acc.carbs + food.carbs,
        fat: acc.fat + food.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Plano Alimentar</h2>
          <p className="text-gray-600 mt-1">Dieta personalizada para {planConfig.name}</p>
        </div>

        {/* Metas Diárias */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-6 h-6" />
            <h3 className="font-bold text-lg">Suas Metas Diárias</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-4 h-4" />
                <span className="text-xs opacity-90">Calorias</span>
              </div>
              <div className="text-2xl font-bold">{planConfig.calories}</div>
              <div className="text-xs opacity-75">kcal/dia</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Droplet className="w-4 h-4" />
                <span className="text-xs opacity-90">Água</span>
              </div>
              <div className="text-2xl font-bold">{planConfig.water}</div>
              <div className="text-xs opacity-75">ml/dia</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 text-center">
              <div className="text-lg font-bold">{planConfig.protein}g</div>
              <div className="text-xs opacity-75">Proteína</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 text-center">
              <div className="text-lg font-bold">{planConfig.carbs}g</div>
              <div className="text-xs opacity-75">Carbos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 text-center">
              <div className="text-lg font-bold">{planConfig.fat}g</div>
              <div className="text-xs opacity-75">Gordura</div>
            </div>
          </div>
        </div>

        {/* Informações do Plano */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-blue-900 mb-1">Treinos Recomendados</h4>
              <p className="text-sm text-blue-700">
                {planConfig.workoutsPerWeek}x por semana: {planConfig.workoutTypes.slice(0, 2).join(', ')}
                {planConfig.workoutTypes.length > 2 && ` e mais ${planConfig.workoutTypes.length - 2}`}
              </p>
            </div>
          </div>
        </div>

        {/* Refeições */}
        <div className="space-y-3 mb-6">
          {meals.map((meal) => {
            const Icon = meal.icon;
            const isExpanded = expandedMeal === meal.id;
            const totals = calculateMealTotals(meal.foods);

            return (
              <div key={meal.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleMeal(meal.id)}
                  className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${meal.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">{meal.name}</div>
                      <div className="text-sm text-gray-500">
                        {totals.calories} kcal • {meal.foods.length} alimentos
                      </div>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="border-t border-gray-100 p-4">
                    {/* Resumo Nutricional da Refeição */}
                    <div className="bg-gray-50 rounded-xl p-3 mb-4">
                      <div className="grid grid-cols-4 gap-2 text-center">
                        <div>
                          <div className="text-sm font-bold text-emerald-600">{totals.calories}</div>
                          <div className="text-xs text-gray-500">kcal</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-blue-600">{totals.protein.toFixed(1)}g</div>
                          <div className="text-xs text-gray-500">Prot</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-orange-600">{totals.carbs.toFixed(1)}g</div>
                          <div className="text-xs text-gray-500">Carb</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-purple-600">{totals.fat.toFixed(1)}g</div>
                          <div className="text-xs text-gray-500">Gord</div>
                        </div>
                      </div>
                    </div>

                    {/* Lista de Alimentos */}
                    <div className="space-y-3">
                      {meal.foods.map((food, index) => (
                        <div key={index} className="border-l-4 border-emerald-500 pl-3">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-semibold text-gray-900">{food.name}</div>
                              <div className="text-sm text-gray-600">{food.amount}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-bold text-emerald-600">{food.calories} kcal</div>
                            </div>
                          </div>

                          <div className="flex gap-3 text-xs text-gray-500 mb-2">
                            <span>P: {food.protein}g</span>
                            <span>C: {food.carbs}g</span>
                            <span>G: {food.fat}g</span>
                          </div>

                          {/* Substituições */}
                          {food.alternatives.length > 0 && (
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mt-2">
                              <div className="text-xs font-semibold text-amber-800 mb-1">
                                Substituições:
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {food.alternatives.map((alt, altIndex) => (
                                  <span
                                    key={altIndex}
                                    className="text-xs bg-white text-amber-700 px-2 py-1 rounded-full border border-amber-300"
                                  >
                                    {alt}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dicas */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 mb-6 border border-purple-200">
          <h4 className="font-bold text-purple-900 mb-3">💡 Dicas Importantes</h4>
          <ul className="space-y-2 text-sm text-purple-800">
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">•</span>
              <span>Use as substituições para variar sua dieta e evitar monotonia</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">•</span>
              <span>Beba água regularmente ao longo do dia ({planConfig.water}ml)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">•</span>
              <span>Registre suas refeições no Diário para acompanhar seu progresso</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">•</span>
              <span>Ajuste as porções conforme sua fome e necessidade</span>
            </li>
          </ul>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
