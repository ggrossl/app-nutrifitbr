// Cálculos nutricionais e de saúde

export function calculateBMR(weight: number, height: number, age: number, gender: 'male' | 'female' | 'other'): number {
  // Fórmula de Harris-Benedict
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  } else {
    return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  }
}

export function calculateTDEE(bmr: number, activityLevel: string): number {
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };
  return bmr * (multipliers[activityLevel] || 1.2);
}

export function calculateCalorieTarget(tdee: number, goal: 'lose' | 'maintain' | 'gain'): number {
  if (goal === 'lose') return tdee - 500;
  if (goal === 'gain') return tdee + 300;
  return tdee;
}

export function calculateMacros(calories: number, goal: 'lose' | 'maintain' | 'gain') {
  let proteinPercent = 0.30;
  let carbsPercent = 0.40;
  let fatPercent = 0.30;

  if (goal === 'lose') {
    proteinPercent = 0.35;
    carbsPercent = 0.35;
    fatPercent = 0.30;
  } else if (goal === 'gain') {
    proteinPercent = 0.30;
    carbsPercent = 0.45;
    fatPercent = 0.25;
  }

  return {
    protein: Math.round((calories * proteinPercent) / 4),
    carbs: Math.round((calories * carbsPercent) / 4),
    fat: Math.round((calories * fatPercent) / 9)
  };
}

export function calculateBMI(weight: number, height: number): number {
  return Number((weight / Math.pow(height / 100, 2)).toFixed(1));
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Abaixo do peso';
  if (bmi < 25) return 'Peso normal';
  if (bmi < 30) return 'Sobrepeso';
  return 'Obesidade';
}

export function calculateWaterTarget(weight: number): number {
  return Math.round(weight * 35); // 35ml por kg
}

export function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
}
