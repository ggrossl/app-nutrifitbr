// Gerenciamento de alimentos customizados pelo usuário

export interface CustomFood {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
  imageUrl?: string;
  createdAt: string;
}

const STORAGE_KEY = 'nutrifit_custom_foods';

// Obter todos os alimentos customizados
export function getCustomFoods(): CustomFood[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Erro ao carregar alimentos customizados:', error);
    return [];
  }
}

// Adicionar novo alimento customizado
export function addCustomFood(food: Omit<CustomFood, 'id' | 'createdAt'>): CustomFood {
  const newFood: CustomFood = {
    ...food,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  const foods = getCustomFoods();
  foods.push(newFood);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
    return newFood;
  } catch (error) {
    console.error('Erro ao salvar alimento customizado:', error);
    throw error;
  }
}

// Remover alimento customizado
export function removeCustomFood(id: string): void {
  const foods = getCustomFoods().filter(food => food.id !== id);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
  } catch (error) {
    console.error('Erro ao remover alimento customizado:', error);
    throw error;
  }
}

// Buscar alimento customizado por nome
export function findCustomFood(name: string): CustomFood | undefined {
  const foods = getCustomFoods();
  const normalizedName = name.toLowerCase().trim();
  return foods.find(food => food.name.toLowerCase().trim() === normalizedName);
}

// Calcular nutrientes baseado na gramagem
export function calculateCustomFoodNutrients(food: CustomFood, weight: number) {
  const servingSizeGrams = parseInt(food.servingSize) || 100;
  const ratio = weight / servingSizeGrams;

  return {
    calories: Math.round(food.calories * ratio),
    protein: Number((food.protein * ratio).toFixed(1)),
    carbs: Number((food.carbs * ratio).toFixed(1)),
    fat: Number((food.fat * ratio).toFixed(1)),
  };
}

// Analisar tabela nutricional via IA
export async function analyzeNutritionLabel(
  imageData: string,
  productName: string
): Promise<CustomFood> {
  try {
    const response = await fetch('/api/analyze-nutrition-label', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image: imageData,
        productName,
      }),
    });

    if (!response.ok) {
      throw new Error('Erro ao analisar tabela nutricional');
    }

    const data = await response.json();
    
    // Criar e salvar o alimento customizado
    const customFood = addCustomFood({
      name: data.productName,
      calories: data.nutrition.calories,
      protein: data.nutrition.protein,
      carbs: data.nutrition.carbs,
      fat: data.nutrition.fat,
      servingSize: data.nutrition.servingSize,
      imageUrl: imageData,
    });

    return customFood;
  } catch (error) {
    console.error('Erro ao analisar tabela nutricional:', error);
    throw error;
  }
}
