# CRM JAIFI - Sistema de Gestão de Leads B2B

Sistema completo de CRM para gestão de leads B2B com interface moderna e intuitiva. Este é um protótipo de alta fidelidade desenvolvido com React, TypeScript e Tailwind CSS, utilizando dados mockados para validação da UX/UI.

## 📋 Funcionalidades

### ✅ Implementado (Parte 1 - Frontend com Dados Mockados)

- **Dashboard Interativo**
  - 4 cards de métricas principais (Total de Leads, Taxa de Conversão, Conversas Hoje, Leads Quentes)
  - Gráfico de funil por status
  - Gráfico de pizza por origem dos leads
  - Gráfico de linha de leads criados nos últimos 7 dias
  - Lista de atividades recentes

- **Kanban Board**
  - Drag and drop entre 5 colunas (Novo Lead, Aquecimento, Qualificado, Convertido, Perdido)
  - Filtros por temperatura (Quente, Morno, Frio)
  - Busca por nome e email
  - Atualização automática de status ao mover cards
  - Contador de leads por coluna

- **Tabela de Leads**
  - Visualização completa de todos os leads
  - Paginação (10, 25, 50, 100 itens por página)
  - Busca global por nome, email, telefone ou CPF
  - Ações rápidas (Ver, Editar, Excluir)
  - Responsivo (cards em mobile)
  - Ordenação por colunas

- **Detalhes do Lead**
  - Visualização completa de todas as informações
  - Timeline de atividades
  - Estatísticas rápidas
  - Edição e exclusão

- **Relatórios**
  - Relatório diário com métricas do dia
  - Desempenho por status
  - Performance por origem com taxa de conversão
  - Top objeções dos leads

- **Recursos Gerais**
  - Layout responsivo (Desktop e Mobile)
  - Sidebar com navegação
  - Persistência de dados em localStorage
  - Sistema de notificações toast
  - 52 leads mockados com dados realistas
  - Dark mode ready (estrutura preparada)

## 🚀 Tecnologias Utilizadas

- **React 18+** - Biblioteca principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool moderna e rápida
- **Tailwind CSS** - Framework de CSS utilitário
- **React Router v6** - Roteamento
- **Context API** - Gerenciamento de estado
- **@hello-pangea/dnd** - Drag and drop para Kanban
- **Recharts** - Gráficos e visualizações
- **React Hot Toast** - Notificações
- **Lucide React** - Ícones
- **date-fns** - Manipulação de datas

## 📦 Instalação e Execução

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passos

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd CRM_JAIFI
```

2. Entre na pasta do frontend:
```bash
cd frontend
```

3. Instale as dependências:
```bash
npm install
```

4. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse no navegador:
```
http://localhost:5173
```

### Build para Produção

```bash
npm run build
```

O build será gerado na pasta `dist/`.

Para testar o build localmente:
```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/          # Componentes reutilizáveis
│   │   ├── dashboard/       # Componentes do Dashboard
│   │   ├── kanban/          # Componentes do Kanban
│   │   ├── leads/           # Componentes de Leads
│   │   ├── reports/         # Componentes de Relatórios
│   │   └── layout/          # Layout (Sidebar, Header)
│   ├── context/             # Context API
│   ├── hooks/               # Custom Hooks
│   ├── mocks/               # Dados mockados
│   ├── pages/               # Páginas principais
│   ├── types/               # Definições TypeScript
│   ├── utils/               # Utilitários (formatters, validators, calculations)
│   ├── App.tsx              # Componente principal
│   ├── main.tsx             # Entry point
│   └── index.css            # Estilos globais
├── public/                  # Arquivos estáticos
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Paleta de Cores

### Status
- **Novo Lead:** `#3B82F6` (azul)
- **Aquecimento:** `#F59E0B` (laranja)
- **Qualificado:** `#8B5CF6` (roxo)
- **Convertido:** `#10B981` (verde)
- **Perdido:** `#EF4444` (vermelho)

### Temperatura
- **Quente:** `#EF4444` (vermelho)
- **Morno:** `#F59E0B` (amarelo/laranja)
- **Frio:** `#3B82F6` (azul)

## 📊 Dados Mockados

O sistema inclui 52 leads mockados com:
- Distribuição realista entre os status
- Diferentes temperaturas
- Variadas origens (Site, Indicação, Telefone, Redes Sociais, Evento, Outro)
- Datas de criação nos últimos 60 dias
- Follow-ups variados
- Dados completos (nome, email, telefone, CPF, etc.)

Todos os dados são persistidos no `localStorage`, permitindo que alterações permaneçam entre sessões.

## 🔄 Gerenciamento de Estado

O sistema utiliza **Context API** para gerenciamento de estado global, com as seguintes funcionalidades:

- `addLead()` - Adicionar novo lead
- `updateLead()` - Atualizar lead existente
- `deleteLead()` - Excluir lead
- `getLead()` - Buscar lead por ID
- `filterLeads()` - Filtrar leads com múltiplos critérios
- `updateLeadStatus()` - Atualizar status (usado no Kanban)
- `resetLeads()` - Resetar para dados mockados originais

## 🎯 Próximos Passos

### Parte 2 - Backend (Não implementado)
- API REST com Node.js
- Integração com N8N para automações
- Banco de dados Supabase
- Autenticação e autorização

### Parte 3 - Integração (Não implementado)
- Conectar frontend ao backend
- Formulário completo de criação/edição de leads
- Upload de arquivos
- Relatórios avançados com exportação
- Notificações em tempo real

## 🐛 Problemas Conhecidos

- O formulário de criação/edição de leads está implementado de forma simplificada
- Não há autenticação (usuário mockado)
- Dados persistem apenas no localStorage (não há backend)

## 📝 Notas de Desenvolvimento

Este projeto foi desenvolvido como Parte 1 de um CRM completo. O foco foi criar uma aplicação frontend totalmente funcional com dados mockados para validar a experiência do usuário antes do desenvolvimento do backend.

Todos os componentes são responsivos e seguem as melhores práticas de React e TypeScript. O código está organizado e comentado para facilitar manutenção e expansão futura.

## 📄 Licença

Este projeto é privado e proprietário da JAIFI.

---

**Desenvolvido com ❤️ usando React + TypeScript + Tailwind CSS**
