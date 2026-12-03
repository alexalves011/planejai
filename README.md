# Planejaí

Planejaí é uma aplicação web para simular metas financeiras pessoais e visualizar o impacto de renda, despesas e dívidas no planejamento. Com os dados informados, o projeto calcula valores preliminares e solicita ao Google Gemini uma análise personalizada para apoiar a tomada de decisão.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini API](https://img.shields.io/badge/Google_Gemini_API-Generative_AI-8E75B2?logo=googlegemini&logoColor=white)](https://ai.google.dev/)

## 💡 Sobre o projeto

Planejar uma meta financeira pode ser difícil quando não se tem clareza sobre quanto sobra no orçamento ou quanto é necessário economizar por mês. O Planejaí reúne essas informações em uma simulação simples: renda mensal, custos fixos, dívidas, objetivo, custo e prazo.

Com esses dados, a aplicação calcula a economia mensal disponível e a necessária para alcançar a meta. Em seguida, envia um prompt estruturado ao serviço de geração de conteúdo do Google Gemini. A resposta solicitada é um JSON com diagnóstico, viabilidade, sugestões para reorganizar gastos, ideias de renda extra, sugestão de investimento e uma mensagem motivacional.

> As análises são informativas e não substituem a orientação de um profissional financeiro.

## ✨ Funcionalidades principais

- **Simulação financeira:** coleta os dados de orçamento e da meta, calcula valores preliminares e apresenta resultados.
- **Insights com Google Gemini API:** gera um prompt com os dados da simulação e solicita uma resposta em JSON com campos definidos pela aplicação.
- **Tema claro e escuro:** oferece alternância entre os temas, usa a preferência do sistema operacional como padrão inicial e salva a escolha no `localStorage`.
- **Navegação SPA:** usa React Router DOM com `createBrowserRouter`; o layout compartilhado renderiza as páginas filhas por meio de `Outlet`.
- **Carregamento com skeletons:** utiliza `react-loading-skeleton` enquanto os insights estão sendo carregados.
- **Interface responsiva:** estilos com Tailwind CSS e breakpoints responsivos para diferentes tamanhos de tela.
- **Persistência local:** guarda os dados das simulações e os insights no `localStorage` do navegador.

## 🧰 Tecnologias e ferramentas

Dependências e ferramentas listadas no `package.json`:

- **React 19** e **React DOM 19** — interface e renderização.
- **TypeScript 6** — tipagem do código.
- **Vite 8** — servidor de desenvolvimento e build.
- **Tailwind CSS 4** e `@tailwindcss/vite` — estilos utilitários e integração com Vite. O tema do projeto usa `@theme` e `@layer`.
- **React Router DOM 7** — roteamento da aplicação.
- **Lucide React** — ícones.
- **React Loading Skeleton** — estados de carregamento.
- **Fontsource Inter** (`@fontsource/inter`) — arquivos da fonte Inter.
- **Google Gemini API** — geração dos insights, chamada por `fetch` à API REST.
- **ESLint 10**, `typescript-eslint` e plugins — análise estática e regras para React/TypeScript.
- **Prettier 3** e `prettier-plugin-tailwindcss` — formatação.

**Nota sobre a integração com IA:** o projeto não inclui o SDK `@google/generative-ai`; a chamada ao Gemini é feita diretamente por `fetch`. Também não há `react-hook-form` nas dependências atuais.

## 🗂️ Arquitetura e estrutura de pastas

```text
planejai/
├── public/                         # Arquivos públicos e ícones
├── src/
│   ├── Pages/                      # Páginas de formulário e resultado
│   ├── assets/                     # Imagens usadas pela interface
│   ├── components/
│   │   ├── Layout/                 # Layout compartilhado com Outlet
│   │   ├── features/
│   │   │   ├── insights/           # Conteúdo e erros dos insights
│   │   │   ├── simulation/         # Formulário e etapas da simulação
│   │   │   └── simulationResults/  # Cards e insights do resultado
│   │   └── shared/                 # Componentes reutilizáveis
│   ├── context/theme/              # Contexto e provider de tema
│   ├── data/                       # Dados das etapas e prompt de IA
│   ├── hooks/                      # Hooks de tema, insights e armazenamento
│   ├── routes/                     # Configuração das rotas
│   ├── services/                   # Comunicação com a API de IA
│   ├── styles/                     # Variáveis e tema CSS
│   ├── utils/                      # Cálculos financeiros e moeda
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

O fluxo principal passa pelo formulário em `/`, cujos dados são armazenados no navegador. A rota `/resultado/:id` recupera a simulação e apresenta os cálculos e insights; o roteador também declara `/historico`.

## 🚀 Como executar localmente

### Pré-requisitos

- **Node.js** compatível com Vite 8 (Node.js `20.19+` ou `22.12+`).
- **npm**, incluído na instalação do Node.js. O repositório contém `package-lock.json`.
- Uma chave de API criada no [Google AI Studio](https://aistudio.google.com/app/apikey).

### Passo a passo

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/alexalves011/planejai.git
   cd planejai
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env.local` na raiz do projeto com sua chave:

   ```env
   VITE_GEMINI_API_KEY=sua_chave_da_api
   ```

   Exemplo de conteúdo para um `.env.example`:

   ```env
   VITE_GEMINI_API_KEY=
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```


