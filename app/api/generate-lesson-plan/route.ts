import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: Request) {
  try {
    console.log('API: Iniciando processamento da requisição');
    
    // Verificar se a API key está configurada
    if (!process.env.GEMINI_API_KEY) {
      console.error('API: GEMINI_API_KEY não configurada');
      return NextResponse.json(
        { error: 'Chave da API Gemini não configurada' },
        { status: 500 }
      );
    }

    const body = await request.json();
    console.log('API: Dados recebidos:', { 
      title: body.title, 
      subject: body.subject, 
      grade_level: body.grade_level 
    });
    
    const { title, subject, grade_level, duration, student_count, learning_goals, prerequisites, special_needs } = body;

    if (!title || !subject || !grade_level || !duration || !learning_goals) {
      console.error('API: Campos obrigatórios ausentes');
      return NextResponse.json(
        { error: 'Campos obrigatórios ausentes' },
        { status: 400 }
      );
    }

    console.log('API: Iniciando chamada para Gemini');
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `
Você é um especialista em educação brasileira e na Base Nacional Comum Curricular (BNCC).
Crie um plano de aula completo e detalhado com as seguintes especificações:

**Informações da Aula:**
- Tema: ${title}
- Disciplina: ${subject}
- Ano/Série: ${grade_level}
- Duração: ${duration}
- Número de alunos: ${student_count}
- Objetivos de aprendizagem: ${learning_goals}
${prerequisites ? `- Conhecimentos prévios: ${prerequisites}` : ''}
${special_needs ? `- Necessidades especiais: ${special_needs}` : ''}

**Formato de Resposta (OBRIGATÓRIO - retorne APENAS JSON válido, sem markdown):**

{
  "ludic_introduction": "Uma introdução criativa, envolvente e lúdica para apresentar o tema. Deve capturar a atenção dos alunos e despertar curiosidade. Seja específico e criativo.",
  "bncc_objective": "Objetivo de aprendizagem específico alinhado à BNCC, incluindo o código da habilidade (ex: EF05MA08). Seja preciso e cite a habilidade correta da BNCC para o ano e disciplina especificados.",
  "activity_steps": [
    {
      "step_number": 1,
      "description": "Descrição detalhada do primeiro passo da atividade",
      "duration": "10 minutos",
      "materials": ["material 1", "material 2"]
    },
    {
      "step_number": 2,
      "description": "Descrição detalhada do segundo passo",
      "duration": "15 minutos",
      "materials": ["material 1"]
    }
  ],
  "evaluation_rubric": [
    {
      "criterion": "Nome do critério de avaliação 1",
      "levels": {
        "insufficient": "Descrição do nível insuficiente",
        "developing": "Descrição do nível em desenvolvimento",
        "proficient": "Descrição do nível proficiente",
        "advanced": "Descrição do nível avançado"
      }
    },
    {
      "criterion": "Nome do critério de avaliação 2",
      "levels": {
        "insufficient": "Descrição do nível insuficiente",
        "developing": "Descrição do nível em desenvolvimento",
        "proficient": "Descrição do nível proficiente",
        "advanced": "Descrição do nível avançado"
      }
    }
  ],
  "additional_notes": "Observações importantes, sugestões de diferenciação, dicas para o professor, possíveis desafios e como superá-los"
}

**IMPORTANTE:**
1. Retorne APENAS o JSON, sem formatação markdown, sem \`\`\`json, sem explicações adicionais
2. A introdução lúdica deve ser específica para o tema, não genérica
3. Cite o código correto da BNCC (verifique o ano e a disciplina)
4. Inclua pelo menos 4-6 passos detalhados na atividade
5. Crie pelo menos 3 critérios de avaliação com os 4 níveis cada
6. As durações dos passos devem somar aproximadamente a duração total da aula
7. Seja específico, prático e adaptado ao contexto brasileiro
`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    console.log('API: Resposta recebida da IA (primeiros 200 chars):', text.substring(0, 200));

    let lessonPlanData;
    try {
      // Limpar a resposta da IA removendo markdown e espaços extras
      let cleanedText = text
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .replace(/^```/g, '')
        .replace(/```$/g, '')
        .trim();
      
      // Se ainda contém markdown, tentar extrair apenas o JSON
      if (cleanedText.includes('```')) {
        const jsonMatch = cleanedText.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
        if (jsonMatch) {
          cleanedText = jsonMatch[1];
        }
      }
      
      console.log('API: Texto limpo para parsing:', cleanedText.substring(0, 200));
      lessonPlanData = JSON.parse(cleanedText);
      console.log('API: JSON parseado com sucesso');
    } catch (parseError) {
      console.error('API: Erro ao fazer parse da resposta da IA:', parseError);
      console.error('API: Resposta original:', text);
      console.error('API: Texto limpo:', cleanedText);
      return NextResponse.json(
        { 
          error: 'Erro ao processar resposta da IA. Por favor, tente novamente.',
          details: 'A IA retornou um formato inválido'
        },
        { status: 500 }
      );
    }

    // Validar se todos os campos necessários estão presentes na resposta da IA
    if (!lessonPlanData.ludic_introduction || !lessonPlanData.bncc_objective || 
        !lessonPlanData.activity_steps || !lessonPlanData.evaluation_rubric) {
      console.error('API: Resposta da IA incompleta:', lessonPlanData);
      return NextResponse.json(
        { error: 'A IA não retornou todos os campos necessários' },
        { status: 500 }
      );
    }

    const lessonPlan = {
      title,
      subject,
      grade_level,
      duration,
      student_count: student_count || 30, // valor padrão se não fornecido
      ludic_introduction: lessonPlanData.ludic_introduction,
      bncc_objective: lessonPlanData.bncc_objective,
      activity_steps: lessonPlanData.activity_steps,
      evaluation_rubric: lessonPlanData.evaluation_rubric,
      additional_notes: lessonPlanData.additional_notes || '',
    };

    console.log('API: Salvando no Supabase...');
    
    // Verificar se as variáveis do Supabase estão configuradas
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.error('API: Variáveis do Supabase não configuradas');
      return NextResponse.json(
        { error: 'Configuração do banco de dados não encontrada' },
        { status: 500 }
      );
    }

    const { data, error } = await supabase
      .from('lesson_plans')
      .insert([lessonPlan])
      .select()
      .maybeSingle();

    if (error) {
      console.error('API: Erro ao salvar no Supabase:', error);
      return NextResponse.json(
        { 
          error: 'Erro ao salvar plano de aula',
          details: error.message 
        },
        { status: 500 }
      );
    }

    console.log('API: Plano de aula salvo com sucesso');
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API: Erro geral:', error);
    
    // Verificar se é um erro de rede ou de API
    if (error instanceof Error) {
      if (error.message.includes('fetch')) {
        return NextResponse.json(
          { 
            error: 'Erro de conexão com a API da IA',
            details: 'Verifique sua conexão com a internet'
          },
          { status: 500 }
        );
      }
      
      if (error.message.includes('API key')) {
        return NextResponse.json(
          { 
            error: 'Chave da API inválida',
            details: 'Verifique se a chave da API Gemini está correta'
          },
          { status: 500 }
        );
      }
    }
    
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: 'Tente novamente em alguns instantes'
      },
      { status: 500 }
    );
  }
}
