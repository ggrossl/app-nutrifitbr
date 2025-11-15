// Serviço de reconhecimento de alimentos por IA

import { findCustomFood, calculateCustomFoodNutrients } from './customFoods';

export interface DetectedFood {
  name: string;
  weight: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export async function analyzeFoodImage(imageData: string): Promise<DetectedFood[]> {
  try {
    // Aqui você integraria com a API de IA (OpenAI Vision, Google Cloud Vision, etc.)
    // Por enquanto, vou criar uma estrutura que pode ser facilmente integrada
    
    const response = await fetch('/api/analyze-food', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image: imageData }),
    });

    if (!response.ok) {
      throw new Error('Erro ao analisar imagem');
    }

    const data = await response.json();
    return data.foods;
  } catch (error) {
    console.error('Erro ao analisar imagem:', error);
    throw error;
  }
}

// Banco de dados nutricional completo e internacional (valores por 100g)
export const nutritionalDatabase: Record<string, { calories: number; protein: number; carbs: number; fat: number }> = {
  // GRÃOS E CEREAIS
  'arroz branco': { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  'arroz integral': { calories: 111, protein: 2.6, carbs: 23, fat: 0.9 },
  'arroz basmati': { calories: 121, protein: 2.7, carbs: 25, fat: 0.4 },
  'arroz selvagem': { calories: 101, protein: 4, carbs: 21, fat: 0.3 },
  'quinoa': { calories: 120, protein: 4.4, carbs: 21, fat: 1.9 },
  'aveia': { calories: 389, protein: 17, carbs: 66, fat: 7 },
  'granola': { calories: 471, protein: 13, carbs: 64, fat: 20 },
  'trigo': { calories: 339, protein: 13, carbs: 72, fat: 2.5 },
  'cevada': { calories: 354, protein: 12, carbs: 73, fat: 2.3 },
  'centeio': { calories: 338, protein: 10, carbs: 76, fat: 1.6 },
  'milho': { calories: 86, protein: 3.3, carbs: 19, fat: 1.4 },
  'cuscuz marroquino': { calories: 112, protein: 3.8, carbs: 23, fat: 0.2 },
  'bulgur': { calories: 83, protein: 3.1, carbs: 19, fat: 0.2 },
  'amaranto': { calories: 102, protein: 3.8, carbs: 19, fat: 1.6 },

  // LEGUMINOSAS
  'feijão preto': { calories: 77, protein: 4.5, carbs: 14, fat: 0.5 },
  'feijão carioca': { calories: 76, protein: 4.8, carbs: 13.6, fat: 0.5 },
  'feijão branco': { calories: 139, protein: 9.7, carbs: 25, fat: 0.4 },
  'feijão vermelho': { calories: 127, protein: 8.7, carbs: 23, fat: 0.5 },
  'lentilha': { calories: 116, protein: 9, carbs: 20, fat: 0.4 },
  'grão de bico': { calories: 164, protein: 8.9, carbs: 27, fat: 2.6 },
  'ervilha': { calories: 81, protein: 5.4, carbs: 14, fat: 0.4 },
  'soja': { calories: 173, protein: 16.6, carbs: 9.9, fat: 9 },
  'edamame': { calories: 122, protein: 11, carbs: 10, fat: 5 },
  'fava': { calories: 110, protein: 7.6, carbs: 19, fat: 0.4 },

  // PROTEÍNAS ANIMAIS - CARNES
  'peito de frango': { calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  'coxa de frango': { calories: 209, protein: 26, carbs: 0, fat: 11 },
  'frango inteiro': { calories: 239, protein: 27, carbs: 0, fat: 14 },
  'peru': { calories: 135, protein: 30, carbs: 0, fat: 0.7 },
  'pato': { calories: 337, protein: 19, carbs: 0, fat: 28 },
  'carne bovina': { calories: 250, protein: 26, carbs: 0, fat: 15 },
  'picanha': { calories: 210, protein: 27, carbs: 0, fat: 11 },
  'filé mignon': { calories: 179, protein: 29, carbs: 0, fat: 6 },
  'costela': { calories: 290, protein: 25, carbs: 0, fat: 21 },
  'carne moída': { calories: 332, protein: 14, carbs: 0, fat: 30 },
  'bife': { calories: 271, protein: 26, carbs: 0, fat: 18 },
  'carne de porco': { calories: 242, protein: 27, carbs: 0, fat: 14 },
  'bacon': { calories: 541, protein: 37, carbs: 1.4, fat: 42 },
  'linguiça': { calories: 301, protein: 13, carbs: 1.5, fat: 27 },
  'salsicha': { calories: 290, protein: 11, carbs: 3, fat: 26 },
  'presunto': { calories: 145, protein: 21, carbs: 1.5, fat: 6 },
  'mortadela': { calories: 311, protein: 13, carbs: 3, fat: 28 },
  'cordeiro': { calories: 294, protein: 25, carbs: 0, fat: 21 },
  'vitela': { calories: 172, protein: 31, carbs: 0, fat: 5 },

  // PROTEÍNAS ANIMAIS - PEIXES E FRUTOS DO MAR
  'salmão': { calories: 208, protein: 20, carbs: 0, fat: 13 },
  'atum': { calories: 144, protein: 23, carbs: 0, fat: 5 },
  'tilápia': { calories: 96, protein: 20, carbs: 0, fat: 1.7 },
  'bacalhau': { calories: 82, protein: 18, carbs: 0, fat: 0.7 },
  'sardinha': { calories: 208, protein: 25, carbs: 0, fat: 11 },
  'truta': { calories: 148, protein: 20, carbs: 0, fat: 7 },
  'robalo': { calories: 97, protein: 18, carbs: 0, fat: 2 },
  'pescada': { calories: 86, protein: 17, carbs: 0, fat: 1.6 },
  'camarão': { calories: 99, protein: 24, carbs: 0.2, fat: 0.3 },
  'lagosta': { calories: 89, protein: 19, carbs: 0, fat: 0.9 },
  'lula': { calories: 92, protein: 15.6, carbs: 3.1, fat: 1.4 },
  'polvo': { calories: 82, protein: 14.9, carbs: 2.2, fat: 1 },
  'mexilhão': { calories: 86, protein: 11.9, carbs: 3.7, fat: 2.2 },
  'ostra': { calories: 68, protein: 7, carbs: 3.9, fat: 2.5 },
  'caranguejo': { calories: 97, protein: 19, carbs: 0, fat: 1.5 },

  // OVOS E LATICÍNIOS
  'ovo': { calories: 155, protein: 13, carbs: 1.1, fat: 11 },
  'clara de ovo': { calories: 52, protein: 11, carbs: 0.7, fat: 0.2 },
  'gema de ovo': { calories: 322, protein: 16, carbs: 3.6, fat: 27 },
  'leite integral': { calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
  'leite desnatado': { calories: 34, protein: 3.4, carbs: 5, fat: 0.1 },
  'leite de soja': { calories: 54, protein: 3.3, carbs: 6, fat: 1.8 },
  'leite de amêndoas': { calories: 17, protein: 0.6, carbs: 0.6, fat: 1.1 },
  'leite de coco': { calories: 230, protein: 2.3, carbs: 6, fat: 24 },
  'iogurte natural': { calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3 },
  'iogurte grego': { calories: 97, protein: 9, carbs: 3.6, fat: 5 },
  'queijo mussarela': { calories: 280, protein: 25, carbs: 2.2, fat: 19 },
  'queijo cheddar': { calories: 403, protein: 25, carbs: 1.3, fat: 33 },
  'queijo parmesão': { calories: 431, protein: 38, carbs: 4.1, fat: 29 },
  'queijo cottage': { calories: 98, protein: 11, carbs: 3.4, fat: 4.3 },
  'queijo ricota': { calories: 174, protein: 11, carbs: 3.4, fat: 13 },
  'queijo brie': { calories: 334, protein: 21, carbs: 0.5, fat: 28 },
  'queijo gouda': { calories: 356, protein: 25, carbs: 2.2, fat: 27 },
  'cream cheese': { calories: 342, protein: 6, carbs: 4.1, fat: 34 },
  'requeijão': { calories: 264, protein: 9, carbs: 3, fat: 25 },
  'manteiga': { calories: 717, protein: 0.9, carbs: 0.1, fat: 81 },
  'margarina': { calories: 717, protein: 0.2, carbs: 0.9, fat: 81 },

  // TUBÉRCULOS E RAÍZES
  'batata doce': { calories: 86, protein: 1.6, carbs: 20, fat: 0.1 },
  'batata inglesa': { calories: 77, protein: 2, carbs: 17, fat: 0.1 },
  'batata frita': { calories: 312, protein: 3.4, carbs: 41, fat: 15 },
  'mandioca': { calories: 160, protein: 1.4, carbs: 38, fat: 0.3 },
  'inhame': { calories: 118, protein: 1.5, carbs: 28, fat: 0.2 },
  'cará': { calories: 118, protein: 2.3, carbs: 27, fat: 0.2 },
  'beterraba': { calories: 43, protein: 1.6, carbs: 10, fat: 0.2 },
  'cenoura': { calories: 41, protein: 0.9, carbs: 10, fat: 0.2 },
  'rabanete': { calories: 16, protein: 0.7, carbs: 3.4, fat: 0.1 },
  'nabo': { calories: 28, protein: 0.9, carbs: 6.4, fat: 0.1 },

  // MASSAS E PÃES
  'macarrão': { calories: 131, protein: 5, carbs: 25, fat: 1.1 },
  'macarrão integral': { calories: 124, protein: 5.3, carbs: 26, fat: 0.5 },
  'espaguete': { calories: 158, protein: 5.8, carbs: 31, fat: 0.9 },
  'penne': { calories: 157, protein: 5.5, carbs: 31, fat: 0.9 },
  'lasanha': { calories: 135, protein: 5.3, carbs: 23, fat: 2.4 },
  'nhoque': { calories: 130, protein: 3.5, carbs: 27, fat: 0.5 },
  'ramen': { calories: 436, protein: 10, carbs: 62, fat: 16 },
  'pão francês': { calories: 300, protein: 8, carbs: 58, fat: 3.3 },
  'pão integral': { calories: 247, protein: 13, carbs: 41, fat: 3.4 },
  'pão de forma': { calories: 266, protein: 8.7, carbs: 49, fat: 3.3 },
  'pão de centeio': { calories: 259, protein: 8.5, carbs: 48, fat: 3.3 },
  'pão sírio': { calories: 275, protein: 9, carbs: 56, fat: 1.2 },
  'croissant': { calories: 406, protein: 8.2, carbs: 46, fat: 21 },
  'brioche': { calories: 375, protein: 8.2, carbs: 50, fat: 15 },
  'bagel': { calories: 257, protein: 10, carbs: 50, fat: 1.7 },
  'tortilha': { calories: 304, protein: 8, carbs: 51, fat: 7 },
  'pizza': { calories: 266, protein: 11, carbs: 33, fat: 10 },

  // VEGETAIS FOLHOSOS
  'alface': { calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2 },
  'rúcula': { calories: 25, protein: 2.6, carbs: 3.7, fat: 0.7 },
  'espinafre': { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
  'couve': { calories: 49, protein: 4.3, carbs: 9, fat: 0.9 },
  'agrião': { calories: 11, protein: 2.3, carbs: 1.3, fat: 0.1 },
  'acelga': { calories: 19, protein: 1.8, carbs: 3.7, fat: 0.2 },
  'repolho': { calories: 25, protein: 1.3, carbs: 5.8, fat: 0.1 },
  'couve-flor': { calories: 25, protein: 1.9, carbs: 5, fat: 0.3 },
  'brócolis': { calories: 34, protein: 2.8, carbs: 7, fat: 0.4 },
  'couve de bruxelas': { calories: 43, protein: 3.4, carbs: 9, fat: 0.3 },

  // VEGETAIS DIVERSOS
  'tomate': { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
  'pepino': { calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1 },
  'pimentão': { calories: 31, protein: 1, carbs: 6, fat: 0.3 },
  'berinjela': { calories: 25, protein: 1, carbs: 6, fat: 0.2 },
  'abobrinha': { calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3 },
  'abóbora': { calories: 26, protein: 1, carbs: 6.5, fat: 0.1 },
  'chuchu': { calories: 19, protein: 0.8, carbs: 4.5, fat: 0.1 },
  'quiabo': { calories: 33, protein: 1.9, carbs: 7.5, fat: 0.2 },
  'vagem': { calories: 31, protein: 1.8, carbs: 7, fat: 0.2 },
  'aspargo': { calories: 20, protein: 2.2, carbs: 3.9, fat: 0.1 },
  'cogumelo': { calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3 },
  'champignon': { calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3 },
  'shitake': { calories: 34, protein: 2.2, carbs: 6.8, fat: 0.5 },
  'azeitona': { calories: 115, protein: 0.8, carbs: 6.3, fat: 11 },

  // FRUTAS
  'banana': { calories: 89, protein: 1.1, carbs: 23, fat: 0.3 },
  'maçã': { calories: 52, protein: 0.3, carbs: 14, fat: 0.2 },
  'laranja': { calories: 47, protein: 0.9, carbs: 12, fat: 0.1 },
  'morango': { calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3 },
  'uva': { calories: 69, protein: 0.7, carbs: 18, fat: 0.2 },
  'melancia': { calories: 30, protein: 0.6, carbs: 7.6, fat: 0.2 },
  'melão': { calories: 34, protein: 0.8, carbs: 8.2, fat: 0.2 },
  'abacaxi': { calories: 50, protein: 0.5, carbs: 13, fat: 0.1 },
  'manga': { calories: 60, protein: 0.8, carbs: 15, fat: 0.4 },
  'mamão': { calories: 43, protein: 0.5, carbs: 11, fat: 0.3 },
  'pera': { calories: 57, protein: 0.4, carbs: 15, fat: 0.1 },
  'pêssego': { calories: 39, protein: 0.9, carbs: 10, fat: 0.3 },
  'ameixa': { calories: 46, protein: 0.7, carbs: 11, fat: 0.3 },
  'kiwi': { calories: 61, protein: 1.1, carbs: 15, fat: 0.5 },
  'abacate': { calories: 160, protein: 2, carbs: 8.5, fat: 15 },
  'coco': { calories: 354, protein: 3.3, carbs: 15, fat: 33 },
  'limão': { calories: 29, protein: 1.1, carbs: 9.3, fat: 0.3 },
  'tangerina': { calories: 53, protein: 0.8, carbs: 13, fat: 0.3 },
  'goiaba': { calories: 68, protein: 2.6, carbs: 14, fat: 1 },
  'caqui': { calories: 70, protein: 0.6, carbs: 19, fat: 0.2 },
  'figo': { calories: 74, protein: 0.8, carbs: 19, fat: 0.3 },
  'framboesa': { calories: 52, protein: 1.2, carbs: 12, fat: 0.7 },
  'mirtilo': { calories: 57, protein: 0.7, carbs: 14, fat: 0.3 },
  'amora': { calories: 43, protein: 1.4, carbs: 10, fat: 0.5 },
  'cereja': { calories: 63, protein: 1.1, carbs: 16, fat: 0.2 },
  'lichia': { calories: 66, protein: 0.8, carbs: 17, fat: 0.4 },
  'maracujá': { calories: 97, protein: 2.2, carbs: 23, fat: 0.7 },
  'açaí': { calories: 70, protein: 1.3, carbs: 6.2, fat: 5 },

  // OLEAGINOSAS E SEMENTES
  'amendoim': { calories: 567, protein: 26, carbs: 16, fat: 49 },
  'castanha de caju': { calories: 553, protein: 18, carbs: 30, fat: 44 },
  'castanha do pará': { calories: 656, protein: 14, carbs: 12, fat: 66 },
  'amêndoa': { calories: 579, protein: 21, carbs: 22, fat: 50 },
  'noz': { calories: 654, protein: 15, carbs: 14, fat: 65 },
  'pistache': { calories: 560, protein: 20, carbs: 28, fat: 45 },
  'avelã': { calories: 628, protein: 15, carbs: 17, fat: 61 },
  'macadâmia': { calories: 718, protein: 7.9, carbs: 14, fat: 76 },
  'semente de girassol': { calories: 584, protein: 21, carbs: 20, fat: 51 },
  'semente de abóbora': { calories: 559, protein: 30, carbs: 11, fat: 49 },
  'semente de chia': { calories: 486, protein: 17, carbs: 42, fat: 31 },
  'semente de linhaça': { calories: 534, protein: 18, carbs: 29, fat: 42 },
  'gergelim': { calories: 573, protein: 18, carbs: 23, fat: 50 },

  // ÓLEOS E GORDURAS
  'azeite': { calories: 884, protein: 0, carbs: 0, fat: 100 },
  'óleo de coco': { calories: 862, protein: 0, carbs: 0, fat: 100 },
  'óleo de girassol': { calories: 884, protein: 0, carbs: 0, fat: 100 },
  'óleo de soja': { calories: 884, protein: 0, carbs: 0, fat: 100 },
  'óleo de canola': { calories: 884, protein: 0, carbs: 0, fat: 100 },
  'óleo de milho': { calories: 884, protein: 0, carbs: 0, fat: 100 },
  'banha': { calories: 902, protein: 0, carbs: 0, fat: 100 },

  // DOCES E SOBREMESAS
  'chocolate ao leite': { calories: 535, protein: 7.6, carbs: 59, fat: 30 },
  'chocolate amargo': { calories: 546, protein: 4.9, carbs: 61, fat: 31 },
  'chocolate branco': { calories: 539, protein: 5.9, carbs: 59, fat: 32 },
  'sorvete': { calories: 207, protein: 3.5, carbs: 24, fat: 11 },
  'bolo': { calories: 257, protein: 4.5, carbs: 40, fat: 9 },
  'brownie': { calories: 466, protein: 6.1, carbs: 51, fat: 27 },
  'cookie': { calories: 502, protein: 5.6, carbs: 64, fat: 25 },
  'pudim': { calories: 143, protein: 4.1, carbs: 21, fat: 5 },
  'mousse': { calories: 189, protein: 3.5, carbs: 18, fat: 12 },
  'brigadeiro': { calories: 380, protein: 4, carbs: 55, fat: 17 },
  'beijinho': { calories: 370, protein: 3.5, carbs: 58, fat: 14 },
  'doce de leite': { calories: 315, protein: 6.8, carbs: 55, fat: 7.4 },
  'geleia': { calories: 278, protein: 0.4, carbs: 69, fat: 0.1 },
  'mel': { calories: 304, protein: 0.3, carbs: 82, fat: 0 },
  'açúcar': { calories: 387, protein: 0, carbs: 100, fat: 0 },

  // BEBIDAS
  'café': { calories: 2, protein: 0.3, carbs: 0, fat: 0 },
  'chá verde': { calories: 1, protein: 0, carbs: 0, fat: 0 },
  'chá preto': { calories: 1, protein: 0, carbs: 0.3, fat: 0 },
  'suco de laranja': { calories: 45, protein: 0.7, carbs: 10, fat: 0.2 },
  'suco de uva': { calories: 60, protein: 0.4, carbs: 15, fat: 0.1 },
  'refrigerante': { calories: 42, protein: 0, carbs: 11, fat: 0 },
  'cerveja': { calories: 43, protein: 0.5, carbs: 3.6, fat: 0 },
  'vinho tinto': { calories: 85, protein: 0.1, carbs: 2.6, fat: 0 },
  'vinho branco': { calories: 82, protein: 0.1, carbs: 2.6, fat: 0 },
  'whisky': { calories: 250, protein: 0, carbs: 0, fat: 0 },
  'vodka': { calories: 231, protein: 0, carbs: 0, fat: 0 },

  // FAST FOOD E COMIDAS PROCESSADAS
  'hambúrguer': { calories: 295, protein: 17, carbs: 24, fat: 14 },
  'cheeseburger': { calories: 303, protein: 16, carbs: 25, fat: 15 },
  'hot dog': { calories: 290, protein: 10, carbs: 24, fat: 17 },
  'nuggets': { calories: 296, protein: 15, carbs: 18, fat: 18 },
  'batata frita fast food': { calories: 312, protein: 3.4, carbs: 41, fat: 15 },
  'onion rings': { calories: 407, protein: 5.3, carbs: 38, fat: 26 },
  'taco': { calories: 226, protein: 9.4, carbs: 21, fat: 12 },
  'burrito': { calories: 206, protein: 7.6, carbs: 26, fat: 8 },
  'nachos': { calories: 346, protein: 9.2, carbs: 36, fat: 19 },
  'wrap': { calories: 179, protein: 7.8, carbs: 25, fat: 5.6 },

  // COMIDA ASIÁTICA
  'sushi': { calories: 143, protein: 6, carbs: 21, fat: 3.5 },
  'sashimi': { calories: 127, protein: 20, carbs: 0, fat: 4.4 },
  'temaki': { calories: 128, protein: 5.8, carbs: 18, fat: 3.2 },
  'yakisoba': { calories: 158, protein: 5.6, carbs: 27, fat: 3.4 },
  'gyoza': { calories: 211, protein: 8.9, carbs: 22, fat: 9.5 },
  'tempura': { calories: 199, protein: 9.4, carbs: 18, fat: 10 },
  'pad thai': { calories: 190, protein: 9, carbs: 25, fat: 6 },
  'curry': { calories: 104, protein: 3.5, carbs: 12, fat: 5 },
  'pho': { calories: 194, protein: 9.6, carbs: 29, fat: 3.7 },
  'bibimbap': { calories: 490, protein: 22, carbs: 75, fat: 11 },
  'kimchi': { calories: 15, protein: 1.1, carbs: 2.4, fat: 0.5 },

  // COMIDA ITALIANA
  'risoto': { calories: 143, protein: 3.4, carbs: 22, fat: 4.5 },
  'polenta': { calories: 70, protein: 1.7, carbs: 15, fat: 0.4 },
  'gnocchi': { calories: 130, protein: 3.5, carbs: 27, fat: 0.5 },
  'carbonara': { calories: 195, protein: 8.1, carbs: 18, fat: 10 },
  'bolonhesa': { calories: 104, protein: 5.6, carbs: 9.8, fat: 4.5 },
  'pesto': { calories: 263, protein: 5.1, carbs: 5, fat: 25 },

  // COMIDA MEXICANA
  'guacamole': { calories: 160, protein: 2, carbs: 8.5, fat: 15 },
  'salsa': { calories: 36, protein: 1.5, carbs: 8, fat: 0.2 },
  'quesadilla': { calories: 234, protein: 10, carbs: 23, fat: 12 },
  'enchilada': { calories: 143, protein: 6.7, carbs: 16, fat: 6 },
  'fajita': { calories: 131, protein: 12, carbs: 11, fat: 4.5 },

  // CONDIMENTOS E TEMPEROS
  'ketchup': { calories: 112, protein: 1.2, carbs: 27, fat: 0.1 },
  'mostarda': { calories: 66, protein: 4.4, carbs: 6.4, fat: 3.3 },
  'maionese': { calories: 680, protein: 1, carbs: 0.6, fat: 75 },
  'molho de soja': { calories: 53, protein: 5.6, carbs: 4.9, fat: 0.1 },
  'vinagre': { calories: 18, protein: 0, carbs: 0.04, fat: 0 },
  'sal': { calories: 0, protein: 0, carbs: 0, fat: 0 },
  'pimenta': { calories: 251, protein: 10, carbs: 64, fat: 3.3 },
  'alho': { calories: 149, protein: 6.4, carbs: 33, fat: 0.5 },
  'cebola': { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1 },
  'gengibre': { calories: 80, protein: 1.8, carbs: 18, fat: 0.8 },
  'orégano': { calories: 265, protein: 9, carbs: 69, fat: 4.3 },
  'manjericão': { calories: 23, protein: 3.2, carbs: 2.7, fat: 0.6 },
  'salsa': { calories: 36, protein: 3, carbs: 6.3, fat: 0.8 },
  'coentro': { calories: 23, protein: 2.1, carbs: 3.7, fat: 0.5 },
};

export function calculateNutrients(foodName: string, weight: number) {
  const normalizedName = foodName.toLowerCase();
  
  // Primeiro, verifica se é um alimento customizado
  const customFood = findCustomFood(normalizedName);
  if (customFood) {
    return calculateCustomFoodNutrients(customFood, weight);
  }
  
  // Se não for customizado, busca no banco de dados padrão
  const baseNutrients = nutritionalDatabase[normalizedName];
  
  if (!baseNutrients) {
    // Valores padrão se o alimento não estiver no banco de dados
    return {
      calories: Math.round((weight / 100) * 100),
      protein: Math.round((weight / 100) * 5),
      carbs: Math.round((weight / 100) * 15),
      fat: Math.round((weight / 100) * 3),
    };
  }

  return {
    calories: Math.round((weight / 100) * baseNutrients.calories),
    protein: Number(((weight / 100) * baseNutrients.protein).toFixed(1)),
    carbs: Number(((weight / 100) * baseNutrients.carbs).toFixed(1)),
    fat: Number(((weight / 100) * baseNutrients.fat).toFixed(1)),
  };
}
