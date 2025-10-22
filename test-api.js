// Script de teste para a API
const testData = {
  title: "Matemática Básica",
  subject: "Matemática",
  grade_level: "5º ano",
  duration: "50 minutos",
  student_count: 25,
  learning_goals: "Aprender operações básicas de adição e subtração",
  prerequisites: "Conhecimento de números naturais",
  special_needs: "Nenhuma"
};

async function testAPI() {
  try {
    console.log('Testando API...');
    console.log('Dados de teste:', testData);
    
    const response = await fetch('http://localhost:3000/api/generate-lesson-plan', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });
    
    console.log('Status da resposta:', response.status);
    
    const result = await response.json();
    console.log('Resposta da API:', result);
    
    if (response.ok) {
      console.log('✅ API funcionando corretamente!');
    } else {
      console.log('❌ Erro na API:', result.error);
      if (result.details) {
        console.log('Detalhes:', result.details);
      }
    }
  } catch (error) {
    console.error('❌ Erro ao testar API:', error.message);
  }
}

// Executar teste se chamado diretamente
if (typeof window === 'undefined') {
  testAPI();
}

