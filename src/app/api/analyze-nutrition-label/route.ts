import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { image, productName } = await request.json();

    if (!image || !productName) {
      return NextResponse.json(
        { error: 'Imagem e nome do produto são obrigatórios' },
        { status: 400 }
      );
    }

    // Aqui você integraria com a API de IA (OpenAI Vision API) para extrair dados da tabela nutricional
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
                text: `Analise esta tabela nutricional e extraia as seguintes informações por 100g do produto:
                - Calorias (kcal)
                - Proteínas (g)
                - Carboidratos (g)
                - Gorduras totais (g)
                
                Retorne APENAS um JSON no formato:
                {
                  "servingSize": "tamanho da porção em gramas",
                  "calories": número,
                  "protein": número,
                  "carbs": número,
                  "fat": número
                }
                
                Se a tabela mostrar valores para uma porção diferente de 100g, faça a conversão para 100g.`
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
        max_tokens: 500
      })
    });

    const data = await response.json();
    const nutritionData = JSON.parse(data.choices[0].message.content);
    */

    // Por enquanto, retornamos dados simulados para demonstração
    // Você deve substituir isso pela integração real com a API de IA
    const mockNutritionData = {
      servingSize: '100g',
      calories: 250,
      protein: 8.5,
      carbs: 35,
      fat: 9.2,
    };

    return NextResponse.json({
      success: true,
      productName,
      nutrition: mockNutritionData,
    });
  } catch (error) {
    console.error('Erro ao analisar tabela nutricional:', error);
    return NextResponse.json(
      { error: 'Erro ao processar tabela nutricional' },
      { status: 500 }
    );
  }
}
