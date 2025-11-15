// Sistema de configuração de planos personalizados

export interface PlanConfig {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number; // ml
  workoutsPerWeek: number;
  workoutTypes: string[];
  mealPlan: MealPlan;
}

export interface MealPlan {
  breakfast: FoodSuggestion[];
  lunch: FoodSuggestion[];
  dinner: FoodSuggestion[];
  snacks: FoodSuggestion[];
}

export interface FoodSuggestion {
  name: string;
  amount: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  alternatives: string[];
}

// Cálculo de macros baseado no objetivo e dados do usuário
export function calculateMacros(
  weight: number,
  height: number,
  age: number,
  goal: string,
  activityLevel: string
): { calories: number; protein: number; carbs: number; fat: number; water: number } {
  // Cálculo de TMB (Taxa Metabólica Basal) - Fórmula de Harris-Benedict
  const tmb = 10 * weight + 6.25 * height - 5 * age + 5;

  // Fator de atividade
  const activityFactors: { [key: string]: number } = {
    'Sedentário': 1.2,
    'Leve': 1.375,
    'Moderado': 1.55,
    'Intenso': 1.725,
    'Muito Intenso': 1.9,
  };

  const activityFactor = activityFactors[activityLevel] || 1.55;
  const tdee = tmb * activityFactor;

  // Ajuste de calorias baseado no objetivo
  let calories = tdee;
  let proteinMultiplier = 2.0; // g por kg
  let fatPercentage = 25; // % das calorias
  
  switch (goal) {
    case 'Emagrecimento':
    case 'Emagrecimento Saudável':
      calories = tdee * 0.8; // Déficit de 20%
      proteinMultiplier = 2.2;
      fatPercentage = 25;
      break;
    case 'Ganho de Massa':
    case 'Ganho de Massa Muscular':
      calories = tdee * 1.15; // Superávit de 15%
      proteinMultiplier = 2.5;
      fatPercentage = 25;
      break;
    case 'Manutenção':
    case 'Manutenção Equilibrada':
      calories = tdee;
      proteinMultiplier = 2.0;
      fatPercentage = 25;
      break;
    case 'Definição':
      calories = tdee * 0.85; // Déficit de 15%
      proteinMultiplier = 2.4;
      fatPercentage = 20;
      break;
    case 'Low Carb':
    case 'Low Carb Brasileiro':
      calories = tdee * 0.85;
      proteinMultiplier = 2.3;
      fatPercentage = 40; // Mais gordura, menos carbo
      break;
  }

  const protein = weight * proteinMultiplier;
  const fat = (calories * (fatPercentage / 100)) / 9; // 9 cal por g de gordura
  const carbs = (calories - (protein * 4) - (fat * 9)) / 4; // 4 cal por g de carbo

  // Cálculo de água (35ml por kg)
  const water = weight * 35;

  return {
    calories: Math.round(calories),
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fat: Math.round(fat),
    water: Math.round(water),
  };
}

// Planos de treino recomendados por objetivo
export function getWorkoutPlan(goal: string): { workoutsPerWeek: number; workoutTypes: string[] } {
  const workoutPlans: { [key: string]: { workoutsPerWeek: number; workoutTypes: string[] } } = {
    'Emagrecimento': {
      workoutsPerWeek: 5,
      workoutTypes: ['HIIT Cardio', 'Funcional', 'Treino de Pernas', 'Treino de Costas e Bíceps', 'Treino de Peito e Tríceps'],
    },
    'Emagrecimento Saudável': {
      workoutsPerWeek: 5,
      workoutTypes: ['HIIT Cardio', 'Funcional', 'Treino de Pernas', 'Treino de Costas e Bíceps', 'Treino de Peito e Tríceps'],
    },
    'Ganho de Massa': {
      workoutsPerWeek: 5,
      workoutTypes: ['Treino de Peito e Tríceps', 'Treino de Costas e Bíceps', 'Treino de Pernas', 'Treino de Ombros e Abdômen', 'Treino de Peito e Tríceps'],
    },
    'Ganho de Massa Muscular': {
      workoutsPerWeek: 5,
      workoutTypes: ['Treino de Peito e Tríceps', 'Treino de Costas e Bíceps', 'Treino de Pernas', 'Treino de Ombros e Abdômen', 'Treino de Peito e Tríceps'],
    },
    'Manutenção': {
      workoutsPerWeek: 3,
      workoutTypes: ['Funcional', 'Treino de Pernas', 'Treino de Peito e Tríceps'],
    },
    'Manutenção Equilibrada': {
      workoutsPerWeek: 3,
      workoutTypes: ['Funcional', 'Treino de Pernas', 'Treino de Peito e Tríceps'],
    },
    'Definição': {
      workoutsPerWeek: 6,
      workoutTypes: ['HIIT Cardio', 'Treino de Peito e Tríceps', 'Treino de Costas e Bíceps', 'Treino de Pernas', 'HIIT Cardio', 'Treino de Ombros e Abdômen'],
    },
    'Low Carb': {
      workoutsPerWeek: 4,
      workoutTypes: ['Funcional', 'Treino de Pernas', 'Treino de Peito e Tríceps', 'Treino de Costas e Bíceps'],
    },
    'Low Carb Brasileiro': {
      workoutsPerWeek: 4,
      workoutTypes: ['Funcional', 'Treino de Pernas', 'Treino de Peito e Tríceps', 'Treino de Costas e Bíceps'],
    },
  };

  return workoutPlans[goal] || workoutPlans['Manutenção'];
}

// Plano alimentar personalizado
export function getMealPlan(goal: string, macros: { calories: number; protein: number; carbs: number; fat: number }): MealPlan {
  const mealPlans: { [key: string]: MealPlan } = {
    'Emagrecimento': {
      breakfast: [
        { name: 'Ovo Mexido', amount: '2 ovos', calories: 180, protein: 14, carbs: 2, fat: 12, alternatives: ['Omelete', 'Ovo Cozido', 'Ovo Pochê'] },
        { name: 'Pão Integral', amount: '2 fatias', calories: 140, protein: 6, carbs: 24, fat: 2, alternatives: ['Tapioca', 'Batata Doce', 'Aveia'] },
        { name: 'Abacate', amount: '50g', calories: 80, protein: 1, carbs: 4, fat: 7, alternatives: ['Azeite', 'Pasta de Amendoim', 'Queijo Cottage'] },
      ],
      lunch: [
        { name: 'Peito de Frango', amount: '150g', calories: 248, protein: 47, carbs: 0, fat: 5, alternatives: ['Peixe Grelhado', 'Carne Magra', 'Atum'] },
        { name: 'Arroz Integral', amount: '100g', calories: 112, protein: 2, carbs: 24, fat: 1, alternatives: ['Quinoa', 'Batata Doce', 'Macarrão Integral'] },
        { name: 'Feijão', amount: '80g', calories: 62, protein: 4, carbs: 11, fat: 0, alternatives: ['Lentilha', 'Grão de Bico', 'Ervilha'] },
        { name: 'Salada Verde', amount: '150g', calories: 30, protein: 2, carbs: 5, fat: 0, alternatives: ['Legumes Cozidos', 'Brócolis', 'Couve-Flor'] },
      ],
      dinner: [
        { name: 'Salmão Grelhado', amount: '120g', calories: 206, protein: 25, carbs: 0, fat: 11, alternatives: ['Tilápia', 'Frango', 'Atum'] },
        { name: 'Batata Doce', amount: '100g', calories: 86, protein: 2, carbs: 20, fat: 0, alternatives: ['Mandioca', 'Inhame', 'Abóbora'] },
        { name: 'Brócolis', amount: '100g', calories: 34, protein: 3, carbs: 7, fat: 0, alternatives: ['Couve-Flor', 'Aspargos', 'Vagem'] },
      ],
      snacks: [
        { name: 'Iogurte Grego', amount: '150g', calories: 100, protein: 15, carbs: 6, fat: 2, alternatives: ['Queijo Cottage', 'Iogurte Natural', 'Kefir'] },
        { name: 'Castanhas', amount: '30g', calories: 180, protein: 5, carbs: 6, fat: 16, alternatives: ['Amêndoas', 'Nozes', 'Amendoim'] },
        { name: 'Banana', amount: '1 unidade', calories: 89, protein: 1, carbs: 23, fat: 0, alternatives: ['Maçã', 'Pera', 'Morango'] },
      ],
    },
    'Ganho de Massa': {
      breakfast: [
        { name: 'Ovo Mexido', amount: '4 ovos', calories: 360, protein: 28, carbs: 4, fat: 24, alternatives: ['Omelete', 'Ovo Cozido', 'Ovo Pochê'] },
        { name: 'Pão Integral', amount: '4 fatias', calories: 280, protein: 12, carbs: 48, fat: 4, alternatives: ['Tapioca', 'Batata Doce', 'Aveia'] },
        { name: 'Pasta de Amendoim', amount: '30g', calories: 180, protein: 7, carbs: 6, fat: 15, alternatives: ['Abacate', 'Azeite', 'Queijo'] },
        { name: 'Banana', amount: '2 unidades', calories: 178, protein: 2, carbs: 46, fat: 1, alternatives: ['Aveia', 'Mel', 'Granola'] },
      ],
      lunch: [
        { name: 'Peito de Frango', amount: '200g', calories: 330, protein: 62, carbs: 0, fat: 7, alternatives: ['Carne Vermelha', 'Peixe', 'Atum'] },
        { name: 'Arroz Branco', amount: '200g', calories: 260, protein: 5, carbs: 56, fat: 1, alternatives: ['Macarrão', 'Batata', 'Mandioca'] },
        { name: 'Feijão', amount: '150g', calories: 116, protein: 7, carbs: 21, fat: 1, alternatives: ['Lentilha', 'Grão de Bico', 'Ervilha'] },
        { name: 'Salada', amount: '100g', calories: 20, protein: 1, carbs: 3, fat: 0, alternatives: ['Legumes', 'Brócolis', 'Couve'] },
      ],
      dinner: [
        { name: 'Carne Vermelha', amount: '180g', calories: 360, protein: 45, carbs: 0, fat: 20, alternatives: ['Frango', 'Peixe', 'Porco'] },
        { name: 'Batata Doce', amount: '200g', calories: 172, protein: 3, carbs: 40, fat: 0, alternatives: ['Arroz', 'Macarrão', 'Mandioca'] },
        { name: 'Legumes', amount: '150g', calories: 50, protein: 2, carbs: 10, fat: 0, alternatives: ['Brócolis', 'Couve-Flor', 'Vagem'] },
      ],
      snacks: [
        { name: 'Whey Protein', amount: '1 scoop', calories: 120, protein: 24, carbs: 3, fat: 1, alternatives: ['Albumina', 'Caseína', 'Proteína Vegetal'] },
        { name: 'Aveia', amount: '80g', calories: 300, protein: 10, carbs: 54, fat: 5, alternatives: ['Granola', 'Tapioca', 'Pão'] },
        { name: 'Pasta de Amendoim', amount: '30g', calories: 180, protein: 7, carbs: 6, fat: 15, alternatives: ['Castanhas', 'Abacate', 'Queijo'] },
      ],
    },
    'Low Carb': {
      breakfast: [
        { name: 'Ovo Mexido', amount: '3 ovos', calories: 270, protein: 21, carbs: 3, fat: 18, alternatives: ['Omelete', 'Ovo Cozido', 'Ovo Pochê'] },
        { name: 'Bacon', amount: '30g', calories: 150, protein: 10, carbs: 0, fat: 12, alternatives: ['Linguiça', 'Presunto', 'Salsicha'] },
        { name: 'Abacate', amount: '100g', calories: 160, protein: 2, carbs: 9, fat: 15, alternatives: ['Azeite', 'Queijo', 'Manteiga'] },
      ],
      lunch: [
        { name: 'Carne Vermelha', amount: '200g', calories: 400, protein: 50, carbs: 0, fat: 22, alternatives: ['Frango', 'Peixe', 'Porco'] },
        { name: 'Salada Verde', amount: '200g', calories: 40, protein: 3, carbs: 7, fat: 0, alternatives: ['Brócolis', 'Couve-Flor', 'Aspargos'] },
        { name: 'Azeite', amount: '15ml', calories: 120, protein: 0, carbs: 0, fat: 14, alternatives: ['Manteiga', 'Óleo de Coco', 'Abacate'] },
      ],
      dinner: [
        { name: 'Salmão', amount: '150g', calories: 258, protein: 31, carbs: 0, fat: 14, alternatives: ['Atum', 'Tilápia', 'Frango'] },
        { name: 'Legumes Grelhados', amount: '150g', calories: 60, protein: 2, carbs: 12, fat: 1, alternatives: ['Brócolis', 'Couve-Flor', 'Abobrinha'] },
        { name: 'Queijo', amount: '50g', calories: 180, protein: 12, carbs: 2, fat: 14, alternatives: ['Abacate', 'Castanhas', 'Azeite'] },
      ],
      snacks: [
        { name: 'Castanhas', amount: '50g', calories: 300, protein: 8, carbs: 10, fat: 27, alternatives: ['Amêndoas', 'Nozes', 'Macadâmia'] },
        { name: 'Queijo', amount: '50g', calories: 180, protein: 12, carbs: 2, fat: 14, alternatives: ['Iogurte Grego', 'Cottage', 'Ricota'] },
      ],
    },
  };

  return mealPlans[goal] || mealPlans['Emagrecimento'];
}

// Salvar configuração do plano no localStorage
export function savePlanConfig(planName: string, userData: any) {
  const macros = calculateMacros(
    userData.weight,
    userData.height,
    userData.age,
    planName,
    userData.activityLevel
  );

  const workoutPlan = getWorkoutPlan(planName);
  const mealPlan = getMealPlan(planName, macros);

  const config: PlanConfig = {
    id: planName.toLowerCase().replace(/\s+/g, '-'),
    name: planName,
    ...macros,
    ...workoutPlan,
    mealPlan,
  };

  localStorage.setItem('activePlanConfig', JSON.stringify(config));
  localStorage.setItem('selectedPlan', planName);
  
  return config;
}

// Carregar configuração do plano
export function loadPlanConfig(): PlanConfig | null {
  const config = localStorage.getItem('activePlanConfig');
  return config ? JSON.parse(config) : null;
}
