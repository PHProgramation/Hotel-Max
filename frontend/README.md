# Frontend - Sistema de Usuários

Frontend React para o sistema de cadastro e login de usuários, desenvolvido com Vite, React Router e React Hook Form.

## 🚀 Funcionalidades

- ✅ **Página de Login** - Autenticação com email e senha
- ✅ **Página de Cadastro** - Criação de nova conta com validação
- ✅ **Dashboard** - Visão geral do sistema
- ✅ **Perfil do Usuário** - Edição de dados pessoais e alteração de senha
- ✅ **Autenticação JWT** - Gerenciamento de estado de autenticação
- ✅ **Validação de Formulários** - Validação em tempo real
- ✅ **Design Responsivo** - Interface adaptável para mobile e desktop
- ✅ **Notificações** - Feedback visual com toast notifications
- ✅ **Proteção de Rotas** - Rotas protegidas por autenticação

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca principal
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento
- **React Hook Form** - Gerenciamento de formulários
- **Axios** - Cliente HTTP
- **React Hot Toast** - Notificações
- **Lucide React** - Ícones
- **CSS Custom Properties** - Sistema de design

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Backend da API rodando na porta 3000

## 🛠️ Instalação

1. Navegue até a pasta frontend:
   ```bash
   cd frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   - Crie um arquivo `.env` baseado no `.env.example`
   - Configure a URL da API backend

4. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

5. Acesse a aplicação:
   ```
   http://localhost:3001
   ```

## 📁 Estrutura do Projeto

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── FormInput.jsx      # Componente de input reutilizável
│   │   ├── Layout.jsx         # Layout principal
│   │   ├── Header.jsx         # Cabeçalho da aplicação
│   │   ├── Sidebar.jsx        # Menu lateral
│   │   └── LoadingSpinner.jsx # Spinner de carregamento
│   ├── contexts/
│   │   └── AuthContext.jsx    # Context de autenticação
│   ├── pages/
│   │   ├── Login.jsx          # Página de login
│   │   ├── Cadastro.jsx       # Página de cadastro
│   │   ├── Dashboard.jsx      # Dashboard principal
│   │   └── Perfil.jsx         # Página de perfil
│   ├── services/
│   │   └── api.js             # Serviços da API
│   ├── config/
│   │   └── env.js             # Configurações de ambiente
│   ├── App.jsx                # Componente principal
│   ├── main.jsx               # Ponto de entrada
│   └── index.css              # Estilos globais
├── index.html                 # HTML principal
├── vite.config.js             # Configuração do Vite
├── package.json               # Dependências
└── README.md                  # Documentação
```

## 🎨 Sistema de Design

### Cores
- **Primary**: #3b82f6 (Azul)
- **Secondary**: #64748b (Cinza)
- **Success**: #10b981 (Verde)
- **Error**: #ef4444 (Vermelho)
- **Warning**: #f59e0b (Amarelo)

### Componentes
- **Cards**: Containers com sombra e bordas arredondadas
- **Buttons**: Botões com diferentes variantes (primary, secondary, outline)
- **Forms**: Inputs com validação e estados de erro
- **Layout**: Sistema de grid responsivo

## 🔐 Autenticação

A aplicação utiliza JWT (JSON Web Tokens) para autenticação:

1. **Login**: Usuário faz login e recebe um token
2. **Armazenamento**: Token é salvo no localStorage
3. **Interceptação**: Axios adiciona automaticamente o token nas requisições
4. **Proteção**: Rotas protegidas verificam a presença do token
5. **Expiração**: Token expirado redireciona para login

## 📱 Responsividade

A interface é totalmente responsiva e se adapta a diferentes tamanhos de tela:

- **Mobile**: Layout em coluna única
- **Tablet**: Grid de 2 colunas
- **Desktop**: Grid de 3 colunas

## 🧪 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# URL da API Backend
VITE_API_URL=http://localhost:3000

# Configurações do ambiente
VITE_APP_NAME=Sistema de Usuários
VITE_APP_VERSION=1.0.0
```

### Proxy de Desenvolvimento

O Vite está configurado para fazer proxy das requisições `/api` para o backend:

```javascript
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    }
  }
}
```

## 🚀 Deploy

### Build para Produção

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

### Deploy no Vercel

1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Deploy no Netlify

1. Conecte seu repositório ao Netlify
2. Configure o build command: `npm run build`
3. Configure o publish directory: `dist`

## 🐛 Solução de Problemas

### Erro de CORS
- Verifique se o backend está rodando
- Confirme se o proxy está configurado corretamente

### Erro de Autenticação
- Verifique se o token está sendo salvo no localStorage
- Confirme se o backend está retornando o token corretamente

### Erro de Build
- Verifique se todas as dependências estão instaladas
- Confirme se não há erros de sintaxe no código

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação
2. Consulte os logs do console
3. Abra uma issue no repositório

## 🔄 Atualizações

Para manter o projeto atualizado:

```bash
# Atualizar dependências
npm update

# Verificar dependências desatualizadas
npm outdated
```
