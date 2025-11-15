'use client';

import { useState, useRef, useEffect } from 'react';
import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { Plus, Search, Coffee, Sun, Moon, Apple, ChevronRight, Camera, X, Loader2, Edit2, Trash2, Upload, Package, Target } from 'lucide-react';
import { analyzeFoodImage, DetectedFood } from '@/lib/foodRecognition';
import { analyzeNutritionLabel, getCustomFoods, removeCustomFood, CustomFood, calculateCustomFoodNutrients } from '@/lib/customFoods';
import { loadPlanConfig } from '@/lib/planConfig';

interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving: string;
  weight: number; // peso em gramas
}

interface Meal {
  id: string;
  name: string;
  icon: any;
  color: string;
  foods: FoodItem[];
}

export default function DiarioPage() {
  const [meals, setMeals] = useState<Meal[]>([
    { id: 'breakfast', name: 'Café da Manhã', icon: Coffee, color: 'from-amber-400 to-orange-500', foods: [] },
    { id: 'lunch', name: 'Almoço', icon: Sun, color: 'from-emerald-400 to-green-500', foods: [] },
    { id: 'dinner', name: 'Jantar', icon: Moon, color: 'from-indigo-400 to-purple-500', foods: [] },
    { id: 'snack', name: 'Lanches', icon: Apple, color: 'from-pink-400 to-rose-500', foods: [] },
  ]);
  
  const [selectedMeal, setSelectedMeal] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectedFoods, setDetectedFoods] = useState<DetectedFood[]>([]);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [showAddCustomFood, setShowAddCustomFood] = useState(false);
  const [customFoodName, setCustomFoodName] = useState('');
  const [nutritionLabelImage, setNutritionLabelImage] = useState<string | null>(null);
  const [isAnalyzingLabel, setIsAnalyzingLabel] = useState(false);
  const [customFoods, setCustomFoods] = useState<CustomFood[]>([]);
  const [showCustomFoodsList, setShowCustomFoodsList] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showWeightModal, setShowWeightModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [customWeight, setCustomWeight] = useState('100');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const labelInputRef = useRef<HTMLInputElement>(null);

  // Metas diárias de macros - carregadas do plano ativo
  const [dailyGoals, setDailyGoals] = useState({
    calories: 1800,
    protein: 120,
    carbs: 180,
    fat: 60,
  });

  // Carregar metas do plano ativo
  useEffect(() => {
    const planConfig = loadPlanConfig();
    if (planConfig) {
      setDailyGoals({
        calories: planConfig.calories,
        protein: planConfig.protein,
        carbs: planConfig.carbs,
        fat: planConfig.fat,
      });
    }
  }, []);

  const popularFoods: FoodItem[] = [
    { id: '1', name: 'Arroz Branco', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, serving: '100g', weight: 100 },
    { id: '2', name: 'Feijão Preto', calories: 77, protein: 4.5, carbs: 14, fat: 0.5, serving: '100g', weight: 100 },
    { id: '3', name: 'Peito de Frango', calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g', weight: 100 },
    { id: '4', name: 'Batata Doce', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, serving: '100g', weight: 100 },
    { id: '5', name: 'Ovo Cozido', calories: 155, protein: 13, carbs: 1.1, fat: 11, serving: '1 unidade', weight: 50 },
    { id: '6', name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, serving: '1 unidade', weight: 100 },
  ];

  // Carregar alimentos customizados ao montar o componente
  useEffect(() => {
    loadCustomFoods();
  }, []);

  const handleImageCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImage(reader.result as string);
        setShowCamera(true);
        analyzeImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLabelImageCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNutritionLabelImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (imageData: string) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    
    try {
      const foods = await analyzeFoodImage(imageData);
      setDetectedFoods(foods);
    } catch (error) {
      console.error('Erro ao analisar imagem:', error);
      setAnalysisError('Não foi possível analisar a imagem. Tente novamente.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddCustomFood = async () => {
    if (!customFoodName.trim() || !nutritionLabelImage) {
      alert('Por favor, preencha o nome do produto e adicione a foto da tabela nutricional.');
      return;
    }

    setIsAnalyzingLabel(true);
    
    try {
      const customFood = await analyzeNutritionLabel(nutritionLabelImage, customFoodName);
      alert(`Alimento "${customFood.name}" adicionado com sucesso!`);
      setShowAddCustomFood(false);
      setCustomFoodName('');
      setNutritionLabelImage(null);
      loadCustomFoods();
    } catch (error) {
      console.error('Erro ao adicionar alimento customizado:', error);
      alert('Erro ao processar tabela nutricional. Tente novamente.');
    } finally {
      setIsAnalyzingLabel(false);
    }
  };

  const loadCustomFoods = () => {
    setCustomFoods(getCustomFoods());
  };

  const handleRemoveCustomFood = (id: string) => {
    if (confirm('Deseja realmente remover este alimento?')) {
      removeCustomFood(id);
      loadCustomFoods();
    }
  };

  const handleAddDetectedFoods = () => {
    if (!selectedMeal) {
      alert('Por favor, selecione uma refeição primeiro.');
      return;
    }

    // Converter alimentos detectados para FoodItem e adicionar à refeição
    const newFoods: FoodItem[] = detectedFoods.map((food, index) => ({
      id: `detected-${Date.now()}-${index}`,
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      serving: `${food.weight}g`,
      weight: food.weight,
    }));

    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === selectedMeal 
          ? { ...meal, foods: [...meal.foods, ...newFoods] }
          : meal
      )
    );

    // Fechar modal e limpar estados
    setShowCamera(false);
    setCapturedImage(null);
    setDetectedFoods([]);
    setAnalysisError(null);
    setSelectedMeal(null);
  };

  const handleEditFood = (index: number) => {
    // Implementar edição de alimento detectado
    const food = detectedFoods[index];
    const newWeight = prompt(`Editar peso de ${food.name} (gramas):`, food.weight.toString());
    
    if (newWeight && !isNaN(Number(newWeight))) {
      const weight = Number(newWeight);
      const ratio = weight / food.weight;
      
      setDetectedFoods(prev => prev.map((f, i) => 
        i === index 
          ? {
              ...f,
              weight,
              calories: Math.round(f.calories * ratio),
              protein: Number((f.protein * ratio).toFixed(1)),
              carbs: Number((f.carbs * ratio).toFixed(1)),
              fat: Number((f.fat * ratio).toFixed(1)),
            }
          : f
      ));
    }
  };

  const handleRemoveFood = (index: number) => {
    setDetectedFoods(prev => prev.filter((_, i) => i !== index));
  };

  const handleRetakePhoto = () => {
    setCapturedImage(null);
    setDetectedFoods([]);
    setAnalysisError(null);
    fileInputRef.current?.click();
  };

  const openWeightModal = (food: FoodItem, mealId: string) => {
    setSelectedFood({ ...food, id: mealId }); // Armazenar mealId no id temporariamente
    setCustomWeight(food.weight.toString());
    setShowWeightModal(true);
  };

  const handleAddFoodWithWeight = () => {
    if (!selectedFood || !customWeight || isNaN(Number(customWeight))) {
      alert('Por favor, insira um peso válido.');
      return;
    }

    const weight = Number(customWeight);
    const ratio = weight / selectedFood.weight;

    const newFood: FoodItem = {
      ...selectedFood,
      id: `${selectedFood.name}-${Date.now()}`,
      calories: Math.round(selectedFood.calories * ratio),
      protein: Number((selectedFood.protein * ratio).toFixed(1)),
      carbs: Number((selectedFood.carbs * ratio).toFixed(1)),
      fat: Number((selectedFood.fat * ratio).toFixed(1)),
      serving: `${weight}g`,
      weight: weight,
    };

    const mealId = selectedFood.id; // Recuperar mealId

    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === mealId 
          ? { ...meal, foods: [...meal.foods, newFood] }
          : meal
      )
    );

    setShowWeightModal(false);
    setShowSearchModal(false);
    setSearchQuery('');
    setSelectedFood(null);
    setCustomWeight('100');
  };

  const handleRemoveFoodFromMeal = (mealId: string, foodId: string) => {
    if (confirm('Deseja remover este alimento da refeição?')) {
      setMeals(prevMeals => 
        prevMeals.map(meal => 
          meal.id === mealId 
            ? { ...meal, foods: meal.foods.filter(f => f.id !== foodId) }
            : meal
        )
      );
    }
  };

  const totalDetectedCalories = detectedFoods.reduce((sum, food) => sum + food.calories, 0);
  const totalDetectedProtein = detectedFoods.reduce((sum, food) => sum + food.protein, 0);
  const totalDetectedCarbs = detectedFoods.reduce((sum, food) => sum + food.carbs, 0);
  const totalDetectedFat = detectedFoods.reduce((sum, food) => sum + food.fat, 0);

  // Calcular totais do dia
  const totalDayCalories = meals.reduce((sum, meal) => 
    sum + meal.foods.reduce((mealSum, food) => mealSum + food.calories, 0), 0
  );
  const totalDayProtein = meals.reduce((sum, meal) => 
    sum + meal.foods.reduce((mealSum, food) => mealSum + food.protein, 0), 0
  );
  const totalDayCarbs = meals.reduce((sum, meal) => 
    sum + meal.foods.reduce((mealSum, food) => mealSum + food.carbs, 0), 0
  );
  const totalDayFat = meals.reduce((sum, meal) => 
    sum + meal.foods.reduce((mealSum, food) => mealSum + food.fat, 0), 0
  );

  // Calcular percentuais
  const caloriesPercent = (totalDayCalories / dailyGoals.calories) * 100;
  const proteinPercent = (totalDayProtein / dailyGoals.protein) * 100;
  const carbsPercent = (totalDayCarbs / dailyGoals.carbs) * 100;
  const fatPercent = (totalDayFat / dailyGoals.fat) * 100;

  const filteredFoods = [...popularFoods, ...customFoods.map(cf => ({
    id: cf.id,
    name: cf.name,
    calories: cf.calories,
    protein: cf.protein,
    carbs: cf.carbs,
    fat: cf.fat,
    serving: cf.servingSize,
    weight: 100, // peso padrão para alimentos customizados
  }))].filter(food => 
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Diário Alimentar</h2>
          <p className="text-gray-600 mt-1">Registre suas refeições do dia</p>
        </div>

        {/* Metas Diárias com Progresso */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-6 h-6" />
            <h3 className="font-bold text-lg">Metas Diárias</h3>
          </div>
          
          <div className="space-y-3">
            {/* Calorias */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Calorias</span>
                <span className="font-semibold">{totalDayCalories} / {dailyGoals.calories} kcal</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-white h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(caloriesPercent, 100)}%` }}
                />
              </div>
            </div>

            {/* Proteína */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Proteína</span>
                <span className="font-semibold">{totalDayProtein.toFixed(1)}g / {dailyGoals.protein}g</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-blue-300 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(proteinPercent, 100)}%` }}
                />
              </div>
            </div>

            {/* Carboidratos */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Carboidratos</span>
                <span className="font-semibold">{totalDayCarbs.toFixed(1)}g / {dailyGoals.carbs}g</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-orange-300 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(carbsPercent, 100)}%` }}
                />
              </div>
            </div>

            {/* Gorduras */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Gorduras</span>
                <span className="font-semibold">{totalDayFat.toFixed(1)}g / {dailyGoals.fat}g</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-purple-300 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(fatPercent, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Resumo do Dia */}
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-gray-700">Resumo de Hoje</span>
            <span className="text-xs text-gray-500">{new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}</span>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{totalDayCalories}</div>
              <div className="text-xs text-gray-500 mt-1">Calorias</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{totalDayProtein.toFixed(1)}g</div>
              <div className="text-xs text-gray-500 mt-1">Proteína</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{totalDayCarbs.toFixed(1)}g</div>
              <div className="text-xs text-gray-500 mt-1">Carbos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{totalDayFat.toFixed(1)}g</div>
              <div className="text-xs text-gray-500 mt-1">Gordura</div>
            </div>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => {
              fileInputRef.current?.click();
            }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-4 font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <Camera className="w-5 h-5" />
            Foto da Comida
          </button>

          <button
            onClick={() => {
              setShowAddCustomFood(true);
              loadCustomFoods();
            }}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl p-4 font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <Package className="w-5 h-5" />
            Adicionar Produto
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleImageCapture}
          className="hidden"
        />

        <input
          ref={labelInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleLabelImageCapture}
          className="hidden"
        />

        {/* Refeições */}
        <div className="space-y-3 mb-6">
          {meals.map((meal) => {
            const Icon = meal.icon;
            const totalCalories = meal.foods.reduce((sum, food) => sum + food.calories, 0);
            const totalProtein = meal.foods.reduce((sum, food) => sum + food.protein, 0);
            const totalCarbs = meal.foods.reduce((sum, food) => sum + food.carbs, 0);
            const totalFat = meal.foods.reduce((sum, food) => sum + food.fat, 0);
            
            return (
              <div key={meal.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => {
                    setSelectedMeal(meal.id);
                    setShowSearchModal(true);
                  }}
                  className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${meal.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">{meal.name}</div>
                      <div className="text-sm text-gray-500">
                        {meal.foods.length > 0 ? `${totalCalories} kcal • ${meal.foods.length} itens` : 'Nenhum alimento adicionado'}
                      </div>
                    </div>
                  </div>
                  <Plus className="w-5 h-5 text-gray-400" />
                </button>

                {meal.foods.length > 0 && (
                  <div className="border-t border-gray-100 px-4 py-2">
                    {/* Resumo nutricional da refeição */}
                    <div className="bg-gray-50 rounded-xl p-3 mb-2">
                      <div className="grid grid-cols-4 gap-2 text-center">
                        <div>
                          <div className="text-sm font-bold text-emerald-600">{totalCalories}</div>
                          <div className="text-xs text-gray-500">kcal</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-blue-600">{totalProtein.toFixed(1)}g</div>
                          <div className="text-xs text-gray-500">Prot</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-orange-600">{totalCarbs.toFixed(1)}g</div>
                          <div className="text-xs text-gray-500">Carb</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-purple-600">{totalFat.toFixed(1)}g</div>
                          <div className="text-xs text-gray-500">Gord</div>
                        </div>
                      </div>
                    </div>

                    {/* Lista de alimentos */}
                    {meal.foods.map((food) => (
                      <div key={food.id} className="flex justify-between items-center py-2 group">
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{food.name}</div>
                          <div className="text-xs text-gray-500">
                            {food.serving} • {food.calories} kcal • P: {food.protein}g C: {food.carbs}g G: {food.fat}g
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveFoodFromMeal(meal.id, food.id);
                          }}
                          className="p-1 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Alimentos Populares */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Alimentos Populares</h3>
            <button 
              onClick={() => setShowSearchModal(true)}
              className="text-sm text-emerald-600 font-semibold flex items-center gap-1"
            >
              Ver todos
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            {popularFoods.slice(0, 6).map((food) => (
              <button
                key={food.id}
                onClick={() => {
                  if (selectedMeal) {
                    openWeightModal(food, selectedMeal);
                  } else {
                    alert('Selecione uma refeição primeiro clicando no botão + ao lado da refeição.');
                  }
                }}
                className="w-full bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-gray-900">{food.name}</div>
                  <div className="text-sm font-bold text-emerald-600">{food.calories} kcal</div>
                </div>
                <div className="flex gap-4 text-xs text-gray-500">
                  <span>P: {food.protein}g</span>
                  <span>C: {food.carbs}g</span>
                  <span>G: {food.fat}g</span>
                  <span className="ml-auto">{food.serving}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Botão de Busca */}
        <button 
          onClick={() => setShowSearchModal(true)}
          className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl p-4 font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mb-6"
        >
          <Search className="w-5 h-5" />
          Buscar Alimento
        </button>
      </main>

      {/* Modal de Análise de Foto */}
      {showCamera && capturedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-t-3xl z-10">
              <h3 className="text-lg font-bold text-gray-900">Análise da Foto</h3>
              <button
                onClick={() => {
                  setShowCamera(false);
                  setCapturedImage(null);
                  setDetectedFoods([]);
                  setAnalysisError(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4">
              {capturedImage && (
                <div className="mb-4 relative">
                  <img
                    src={capturedImage}
                    alt="Foto da comida"
                    className="w-full rounded-2xl"
                  />
                  <button
                    onClick={handleRetakePhoto}
                    className="absolute bottom-4 right-4 bg-white text-gray-900 px-4 py-2 rounded-xl shadow-lg font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    Tirar Outra Foto
                  </button>
                </div>
              )}

              {isAnalyzing && (
                <div className="flex flex-col items-center justify-center py-8">
                  <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
                  <p className="text-gray-600 font-medium">Analisando sua refeição...</p>
                  <p className="text-sm text-gray-500 mt-1">Identificando alimentos e calculando nutrientes</p>
                </div>
              )}

              {analysisError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
                  <p className="text-red-600 text-sm font-medium">{analysisError}</p>
                  <button
                    onClick={() => analyzeImage(capturedImage!)}
                    className="mt-2 text-red-600 text-sm font-semibold hover:underline"
                  >
                    Tentar novamente
                  </button>
                </div>
              )}

              {!isAnalyzing && !analysisError && detectedFoods.length > 0 && (
                <div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 mb-4">
                    <h4 className="font-bold text-gray-900 mb-3">Resumo Nutricional</h4>
                    <div className="grid grid-cols-4 gap-2">
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-600">{totalDetectedCalories}</div>
                        <div className="text-xs text-gray-600 mt-1">kcal</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-blue-600">{totalDetectedProtein.toFixed(1)}g</div>
                        <div className="text-xs text-gray-600 mt-1">Proteína</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-orange-600">{totalDetectedCarbs.toFixed(1)}g</div>
                        <div className="text-xs text-gray-600 mt-1">Carbos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-pink-600">{totalDetectedFat.toFixed(1)}g</div>
                        <div className="text-xs text-gray-600 mt-1">Gordura</div>
                      </div>
                    </div>
                  </div>

                  {!selectedMeal && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                      <p className="text-amber-800 text-sm font-medium">
                        Selecione uma refeição abaixo para adicionar os alimentos detectados:
                      </p>
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        {meals.map((meal) => {
                          const Icon = meal.icon;
                          return (
                            <button
                              key={meal.id}
                              onClick={() => setSelectedMeal(meal.id)}
                              className={`p-3 rounded-xl border-2 transition-all ${
                                selectedMeal === meal.id 
                                  ? 'border-purple-500 bg-purple-50' 
                                  : 'border-gray-200 hover:border-purple-300'
                              }`}
                            >
                              <Icon className="w-5 h-5 mx-auto mb-1 text-gray-700" />
                              <div className="text-xs font-medium text-gray-900">{meal.name}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-gray-900">Alimentos Detectados</h4>
                    <span className="text-xs text-gray-500">{detectedFoods.length} itens</span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    {detectedFoods.map((food, index) => (
                      <div key={index} className="bg-gray-50 rounded-xl p-3 relative group">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-semibold text-gray-900 pr-16">{food.name}</div>
                          <div className="text-sm font-bold text-purple-600">{food.calories} kcal</div>
                        </div>
                        <div className="flex gap-3 text-xs text-gray-600 mb-1">
                          <span>P: {food.protein.toFixed(1)}g</span>
                          <span>C: {food.carbs.toFixed(1)}g</span>
                          <span>G: {food.fat.toFixed(1)}g</span>
                        </div>
                        <div className="text-xs text-gray-500">Peso estimado: {food.weight}g</div>
                        
                        {/* Botões de ação */}
                        <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditFood(index)}
                            className="p-1.5 bg-white rounded-lg shadow-sm hover:bg-gray-100 transition-colors"
                            title="Editar"
                          >
                            <Edit2 className="w-3.5 h-3.5 text-gray-600" />
                          </button>
                          <button
                            onClick={() => handleRemoveFood(index)}
                            className="p-1.5 bg-white rounded-lg shadow-sm hover:bg-red-50 transition-colors"
                            title="Remover"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-600" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleAddDetectedFoods}
                    disabled={!selectedMeal}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-4 font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {selectedMeal 
                      ? `Adicionar à ${meals.find(m => m.id === selectedMeal)?.name}`
                      : 'Selecione uma Refeição'
                    }
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Adicionar Alimento Customizado */}
      {showAddCustomFood && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-t-3xl z-10">
              <h3 className="text-lg font-bold text-gray-900">Adicionar Produto Personalizado</h3>
              <button
                onClick={() => {
                  setShowAddCustomFood(false);
                  setCustomFoodName('');
                  setNutritionLabelImage(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4">
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nome do Produto
                </label>
                <input
                  type="text"
                  value={customFoodName}
                  onChange={(e) => setCustomFoodName(e.target.value)}
                  placeholder="Ex: Whey Protein X, Barra de Cereal Y..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Foto da Tabela Nutricional
                </label>
                
                {!nutritionLabelImage ? (
                  <button
                    onClick={() => labelInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 hover:border-emerald-500 transition-colors flex flex-col items-center justify-center gap-2"
                  >
                    <Upload className="w-8 h-8 text-gray-400" />
                    <span className="text-sm text-gray-600 font-medium">Clique para adicionar foto</span>
                    <span className="text-xs text-gray-500">Tire uma foto clara da tabela nutricional</span>
                  </button>
                ) : (
                  <div className="relative">
                    <img
                      src={nutritionLabelImage}
                      alt="Tabela nutricional"
                      className="w-full rounded-xl"
                    />
                    <button
                      onClick={() => setNutritionLabelImage(null)}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={handleAddCustomFood}
                disabled={isAnalyzingLabel || !customFoodName.trim() || !nutritionLabelImage}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl p-4 font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isAnalyzingLabel ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analisando Tabela...
                  </>
                ) : (
                  <>
                    <Package className="w-5 h-5" />
                    Adicionar Produto
                  </>
                )}
              </button>

              {/* Lista de Alimentos Customizados */}
              {customFoods.length > 0 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-gray-900">Meus Produtos</h4>
                    <span className="text-xs text-gray-500">{customFoods.length} produtos</span>
                  </div>
                  
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {customFoods.map((food) => (
                      <div key={food.id} className="bg-gray-50 rounded-xl p-3 relative group">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-semibold text-gray-900 pr-8">{food.name}</div>
                          <div className="text-sm font-bold text-emerald-600">{food.calories} kcal</div>
                        </div>
                        <div className="flex gap-3 text-xs text-gray-600 mb-1">
                          <span>P: {food.protein}g</span>
                          <span>C: {food.carbs}g</span>
                          <span>G: {food.fat}g</span>
                        </div>
                        <div className="text-xs text-gray-500">Porção: {food.servingSize}</div>
                        
                        <button
                          onClick={() => handleRemoveCustomFood(food.id)}
                          className="absolute top-3 right-3 p-1.5 bg-white rounded-lg shadow-sm hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                          title="Remover"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Busca de Alimentos */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900">Buscar Alimento</h3>
                <button
                  onClick={() => {
                    setShowSearchModal(false);
                    setSearchQuery('');
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Digite o nome do alimento..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  autoFocus
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {selectedMeal && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-4">
                  <p className="text-emerald-800 text-sm font-medium">
                    Adicionando para: <span className="font-bold">{meals.find(m => m.id === selectedMeal)?.name}</span>
                  </p>
                </div>
              )}

              <div className="space-y-2">
                {filteredFoods.length > 0 ? (
                  filteredFoods.map((food) => (
                    <button
                      key={food.id}
                      onClick={() => {
                        if (selectedMeal) {
                          openWeightModal(food, selectedMeal);
                        } else {
                          alert('Selecione uma refeição primeiro.');
                        }
                      }}
                      className="w-full bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left border border-gray-100"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-semibold text-gray-900">{food.name}</div>
                        <div className="text-sm font-bold text-emerald-600">{food.calories} kcal</div>
                      </div>
                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>P: {food.protein}g</span>
                        <span>C: {food.carbs}g</span>
                        <span>G: {food.fat}g</span>
                        <span className="ml-auto">{food.serving}</span>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Nenhum alimento encontrado</p>
                    <p className="text-sm text-gray-400 mt-1">Tente buscar por outro nome</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Peso Personalizado */}
      {showWeightModal && selectedFood && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quantidade do Alimento</h3>
              <p className="text-sm text-gray-600">
                Defina a quantidade exata de <span className="font-semibold">{selectedFood.name}</span>
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Peso (gramas)
              </label>
              <input
                type="number"
                value={customWeight}
                onChange={(e) => setCustomWeight(e.target.value)}
                placeholder="Ex: 150"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-lg font-semibold text-center"
                autoFocus
              />
              <p className="text-xs text-gray-500 mt-2 text-center">
                Valores nutricionais serão calculados proporcionalmente
              </p>
            </div>

            {customWeight && !isNaN(Number(customWeight)) && Number(customWeight) > 0 && (
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Valores Nutricionais ({customWeight}g)</h4>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div>
                    <div className="text-lg font-bold text-emerald-600">
                      {Math.round(selectedFood.calories * (Number(customWeight) / selectedFood.weight))}
                    </div>
                    <div className="text-xs text-gray-500">kcal</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-600">
                      {(selectedFood.protein * (Number(customWeight) / selectedFood.weight)).toFixed(1)}g
                    </div>
                    <div className="text-xs text-gray-500">Prot</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-orange-600">
                      {(selectedFood.carbs * (Number(customWeight) / selectedFood.weight)).toFixed(1)}g
                    </div>
                    <div className="text-xs text-gray-500">Carb</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-purple-600">
                      {(selectedFood.fat * (Number(customWeight) / selectedFood.weight)).toFixed(1)}g
                    </div>
                    <div className="text-xs text-gray-500">Gord</div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowWeightModal(false);
                  setSelectedFood(null);
                  setCustomWeight('100');
                }}
                className="flex-1 bg-gray-200 text-gray-700 rounded-xl p-3 font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddFoodWithWeight}
                disabled={!customWeight || isNaN(Number(customWeight)) || Number(customWeight) <= 0}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl p-3 font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Adicionar
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
