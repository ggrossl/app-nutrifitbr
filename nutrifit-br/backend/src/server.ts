// ============================================
// 🚀 NutriFit BR - Backend API Server
// ============================================
// Express + TypeScript + Prisma + PostgreSQL
// Endpoints: Auth, Profile, Meals, Workouts, Plans, Fasting, Subscriptions
// ============================================

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

dotenv.config();

// ============================================
// CONFIGURAÇÃO
// ============================================

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'nutrifit-secret-key-change-in-production';

// ============================================
// MIDDLEWARES
// ============================================

app.use(helmet()); // Segurança HTTP headers
app.use(cors()); // CORS para mobile
app.use(express.json()); // Parse JSON

// Rate limiting (100 requests por 15 min)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Muitas requisições, tente novamente mais tarde.'
});
app.use('/api/', limiter);

// Middleware de autenticação
interface AuthRequest extends Request {
  userId?: string;
}

const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

// ============================================
// SCHEMAS DE VALIDAÇÃO (ZOD)
// ============================================

const RegisterSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
});

const LoginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string(),
});

const ProfileSchema = z.object({
  age: z.number().min(13).max(120),
  gender: z.enum(['male', 'female', 'other']),
  weight: z.number().min(30).max(300),
  height: z.number().min(100).max(250),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'very_active']),
  goal: z.enum(['lose_weight', 'maintain', 'gain_muscle']),
  dietPreference: z.enum(['omnivore', 'vegetarian', 'vegan', 'low_carb']).optional(),
});

const MealEntrySchema = z.object({
  foodItemId: z.string().optional(),
  customName: z.string().optional(),
  mealType: z.enum(['breakfast', 'morning_snack', 'lunch', 'afternoon_snack', 'dinner', 'evening_snack']),
  servingSize: z.number().positive(),
  calories: z.number().positive(),
  protein: z.number().nonnegative(),
  carbs: z.number().nonnegative(),
  fat: z.number().nonnegative(),
});

const WeightEntrySchema = z.object({
  weight: z.number().min(30).max(300),
  date: z.string().optional(),
});

const WaterEntrySchema = z.object({
  amount: z.number().positive(), // em ml
  date: z.string().optional(),
});

// ============================================
// UTILS - CÁLCULOS NUTRICIONAIS
// ============================================

// Cálculo de TMB (Taxa Metabólica Basal) - Fórmula Mifflin-St Jeor
function calculateTMB(weight: number, height: number, age: number, gender: string): number {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

// Multiplicadores de atividade física
const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

// Cálculo de calorias diárias
function calculateDailyCalories(tmb: number, activityLevel: string, goal: string): number {
  const tdee = tmb * activityMultipliers[activityLevel as keyof typeof activityMultipliers];
  
  switch (goal) {
    case 'lose_weight':
      return Math.round(tdee * 0.8); // Déficit de 20%
    case 'gain_muscle':
      return Math.round(tdee * 1.1); // Superávit de 10%
    default:
      return Math.round(tdee);
  }
}

// Cálculo de macros (proteína, carboidrato, gordura)
function calculateMacros(calories: number, goal: string) {
  let proteinPercent = 0.3;
  let carbPercent = 0.4;
  let fatPercent = 0.3;

  if (goal === 'gain_muscle') {
    proteinPercent = 0.35;
    carbPercent = 0.45;
    fatPercent = 0.2;
  } else if (goal === 'lose_weight') {
    proteinPercent = 0.35;
    carbPercent = 0.3;
    fatPercent = 0.35;
  }

  return {
    protein: Math.round((calories * proteinPercent) / 4), // 4 cal/g
    carbs: Math.round((calories * carbPercent) / 4),
    fat: Math.round((calories * fatPercent) / 9), // 9 cal/g
  };
}

// ============================================
// ROTAS - AUTENTICAÇÃO
// ============================================

// POST /api/auth/register - Cadastro
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name } = RegisterSchema.parse(req.body);

    // Verificar se usuário já existe
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'Email já cadastrado' });
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar usuário
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    // Gerar token JWT
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Erro no registro:', error);
    res.status(500).json({ error: 'Erro ao criar usuário' });
  }
});

// POST /api/auth/login - Login
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = LoginSchema.parse(req.body);

    // Buscar usuário
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Email ou senha incorretos' });
    }

    // Verificar senha
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Email ou senha incorretos' });
    }

    // Gerar token JWT
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login realizado com sucesso',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isPremium: user.isPremium,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
});

// ============================================
// ROTAS - PERFIL DO USUÁRIO
// ============================================

// GET /api/profile - Obter perfil
app.get('/api/profile', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const profile = await prisma.userProfile.findUnique({
      where: { userId: req.userId },
    });

    if (!profile) {
      return res.status(404).json({ error: 'Perfil não encontrado' });
    }

    res.json(profile);
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({ error: 'Erro ao buscar perfil' });
  }
});

// POST /api/profile - Criar/Atualizar perfil
app.post('/api/profile', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const data = ProfileSchema.parse(req.body);

    // Calcular TMB e calorias
    const tmb = calculateTMB(data.weight, data.height, data.age, data.gender);
    const dailyCalories = calculateDailyCalories(tmb, data.activityLevel, data.goal);
    const macros = calculateMacros(dailyCalories, data.goal);

    // Criar ou atualizar perfil
    const profile = await prisma.userProfile.upsert({
      where: { userId: req.userId },
      update: {
        ...data,
        tmb,
        dailyCalories,
        dailyProtein: macros.protein,
        dailyCarbs: macros.carbs,
        dailyFat: macros.fat,
      },
      create: {
        userId: req.userId!,
        ...data,
        tmb,
        dailyCalories,
        dailyProtein: macros.protein,
        dailyCarbs: macros.carbs,
        dailyFat: macros.fat,
      },
    });

    res.json({
      message: 'Perfil atualizado com sucesso',
      profile,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({ error: 'Erro ao atualizar perfil' });
  }
});

// ============================================
// ROTAS - ALIMENTOS
// ============================================

// GET /api/foods - Listar alimentos (com busca)
app.get('/api/foods', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { search, limit = '50' } = req.query;
    
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    const isPremium = user?.isPremium || false;

    const foods = await prisma.foodItem.findMany({
      where: {
        AND: [
          search ? {
            OR: [
              { name: { contains: search as string, mode: 'insensitive' } },
              { brand: { contains: search as string, mode: 'insensitive' } },
            ],
          } : {},
          isPremium ? {} : { isPremium: false }, // Free users: apenas alimentos free
        ],
      },
      take: parseInt(limit as string),
      orderBy: { name: 'asc' },
    });

    res.json(foods);
  } catch (error) {
    console.error('Erro ao buscar alimentos:', error);
    res.status(500).json({ error: 'Erro ao buscar alimentos' });
  }
});

// GET /api/foods/:id - Detalhes de um alimento
app.get('/api/foods/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const food = await prisma.foodItem.findUnique({
      where: { id: req.params.id },
    });

    if (!food) {
      return res.status(404).json({ error: 'Alimento não encontrado' });
    }

    res.json(food);
  } catch (error) {
    console.error('Erro ao buscar alimento:', error);
    res.status(500).json({ error: 'Erro ao buscar alimento' });
  }
});

// ============================================
// ROTAS - DIÁRIO ALIMENTAR
// ============================================

// GET /api/meals - Listar refeições do dia
app.get('/api/meals', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date as string) : new Date();
    
    // Início e fim do dia
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    const meals = await prisma.mealEntry.findMany({
      where: {
        userId: req.userId,
        createdAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        foodItem: true,
      },
      orderBy: { createdAt: 'asc' },
    });

    // Calcular totais do dia
    const totals = meals.reduce(
      (acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    res.json({ meals, totals });
  } catch (error) {
    console.error('Erro ao buscar refeições:', error);
    res.status(500).json({ error: 'Erro ao buscar refeições' });
  }
});

// POST /api/meals - Adicionar refeição
app.post('/api/meals', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const data = MealEntrySchema.parse(req.body);

    const meal = await prisma.mealEntry.create({
      data: {
        userId: req.userId!,
        ...data,
      },
      include: {
        foodItem: true,
      },
    });

    res.status(201).json({
      message: 'Refeição adicionada com sucesso',
      meal,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Erro ao adicionar refeição:', error);
    res.status(500).json({ error: 'Erro ao adicionar refeição' });
  }
});

// DELETE /api/meals/:id - Deletar refeição
app.delete('/api/meals/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const meal = await prisma.mealEntry.findUnique({
      where: { id: req.params.id },
    });

    if (!meal || meal.userId !== req.userId) {
      return res.status(404).json({ error: 'Refeição não encontrada' });
    }

    await prisma.mealEntry.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Refeição deletada com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar refeição:', error);
    res.status(500).json({ error: 'Erro ao deletar refeição' });
  }
});

// ============================================
// ROTAS - PLANOS DE DIETA
// ============================================

// GET /api/diet-plans - Listar planos
app.get('/api/diet-plans', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    const isPremium = user?.isPremium || false;

    const plans = await prisma.dietPlan.findMany({
      where: isPremium ? {} : { isPremium: false },
      orderBy: { name: 'asc' },
    });

    res.json(plans);
  } catch (error) {
    console.error('Erro ao buscar planos:', error);
    res.status(500).json({ error: 'Erro ao buscar planos' });
  }
});

// GET /api/diet-plans/:id - Detalhes do plano
app.get('/api/diet-plans/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const plan = await prisma.dietPlan.findUnique({
      where: { id: req.params.id },
    });

    if (!plan) {
      return res.status(404).json({ error: 'Plano não encontrado' });
    }

    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (plan.isPremium && !user?.isPremium) {
      return res.status(403).json({ error: 'Plano disponível apenas para usuários premium' });
    }

    res.json(plan);
  } catch (error) {
    console.error('Erro ao buscar plano:', error);
    res.status(500).json({ error: 'Erro ao buscar plano' });
  }
});

// ============================================
// ROTAS - TREINOS
// ============================================

// GET /api/workouts - Listar programas de treino
app.get('/api/workouts', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    const isPremium = user?.isPremium || false;

    const workouts = await prisma.workoutProgram.findMany({
      where: isPremium ? {} : { isPremium: false },
      include: {
        exercises: true,
      },
      orderBy: { name: 'asc' },
    });

    res.json(workouts);
  } catch (error) {
    console.error('Erro ao buscar treinos:', error);
    res.status(500).json({ error: 'Erro ao buscar treinos' });
  }
});

// GET /api/workouts/:id - Detalhes do treino
app.get('/api/workouts/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const workout = await prisma.workoutProgram.findUnique({
      where: { id: req.params.id },
      include: {
        exercises: true,
      },
    });

    if (!workout) {
      return res.status(404).json({ error: 'Treino não encontrado' });
    }

    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (workout.isPremium && !user?.isPremium) {
      return res.status(403).json({ error: 'Treino disponível apenas para usuários premium' });
    }

    res.json(workout);
  } catch (error) {
    console.error('Erro ao buscar treino:', error);
    res.status(500).json({ error: 'Erro ao buscar treino' });
  }
});

// POST /api/workouts/:id/complete - Marcar treino como concluído
app.post('/api/workouts/:id/complete', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const completion = await prisma.workoutCompletion.create({
      data: {
        userId: req.userId!,
        workoutProgramId: req.params.id,
      },
    });

    res.json({
      message: 'Treino marcado como concluído',
      completion,
    });
  } catch (error) {
    console.error('Erro ao marcar treino:', error);
    res.status(500).json({ error: 'Erro ao marcar treino' });
  }
});

// ============================================
// ROTAS - JEJUM INTERMITENTE
// ============================================

// GET /api/fasting - Obter status do jejum
app.get('/api/fasting', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const fasting = await prisma.fastingSession.findFirst({
      where: {
        userId: req.userId,
        endTime: null, // Jejum ativo
      },
      orderBy: { startTime: 'desc' },
    });

    res.json(fasting || { active: false });
  } catch (error) {
    console.error('Erro ao buscar jejum:', error);
    res.status(500).json({ error: 'Erro ao buscar jejum' });
  }
});

// POST /api/fasting/start - Iniciar jejum
app.post('/api/fasting/start', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { protocol } = req.body; // Ex: '16:8', '18:6', '20:4'

    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (protocol !== '16:8' && !user?.isPremium) {
      return res.status(403).json({ error: 'Protocolo disponível apenas para usuários premium' });
    }

    const fasting = await prisma.fastingSession.create({
      data: {
        userId: req.userId!,
        protocol,
        startTime: new Date(),
      },
    });

    res.json({
      message: 'Jejum iniciado com sucesso',
      fasting,
    });
  } catch (error) {
    console.error('Erro ao iniciar jejum:', error);
    res.status(500).json({ error: 'Erro ao iniciar jejum' });
  }
});

// POST /api/fasting/end - Finalizar jejum
app.post('/api/fasting/end', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const fasting = await prisma.fastingSession.findFirst({
      where: {
        userId: req.userId,
        endTime: null,
      },
      orderBy: { startTime: 'desc' },
    });

    if (!fasting) {
      return res.status(404).json({ error: 'Nenhum jejum ativo encontrado' });
    }

    const updated = await prisma.fastingSession.update({
      where: { id: fasting.id },
      data: { endTime: new Date() },
    });

    res.json({
      message: 'Jejum finalizado com sucesso',
      fasting: updated,
    });
  } catch (error) {
    console.error('Erro ao finalizar jejum:', error);
    res.status(500).json({ error: 'Erro ao finalizar jejum' });
  }
});

// ============================================
// ROTAS - REGISTRO DE PESO
// ============================================

// GET /api/weight - Histórico de peso
app.get('/api/weight', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { limit = '30' } = req.query;

    const entries = await prisma.weightEntry.findMany({
      where: { userId: req.userId },
      orderBy: { date: 'desc' },
      take: parseInt(limit as string),
    });

    res.json(entries);
  } catch (error) {
    console.error('Erro ao buscar peso:', error);
    res.status(500).json({ error: 'Erro ao buscar peso' });
  }
});

// POST /api/weight - Adicionar registro de peso
app.post('/api/weight', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const data = WeightEntrySchema.parse(req.body);

    const entry = await prisma.weightEntry.create({
      data: {
        userId: req.userId!,
        weight: data.weight,
        date: data.date ? new Date(data.date) : new Date(),
      },
    });

    res.status(201).json({
      message: 'Peso registrado com sucesso',
      entry,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Erro ao registrar peso:', error);
    res.status(500).json({ error: 'Erro ao registrar peso' });
  }
});

// ============================================
// ROTAS - REGISTRO DE ÁGUA
// ============================================

// GET /api/water - Consumo de água do dia
app.get('/api/water', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date as string) : new Date();
    
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    const entries = await prisma.waterEntry.findMany({
      where: {
        userId: req.userId,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      orderBy: { date: 'asc' },
    });

    const total = entries.reduce((sum, entry) => sum + entry.amount, 0);

    res.json({ entries, total });
  } catch (error) {
    console.error('Erro ao buscar água:', error);
    res.status(500).json({ error: 'Erro ao buscar água' });
  }
});

// POST /api/water - Adicionar consumo de água
app.post('/api/water', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const data = WaterEntrySchema.parse(req.body);

    const entry = await prisma.waterEntry.create({
      data: {
        userId: req.userId!,
        amount: data.amount,
        date: data.date ? new Date(data.date) : new Date(),
      },
    });

    res.status(201).json({
      message: 'Água registrada com sucesso',
      entry,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Erro ao registrar água:', error);
    res.status(500).json({ error: 'Erro ao registrar água' });
  }
});

// ============================================
// ROTAS - ARTIGOS/LIÇÕES
// ============================================

// GET /api/lessons - Listar artigos
app.get('/api/lessons', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    const isPremium = user?.isPremium || false;

    const lessons = await prisma.lesson.findMany({
      where: isPremium ? {} : { isPremium: false },
      orderBy: { createdAt: 'desc' },
      take: isPremium ? 100 : 10, // Free: 10 artigos, Premium: todos
    });

    res.json(lessons);
  } catch (error) {
    console.error('Erro ao buscar artigos:', error);
    res.status(500).json({ error: 'Erro ao buscar artigos' });
  }
});

// GET /api/lessons/daily - Lição do dia
app.get('/api/lessons/daily', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const lesson = await prisma.lesson.findFirst({
      where: { isPremium: false },
      orderBy: { createdAt: 'desc' },
    });

    res.json(lesson || { message: 'Nenhuma lição disponível hoje' });
  } catch (error) {
    console.error('Erro ao buscar lição do dia:', error);
    res.status(500).json({ error: 'Erro ao buscar lição do dia' });
  }
});

// ============================================
// ROTAS - ASSINATURA PREMIUM
// ============================================

// GET /api/subscription - Status da assinatura
app.get('/api/subscription', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        isPremium: true,
        premiumExpiresAt: true,
      },
    });

    res.json(user);
  } catch (error) {
    console.error('Erro ao buscar assinatura:', error);
    res.status(500).json({ error: 'Erro ao buscar assinatura' });
  }
});

// POST /api/subscription/activate - Ativar premium (simulação)
// Em produção, integrar com Google Play Billing / App Store
app.post('/api/subscription/activate', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { plan } = req.body; // 'monthly' ou 'yearly'

    const expiresAt = new Date();
    if (plan === 'yearly') {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    } else {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    }

    const user = await prisma.user.update({
      where: { id: req.userId },
      data: {
        isPremium: true,
        premiumExpiresAt: expiresAt,
      },
    });

    res.json({
      message: 'Assinatura premium ativada com sucesso',
      user: {
        isPremium: user.isPremium,
        premiumExpiresAt: user.premiumExpiresAt,
      },
    });
  } catch (error) {
    console.error('Erro ao ativar premium:', error);
    res.status(500).json({ error: 'Erro ao ativar premium' });
  }
});

// ============================================
// ROTAS - HEALTH CHECK
// ============================================

app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// ============================================
// INICIAR SERVIDOR
// ============================================

app.listen(PORT, () => {
  console.log(`🚀 NutriFit BR API rodando em http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Ambiente: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Encerrando servidor...');
  await prisma.$disconnect();
  process.exit(0);
});
