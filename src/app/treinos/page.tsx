'use client';

import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { Dumbbell, Play, Clock, Flame, Crown, ChevronRight, Home } from 'lucide-react';

interface Workout {
  id: string;
  name: string;
  description: string;
  duration: number;
  calories: number;
  exercises: number;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  location: 'Casa' | 'Academia';
  isPremium: boolean;
}

export default function TreinosPage() {
  const workouts: Workout[] = [
    {
      id: '1',
      name: 'Treino em Casa - Iniciante',
      description: 'Exercícios básicos sem equipamento para começar sua jornada',
      duration: 20,
      calories: 150,
      exercises: 8,
      difficulty: 'Iniciante',
      location: 'Casa',
      isPremium: false
    },
    {
      id: '2',
      name: 'HIIT Queima Gordura',
      description: 'Treino intervalado de alta intensidade para máxima queima calórica',
      duration: 30,
      calories: 350,
      exercises: 10,
      difficulty: 'Intermediário',
      location: 'Casa',
      isPremium: true
    },
    {
      id: '3',
      name: 'Hipertrofia - Peito e Tríceps',
      description: 'Treino focado em ganho de massa muscular para membros superiores',
      duration: 45,
      calories: 280,
      exercises: 12,
      difficulty: 'Intermediário',
      location: 'Academia',
      isPremium: true
    },
    {
      id: '4',
      name: 'Treino Funcional Completo',
      description: 'Exercícios funcionais para todo o corpo e melhora da mobilidade',
      duration: 35,
      calories: 250,
      exercises: 10,
      difficulty: 'Intermediário',
      location: 'Casa',
      isPremium: false
    },
    {
      id: '5',
      name: 'Pernas e Glúteos - Avançado',
      description: 'Treino intenso para membros inferiores com foco em hipertrofia',
      duration: 50,
      calories: 320,
      exercises: 14,
      difficulty: 'Avançado',
      location: 'Academia',
      isPremium: true
    },
    {
      id: '6',
      name: 'Yoga para Iniciantes',
      description: 'Sequência suave de yoga para flexibilidade e relaxamento',
      duration: 25,
      calories: 120,
      exercises: 12,
      difficulty: 'Iniciante',
      location: 'Casa',
      isPremium: true
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Iniciante': return 'text-emerald-600 bg-emerald-50';
      case 'Intermediário': return 'text-amber-600 bg-amber-50';
      case 'Avançado': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Treinos</h2>
          <p className="text-gray-600 mt-1">Escolha seu treino e comece agora</p>
        </div>

        {/* Estatísticas da Semana */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-2">Esta Semana</div>
          <div className="flex items-end justify-between">
            <div>
              <div className="text-3xl font-bold">3</div>
              <div className="text-sm opacity-90">treinos completos</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">850</div>
              <div className="text-sm opacity-90">kcal queimadas</div>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-emerald-600 text-white rounded-full text-sm font-semibold whitespace-nowrap">
            Todos
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap border border-gray-200 flex items-center gap-1">
            <Home className="w-4 h-4" />
            Casa
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap border border-gray-200 flex items-center gap-1">
            <Dumbbell className="w-4 h-4" />
            Academia
          </button>
        </div>

        {/* Lista de Treinos */}
        <div className="space-y-4 mb-6">
          {workouts.map((workout) => (
            <div key={workout.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {workout.isPremium && (
                <div className="bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 flex items-center gap-2">
                  <Crown className="w-4 h-4 text-white" />
                  <span className="text-xs font-semibold text-white">TREINO PREMIUM</span>
                </div>
              )}
              
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{workout.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{workout.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-full">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-medium text-gray-700">{workout.duration} min</span>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-full">
                    <Flame className="w-4 h-4 text-orange-600" />
                    <span className="text-xs font-medium text-gray-700">{workout.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-full">
                    <Dumbbell className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-medium text-gray-700">{workout.exercises} exercícios</span>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${getDifficultyColor(workout.difficulty)}`}>
                    <span className="text-xs font-medium">{workout.difficulty}</span>
                  </div>
                  <div className="px-3 py-1 bg-gray-50 rounded-full">
                    <span className="text-xs font-medium text-gray-700">{workout.location}</span>
                  </div>
                </div>

                <button className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  workout.isPremium
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:shadow-lg'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}>
                  {workout.isPremium ? (
                    <>
                      <Crown className="w-5 h-5" />
                      Desbloquear com Premium
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Iniciar Treino
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Banner Premium */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Crown className="w-6 h-6" />
            <h3 className="text-xl font-bold">Acesse Todos os Treinos</h3>
          </div>
          <p className="text-sm opacity-90 mb-4">
            Desbloqueie treinos exclusivos, programas personalizados e acompanhamento de evolução
          </p>
          <button className="w-full bg-white text-purple-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            Assinar Premium - R$ 24,90/mês
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
