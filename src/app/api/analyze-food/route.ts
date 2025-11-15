import { NextRequest, NextResponse } from 'next/server';
import { calculateNutrients } from '@/lib/foodRecognition';

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json();

    if (!image) {
      return NextResponse.json(
        { error: 'Imagem não fornecida' },
        { status: 400 }
      );
    }

    // Aqui você integraria com a API de IA (OpenAI Vision API)
    // Exemplo de integração com OpenAI:
    /*
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analise esta imagem de comida e identifique todos os alimentos visíveis. Para cada alimento, estime o peso em gramas. Retorne no formato JSON: [{"name": "nome do alimento", "weight": peso em gramas}]'
              },
              {
                type: 'image_url',
                image_url: {
                  url: image
                }
              }
            ]
          }
        ],
        max_tokens: 1000
      })
    });

    const data = await response.json();
    const detectedFoods = JSON.parse(data.choices[0].message.content);
    */

    // Por enquanto, retornamos dados simulados para demonstração
    // Você deve substituir isso pela integração real com a API de IA
    const mockDetectedFoods = [
      { name: 'Arroz Branco', weight: 150 },
      { name: 'Feijão Preto', weight: 100 },
      { name: 'Peito de Frango', weight: 120 },
      { name: 'Salada Verde', weight: 80 },
    ];

    // Calcula os nutrientes para cada alimento detectado
    const foodsWithNutrients = mockDetectedFoods.map(food => {
      const nutrients = calculateNutrients(food.name, food.weight);
      return {
        name: food.name,
        weight: food.weight,
        ...nutrients,
      };
    });

    return NextResponse.json({ foods: foodsWithNutrients });
  } catch (error) {
    console.error('Erro ao processar imagem:', error);
    return NextResponse.json(
      { error: 'Erro ao processar imagem' },
      { status: 500 }
    );
  }
}
