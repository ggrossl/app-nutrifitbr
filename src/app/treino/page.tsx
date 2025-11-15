'use client';

import { useState } from 'react';
import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { Dumbbell, Clock, Flame, Play, CheckCircle2, ChevronRight, Trophy, TrendingUp } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  rest: string;
  completed: boolean;
}

interface Workout {
  id: string;
  name: string;
  duration: string;
  calories: number;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  exercises: Exercise[];
}

export default function TreinoPage() {
  const [activeWorkout, setActiveWorkout] = useState<string | null>(null);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());

  const workouts: Workout[] = [
    {
      id: '1',
      name: 'Treino de Peito e Tríceps',
      duration: '45 min',
      calories: 320,
      difficulty: 'Intermediário',
      exercises: [
        { id: '1-1', name: 'Supino Reto', sets: 4, reps: '8-12', rest: '90s', completed: false },
        { id: '1-2', name: 'Supino Inclinado', sets: 3, reps: '10-12', rest: '60s', completed: false },
        { id: '1-3', name: 'Crucifixo', sets: 3, reps: '12-15', rest: '60s', completed: false },
        { id: '1-4', name: 'Tríceps Testa', sets: 3, reps: '10-12', rest: '60s', completed: false },
        { id: '1-5', name: 'Tríceps Corda', sets: 3, reps: '12-15', rest: '45s', completed: false },
      ]
    },
    {
      id: '2',
      name: 'Treino de Costas e Bíceps',
      duration: '50 min',
      calories: 350,
      difficulty: 'Intermediário',
      exercises: [
        { id: '2-1', name: 'Barra Fixa', sets: 4, reps: '6-10', rest: '90s', completed: false },
        { id: '2-2', name: 'Remada Curvada', sets: 4, reps: '8-12', rest: '90s', completed: false },
        { id: '2-3', name: 'Pulldown', sets: 3, reps: '10-12', rest: '60s', completed: false },
        { id: '2-4', name: 'Rosca Direta', sets: 3, reps: '10-12', rest: '60s', completed: false },
        { id: '2-5', name: 'Rosca Martelo', sets: 3, reps: '12-15', rest: '45s', completed: false },
      ]
    },
    {
      id: '3',
      name: 'Treino de Pernas',
      duration: '60 min',
      calories: 420,
      difficulty: 'Avançado',
      exercises: [
        { id: '3-1', name: 'Agachamento Livre', sets: 4, reps: '8-12', rest: '120s', completed: false },
        { id: '3-2', name: 'Leg Press', sets: 4, reps: '10-15', rest: '90s', completed: false },
        { id: '3-3', name: 'Cadeira Extensora', sets: 3, reps: '12-15', rest: '60s', completed: false },
        { id: '3-4', name: 'Mesa Flexora', sets: 3, reps: '12-15', rest: '60s', completed: false },
        { id: '3-5', name: 'Panturrilha em Pé', sets: 4, reps: '15-20', rest: '45s', completed: false },
      ]
    },
    {
      id: '4',
      name: 'Treino de Ombros e Abdômen',
      duration: '40 min',
      calories: 280,
      difficulty: 'Intermediário',
      exercises: [
        { id: '4-1', name: 'Desenvolvimento', sets: 4, reps: '8-12', rest: '90s', completed: false },
        { id: '4-2', name: 'Elevação Lateral', sets: 3, reps: '12-15', rest: '60s', completed: false },
        { id: '4-3', name: 'Elevação Frontal', sets: 3, reps: '12-15', rest: '60s', completed: false },
        { id: '4-4', name: 'Abdominal Supra', sets: 3, reps: '15-20', rest: '45s', completed: false },
        { id: '4-5', name: 'Prancha', sets: 3, reps: '45-60s', rest: '45s', completed: false },
      ]
    },
    {
      id: '5',
      name: 'Treino HIIT Cardio',
      duration: '30 min',
      calories: 380,
      difficulty: 'Avançado',
      exercises: [
        { id: '5-1', name: 'Burpees', sets: 4, reps: '15', rest: '30s', completed: false },
        { id: '5-2', name: 'Mountain Climbers', sets: 4, reps: '30s', rest: '30s', completed: false },
        { id: '5-3', name: 'Jump Squats', sets: 4, reps: '15', rest: '30s', completed: false },
        { id: '5-4', name: 'High Knees', sets: 4, reps: '30s', rest: '30s', completed: false },
        { id: '5-5', name: 'Jumping Jacks', sets: 4, reps: '30s', rest: '30s', completed: false },
      ]
    },
    {
      id: '6',
      name: 'Treino Funcional',
      duration: '35 min',
      calories: 260,
      difficulty: 'Iniciante',
      exercises: [
        { id: '6-1', name: 'Flexão de Braço', sets: 3, reps: '10-15', rest: '60s', completed: false },
        { id: '6-2', name: 'Agachamento Livre', sets: 3, reps: '15-20', rest: '60s', completed: false },
        { id: '6-3', name: 'Prancha', sets: 3, reps: '30-45s', rest: '45s', completed: false },
        { id: '6-4', name: 'Afundo', sets: 3, reps: '12 cada', rest: '60s', completed: false },
        { id: '6-5', name: 'Polichinelo', sets: 3, reps: '30s', rest: '45s', completed: false },
      ]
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

  const toggleExercise = (exerciseId: string) => {
    setCompletedExercises(prev => {
      const newSet = new Set(prev);
      if (newSet.has(exerciseId)) {
        newSet.delete(exerciseId);
      } else {
        newSet.add(exerciseId);
      }
      return newSet;
    });
  };

  const startWorkout = (workoutId: string) => {
    setActiveWorkout(workoutId);
    setCompletedExercises(new Set());
  };

  const finishWorkout = () => {
    // Aqui você pode adicionar lógica para salvar o treino concluído
    alert('Treino concluído! Parabéns! 🎉');
    setActiveWorkout(null);
    setCompletedExercises(new Set());
  };

  if (activeWorkout) {
    const workout = workouts.find(w => w.id === activeWorkout);
    if (!workout) return null;

    const completedCount = workout.exercises.filter(ex => completedExercises.has(ex.id)).length;
    const progress = (completedCount / workout.exercises.length) * 100;

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <TopNav />
        
        <main className="pt-20 px-4 max-w-lg mx-auto">
          {/* Header do Treino Ativo */}
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 mb-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">{workout.name}</h2>
              <button 
                onClick={() => setActiveWorkout(null)}
                className="px-4 py-2 bg-white/20 rounded-lg text-sm font-semibold hover:bg-white/30 transition-colors"
              >
                Pausar
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="text-sm">{workout.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5" />
                <span className="text-sm">{workout.calories} kcal</span>
              </div>
            </div>

            {/* Barra de Progresso */}
            <div className="mb-2">
              <div className="flex justify-between text-sm mb-1">
                <span>Progresso</span>
                <span>{completedCount}/{workout.exercises.length} exercícios</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-white h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Lista de Exercícios */}
          <div className="space-y-3 mb-6">
            {workout.exercises.map((exercise, index) => {
              const isCompleted = completedExercises.has(exercise.id);
              
              return (
                <div 
                  key={exercise.id}
                  className={`bg-white rounded-2xl p-4 shadow-sm transition-all ${
                    isCompleted ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleExercise(exercise.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isCompleted 
                          ? 'bg-emerald-500 text-white' 
                          : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-semibold">{index + 1}</span>
                      )}
                    </button>

                    <div className="flex-1">
                      <h3 className={`font-bold mb-2 ${isCompleted ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                        {exercise.name}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-gray-500">Séries:</span>
                          <span className="font-semibold text-gray-700">{exercise.sets}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-gray-500">Reps:</span>
                          <span className="font-semibold text-gray-700">{exercise.reps}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-gray-500">Descanso:</span>
                          <span className="font-semibold text-gray-700">{exercise.rest}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Botão Finalizar */}
          {completedCount === workout.exercises.length && (
            <button 
              onClick={finishWorkout}
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all mb-6"
            >
              <Trophy className="w-6 h-6" />
              Finalizar Treino
            </button>
          )}
        </main>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Treinos</h2>
          <p className="text-gray-600 mt-1">Escolha seu treino e comece agora</p>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-center w-10 h-10 bg-emerald-100 rounded-xl mb-2 mx-auto">
              <Trophy className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">12</div>
              <div className="text-xs text-gray-500">Treinos</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-xl mb-2 mx-auto">
              <Flame className="w-5 h-5 text-orange-600" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">3.2k</div>
              <div className="text-xs text-gray-500">Calorias</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-xl mb-2 mx-auto">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">8h</div>
              <div className="text-xs text-gray-500">Tempo</div>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-orange-600 text-white rounded-full text-sm font-semibold whitespace-nowrap">
            Todos
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap border border-gray-200">
            Musculação
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap border border-gray-200">
            Cardio
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-semibold whitespace-nowrap border border-gray-200">
            Funcional
          </button>
        </div>

        {/* Lista de Treinos */}
        <div className="space-y-4 mb-6">
          {workouts.map((workout) => (
            <div key={workout.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{workout.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(workout.difficulty)}`}>
                        {workout.difficulty}
                      </span>
                    </div>
                  </div>
                  <Dumbbell className="w-6 h-6 text-orange-600" />
                </div>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{workout.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    <span>{workout.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Dumbbell className="w-4 h-4" />
                    <span>{workout.exercises.length} exercícios</span>
                  </div>
                </div>

                <button 
                  onClick={() => startWorkout(workout.id)}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                >
                  <Play className="w-5 h-5" />
                  Iniciar Treino
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
