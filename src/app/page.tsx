'use client';

import { useState, useEffect } from 'react';
import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { Flame, Droplet, TrendingDown, Clock, Dumbbell, BookOpen, ChevronRight, Crown, Target, Plus, Minus, Settings } from 'lucide-react';
import Link from 'next/link';
import { loadPlanConfig, PlanConfig } from '@/lib/planConfig';

// Lições do dia (rotativas)
const dailyLessons = [
  {
    title: 'A Importância da Hidratação',
    content: 'Beber água adequadamente ajuda no metabolismo, controle de apetite e recuperação muscular. Mantenha-se hidratado!'
  },
  {
    title: 'Proteína em Cada Refeição',
    content: 'Distribuir proteína ao longo do dia otimiza a síntese muscular e aumenta a saciedade, facilitando o controle do peso.'
  },
  {
    title: 'Durma Bem, Emagreça Melhor',
    content: 'O sono adequado (7-9h) regula hormônios da fome e saciedade, sendo essencial para resultados duradouros.'
  },
  {
    title: 'Carboidratos Não São Vilões',
    content: 'Carboidratos fornecem energia para treinos intensos. Escolha fontes integrais e ajuste a quantidade ao seu objetivo.'
  },
  {
    title: 'Consistência > Perfeição',
    content: 'Resultados vêm da consistência, não da perfeição. Pequenos hábitos diários geram grandes transformações.'
  },
  {
    title: 'Gorduras Saudáveis São Essenciais',
    content: 'Abacate, castanhas e azeite fornecem gorduras essenciais para hormônios, saciedade e absorção de vitaminas.'
  },
  {
    title: 'Coma Devagar e Mastigue Bem',
    content: 'Mastigar bem e comer devagar melhora a digestão e aumenta a saciedade, ajudando no controle das porções.'
  }
];

interface FastingConfig {
  duration: number; // horas de jejum
  startTime: string; // hora de início (HH:MM)
  endTime: string; // hora de término (HH:MM)
}

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Gratuito');
  const [planConfig, setPlanConfig] = useState<PlanConfig | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [dailyLesson, setDailyLesson] = useState(dailyLessons[0]);
  const [showFastingModal, setShowFastingModal] = useState(false);
  const [fastingConfig, setFastingConfig] = useState<FastingConfig>({
    duration: 16,
    startTime: '20:00',
    endTime: '12:00'
  });
  const [fastingActive, setFastingActive] = useState(false);

  // Carregar dados consumidos do diário
  const [consumedData, setConsumedData] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    water: 0
  });

  useEffect(() => {
    setMounted(true);
    
    // Carregar plano selecionado e configuração
    const savedPlan = localStorage.getItem('selectedPlan');
    const config = loadPlanConfig();
    const savedUserData = localStorage.getItem('userData');
    
    if (savedPlan) {
      setSelectedPlan(savedPlan);
    }
    
    if (config) {
      setPlanConfig(config);
    }

    if (savedUserData) {
      try {
        setUserData(JSON.parse(savedUserData));
      } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
      }
    }

    // Carregar lição do dia (baseada no dia do ano)
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    setDailyLesson(dailyLessons[dayOfYear % dailyLessons.length]);

    // Carregar configuração de jejum
    const savedFastingConfig = localStorage.getItem('fastingConfig');
    const savedFastingActive = localStorage.getItem('fastingActive');
    
    if (savedFastingConfig) {
      setFastingConfig(JSON.parse(savedFastingConfig));
    }
    
    if (savedFastingActive === 'true') {
      setFastingActive(true);
    }

    // Carregar dados consumidos do localStorage (simulando integração com diário)
    loadConsumedData();
  }, []);

  const loadConsumedData = () => {
    // Aqui você pode integrar com o sistema de diário real
    // Por enquanto, vamos simular com dados do localStorage
    const today = new Date().toISOString().split('T')[0];
    const diaryData = localStorage.getItem(`diary-${today}`);
    
    if (diaryData) {
      try {
        const data = JSON.parse(diaryData);
        setConsumedData(data);
      } catch (error) {
        console.error('Erro ao carregar dados do diário:', error);
      }
    }
  };

  const handleWaterAdd = (amount: number) => {
    const newWater = Math.max(0, consumedData.water + amount);
    const today = new Date().toISOString().split('T')[0];
    const updatedData = { ...consumedData, water: newWater };
    
    setConsumedData(updatedData);
    localStorage.setItem(`diary-${today}`, JSON.stringify(updatedData));
  };

  const saveFastingConfig = () => {
    localStorage.setItem('fastingConfig', JSON.stringify(fastingConfig));
    localStorage.setItem('fastingActive', 'true');
    setFastingActive(true);
    setShowFastingModal(false);
  };

  const calculateFastingTimeRemaining = () => {
    if (!fastingActive) return 0;
    
    const now = new Date();
    const [endHour, endMinute] = fastingConfig.endTime.split(':').map(Number);
    const endTime = new Date();
    endTime.setHours(endHour, endMinute, 0, 0);
    
    if (endTime < now) {
      endTime.setDate(endTime.getDate() + 1);
    }
    
    const diff = endTime.getTime() - now.getTime();
    return Math.max(0, Math.floor(diff / 1000));
  };

  const formatFastingTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  // Usar dados do plano configurado ou dados padrão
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

  const caloriesPercent = (consumedData.calories / dailyGoals.calories) * 100;
  const proteinPercent = (consumedData.protein / dailyGoals.protein) * 100;
  const carbsPercent = (consumedData.carbs / dailyGoals.carbs) * 100;
  const fatPercent = (consumedData.fat / dailyGoals.fat) * 100;
  const waterPercent = (consumedData.water / dailyGoals.water) * 100;

  const fastingTimeRemaining = calculateFastingTimeRemaining();

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        {/* Saudação */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Olá, {userData?.name || 'Usuário'}! 👋
          </h2>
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
              <div className="text-4xl font-bold">{consumedData.calories}</div>
              <div className="text-sm opacity-90">de {dailyGoals.calories} kcal</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-semibold">{dailyGoals.calories - consumedData.calories}</div>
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
            <div className="text-xl font-bold text-blue-600">{consumedData.protein.toFixed(1)}g</div>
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
            <div className="text-xl font-bold text-orange-600">{consumedData.carbs.toFixed(1)}g</div>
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
            <div className="text-xl font-bold text-purple-600">{consumedData.fat.toFixed(1)}g</div>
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
            <div className="text-2xl font-bold text-gray-900">{consumedData.water}ml</div>
            <div className="text-xs text-gray-500 mb-2">de {dailyGoals.water}ml</div>
            <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
              <div 
                className="bg-cyan-500 h-full rounded-full"
                style={{ width: `${Math.min(waterPercent, 100)}%` }}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleWaterAdd(250)}
                className="flex-1 bg-cyan-50 text-cyan-600 py-1.5 rounded-lg text-xs font-semibold hover:bg-cyan-100 transition-colors flex items-center justify-center gap-1"
              >
                <Plus className="w-3 h-3" />
                250ml
              </button>
              <button
                onClick={() => handleWaterAdd(-250)}
                className="bg-gray-100 text-gray-600 p-1.5 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Minus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-semibold text-gray-700">Peso Atual</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{userData?.weight || 70} kg</div>
            <div className="text-xs text-gray-500">Objetivo: {userData?.goal || 'Emagrecimento'}</div>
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
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">Jejum Intermitente {fastingConfig.duration}:{24 - fastingConfig.duration}</span>
            </div>
            <button
              onClick={() => setShowFastingModal(true)}
              className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
          {fastingActive ? (
            <>
              <div className="text-3xl font-bold mb-1">{formatFastingTime(fastingTimeRemaining)}</div>
              <div className="text-sm opacity-90">restantes para completar o jejum</div>
              <div className="text-xs opacity-75 mt-2">
                Início: {fastingConfig.startTime} • Término: {fastingConfig.endTime}
              </div>
            </>
          ) : (
            <>
              <div className="text-sm opacity-90 mb-3">Configure seu horário de jejum</div>
              <button
                onClick={() => setShowFastingModal(true)}
                className="w-full bg-white/20 hover:bg-white/30 py-2 rounded-lg font-semibold text-sm transition-colors"
              >
                Configurar Jejum
              </button>
            </>
          )}
        </div>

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
              <h4 className="font-bold text-gray-900">{dailyLesson.title}</h4>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {dailyLesson.content}
          </p>
        </div>
      </main>

      {/* Modal de Configuração de Jejum */}
      {showFastingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Configurar Jejum Intermitente</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duração do Jejum (horas)
                </label>
                <select
                  value={fastingConfig.duration}
                  onChange={(e) => setFastingConfig({ ...fastingConfig, duration: Number(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value={12}>12 horas (12:12)</option>
                  <option value={14}>14 horas (14:10)</option>
                  <option value={16}>16 horas (16:8)</option>
                  <option value={18}>18 horas (18:6)</option>
                  <option value={20}>20 horas (20:4)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Horário de Início do Jejum
                </label>
                <input
                  type="time"
                  value={fastingConfig.startTime}
                  onChange={(e) => setFastingConfig({ ...fastingConfig, startTime: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Horário de Término do Jejum
                </label>
                <input
                  type="time"
                  value={fastingConfig.endTime}
                  onChange={(e) => setFastingConfig({ ...fastingConfig, endTime: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowFastingModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={saveFastingConfig}
                className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
