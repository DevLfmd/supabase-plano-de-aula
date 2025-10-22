# 🎓 Gerador de Planos de Aula com IA

Sistema inteligente que gera planos de aula personalizados utilizando Inteligência Artificial, alinhados com a Base Nacional Comum Curricular (BNCC) brasileira.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Stack Tecnológica](#stack-tecnológica)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Como Executar](#como-executar)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Decisões Técnicas](#decisões-técnicas)
- [Desafios Encontrados e Soluções](#desafios-encontrados-e-soluções)
- [API Reference](#api-reference)
- [Deploy](#deploy)
- [Contribuição](#contribuição)
- [Licença](#licença)

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido como parte de um sistema educacional que utiliza Inteligência Artificial para gerar planos de aula personalizados, seguindo as diretrizes da BNCC (Base Nacional Comum Curricular) brasileira.

### Objetivos
- **Automatizar** a criação de planos de aula
- **Alinhar** com a BNCC automaticamente
- **Personalizar** conforme necessidades específicas
- **Facilitar** o trabalho dos educadores

## ✨ Funcionalidades

### 🎨 Componentes do Plano de Aula
- **Introdução Lúdica**: Forma criativa e engajadora de apresentar o tema
- **Objetivo BNCC**: Alinhado à Base Nacional Comum Curricular com códigos específicos
- **Passo a Passo**: Roteiro detalhado para execução da atividade
- **Rubrica de Avaliação**: Critérios para avaliação do aprendizado

### 🚀 Recursos Técnicos
- **Interface Intuitiva**: Formulário fácil de usar
- **Validação de Dados**: Verificação automática dos campos obrigatórios
- **Processamento IA**: Geração inteligente de conteúdo educacional
- **Armazenamento**: Salvamento automático no banco de dados
- **Tratamento de Erros**: Mensagens claras e sugestões de solução

## 🛠️ Stack Tecnológica

### Frontend
- **Next.js 13** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Radix UI** - Componentes acessíveis
- **React Hook Form** - Gerenciamento de formulários

### Backend
- **Next.js API Routes** - Endpoints da API
- **Supabase** - Banco de dados PostgreSQL
- **Google AI Studio** - API Gemini para IA

### IA
- **Modelo**: Gemini 2.0 Flash
- **API**: Google AI Studio (gratuita)
- **Formato**: JSON estruturado

## 📋 Pré-requisitos

- **Node.js** 18+ 
- **npm** ou **yarn**
- **Conta Google** (para Gemini API)
- **Conta Supabase** (para banco de dados)

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd project
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env.local` na raiz do projeto:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase_aqui

# Google AI Studio / Gemini API
GEMINI_API_KEY=AIzaSyCj20nARS2jyOBljrmfMk8thrDENbKbHy4
```

## ⚙️ Configuração

### 1. Configurar Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. Vá em **Settings > API**
4. Copie a **URL** e a **chave anônima**
5. Cole no arquivo `.env.local`

### 2. Configurar Google AI Studio

1. Acesse [aistudio.google.com](https://aistudio.google.com)
2. Faça login com sua conta Google
3. Crie um novo projeto
4. Gere uma **API key**
5. Cole no arquivo `.env.local`

### 3. Executar Migração do Banco

Execute o seguinte SQL no editor SQL do Supabase:

```sql
-- Execute o conteúdo do arquivo supabase/migrations/20251021195401_create_lesson_plans_table.sql
```

## 🏃‍♂️ Como Executar

### Desenvolvimento
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:3000`

### Build para Produção
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

### Type Checking
```bash
npm run typecheck
```

## 📚 Como Usar

### 1. Acesse a Aplicação
- Abra `http://localhost:3000` no navegador

### 2. Preencha o Formulário
- **Título**: Nome do plano de aula
- **Disciplina**: Área de conhecimento
- **Ano/Série**: Nível educacional
- **Duração**: Tempo da aula
- **Número de Alunos**: Quantidade de estudantes
- **Objetivos**: O que os alunos devem aprender
- **Conhecimentos Préviios**: (Opcional)
- **Necessidades Especiais**: (Opcional)

### 3. Gere o Plano
- Clique em **"Gerar Plano de Aula"**
- Aguarde o processamento da IA
- Visualize o resultado completo

### 4. Resultado
O sistema gerará:
- ✅ Introdução lúdica personalizada
- ✅ Objetivo alinhado à BNCC
- ✅ Passo a passo detalhado
- ✅ Rubrica de avaliação
- ✅ Observações adicionais

## 📁 Estrutura do Projeto

```
project/
├── app/                          # App Router (Next.js 13)
│   ├── api/
│   │   └── generate-lesson-plan/ # API endpoint
│   │       └── route.ts         # Lógica da API
│   ├── globals.css              # Estilos globais
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Página inicial
├── components/                   # Componentes React
│   ├── lesson-plan-display.tsx  # Exibição do plano
│   ├── lesson-plan-form.tsx     # Formulário
│   └── ui/                      # Componentes UI (Radix)
├── lib/                         # Utilitários
│   ├── supabase.ts             # Configuração Supabase
│   └── utils.ts                # Funções auxiliares
├── hooks/                       # React Hooks
│   └── use-toast.ts            # Hook para notificações
├── supabase/                    # Migrações do banco
│   └── migrations/
│       └── 20251021195401_create_lesson_plans_table.sql
├── .env.local                   # Variáveis de ambiente
├── next.config.js              # Configuração Next.js
├── tailwind.config.ts          # Configuração Tailwind
└── package.json                # Dependências
```

## 🔧 Decisões Técnicas

### 1. **Escolha do Modelo de IA**
- **Modelo**: Gemini 2.0 Flash
- **Motivo**: Gratuito, rápido e adequado para geração de conteúdo educacional
- **Alternativas consideradas**: GPT-4 (pago), Claude (limitações)

### 2. **Arquitetura de Dados**
- **Banco**: PostgreSQL via Supabase
- **Campos JSONB**: Para flexibilidade em `activity_steps` e `evaluation_rubric`
- **RLS**: Row Level Security habilitado para controle de acesso

### 3. **Framework Frontend**
- **Next.js 13**: App Router para melhor performance
- **TypeScript**: Tipagem estática para maior confiabilidade
- **Tailwind CSS**: Desenvolvimento rápido e consistente

### 4. **Tratamento de Erros**
- **Logs detalhados**: Para debugging eficiente
- **Validação em camadas**: Frontend e backend
- **Mensagens específicas**: Para cada tipo de erro

### 5. **API Design**
- **Endpoint único**: `/api/generate-lesson-plan`
- **Método POST**: Para dados sensíveis
- **Resposta JSON**: Estruturada e consistente

## 🚨 Desafios Encontrados e Soluções

### 1. **Erro de Geração Estática**
**Problema**: `Page with dynamic = "error" couldn't be rendered statically`
**Solução**: 
- Removido `output: 'export'` do `next.config.js`
- Adicionado `export const dynamic = 'force-dynamic'` na API route
**Motivo**: API routes precisam ser dinâmicas, não estáticas

### 2. **Modelo Gemini Incompatível**
**Problema**: `models/gemini-1.5-flash is not found for API version v1beta`
**Solução**:
- Listado modelos disponíveis via API direta
- Escolhido `gemini-2.0-flash` (compatível e estável)
- Testado conectividade antes da implementação
**Motivo**: Modelos antigos não estão mais disponíveis

### 3. **Warning de Dependência Crítica**
**Problema**: Warning do Supabase RealtimeClient
**Solução**:
- Configurado webpack para ignorar warnings específicos
- Mantida funcionalidade sem afetar performance
**Motivo**: Warning conhecido da biblioteca Supabase

### 4. **Parsing de Resposta da IA**
**Problema**: IA retornava markdown em vez de JSON puro
**Solução**:
- Implementada limpeza robusta da resposta
- Regex para extrair JSON mesmo com markdown
- Validação de campos obrigatórios
**Motivo**: IA às vezes formata resposta com markdown

### 5. **Configuração de Variáveis de Ambiente**
**Problema**: Aplicação não encontrava variáveis
**Solução**:
- Criado arquivo `env.example` com template
- Documentação detalhada no `SETUP.md`
- Validação de variáveis na API
**Motivo**: Falta de documentação sobre configuração

## 📡 API Reference

### POST `/api/generate-lesson-plan`

Gera um plano de aula usando IA.

**Request Body:**
```json
{
  "title": "string",
  "subject": "string", 
  "grade_level": "string",
  "duration": "string",
  "student_count": number,
  "learning_goals": "string",
  "prerequisites": "string (opcional)",
  "special_needs": "string (opcional)"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "string",
    "ludic_introduction": "string",
    "bncc_objective": "string",
    "activity_steps": [...],
    "evaluation_rubric": [...],
    "additional_notes": "string"
  }
}
```

**Error Response:**
```json
{
  "error": "string",
  "details": "string (opcional)"
}
```

## 🚀 Deploy

### Opção 1: Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Opção 2: Netlify
```bash
npm run build
# Upload da pasta 'out' para Netlify
```

### Opção 3: Servidor Próprio
```bash
npm run build
npm start
```

**⚠️ Importante**: Para usar API routes, você precisa de um servidor Node.js. O `output: 'export'` só funciona para sites estáticos.

## 🤝 Contribuição

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### Padrões de Código
- Use **TypeScript** para tipagem
- Siga as **convenções** do Next.js
- Adicione **comentários** em código complexo
- Teste **localmente** antes de enviar

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

### Problemas Comuns
- **Erro 500**: Verifique as variáveis de ambiente
- **IA não responde**: Confirme a chave da API Gemini
- **Banco não conecta**: Verifique as credenciais do Supabase

### Contato
- **Issues**: Use o sistema de issues do GitHub
- **Documentação**: Consulte o `SETUP.md` para configuração
- **Logs**: Verifique o terminal para mensagens detalhadas

---