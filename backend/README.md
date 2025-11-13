# API CRUD de Usuários

API completa para cadastro e gerenciamento de usuários com autenticação JWT e integração com Supabase.

## 🚀 Funcionalidades

- ✅ Cadastro de usuários
- ✅ Login com JWT
- ✅ Listagem de usuários (com paginação)
- ✅ Busca de usuário por ID
- ✅ Atualização de dados do usuário
- ✅ Alteração de senha
- ✅ Soft delete (desativação)
- ✅ Hard delete (remoção permanente)
- ✅ Validação de dados com Joi
- ✅ Autenticação e autorização
- ✅ Rate limiting
- ✅ Criptografia de senhas com bcrypt
- ✅ Middleware de segurança

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Conta no Supabase
- Banco de dados PostgreSQL (via Supabase)

## 🛠️ Instalação

1. Clone o repositório
2. Navegue até a pasta backend:
   ```bash
   cd backend
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `.env`
   - Configure as variáveis do Supabase e JWT

5. Execute o servidor:
   ```bash
   # Desenvolvimento
   npm run dev
   
   # Produção
   npm start
   ```

## 🗄️ Estrutura do Banco de Dados

A API utiliza a seguinte estrutura de tabela:

```sql
CREATE TABLE public_usuario (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL,
    cpf VARCHAR(14) UNIQUE NOT NULL,
    endereco TEXT,
    telefone VARCHAR(20),
    pronome VARCHAR(20),
    senha TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    data_nascimento DATE,
    timeSTAMP TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    active BOOLEAN DEFAULT TRUE,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID
);
```

## 📚 Endpoints da API

### Autenticação

#### Cadastro de Usuário
```http
POST /api/usuarios/cadastro
Content-Type: application/json

{
  "nome": "João Silva",
  "cpf": "123.456.789-00",
  "email": "joao@email.com",
  "senha": "senha123",
  "telefone": "(11) 99999-9999",
  "endereco": "Rua das Flores, 123",
  "pronome": "ele/dele",
  "data_nascimento": "1990-01-01"
}
```

#### Login
```http
POST /api/usuarios/login
Content-Type: application/json

{
  "email": "joao@email.com",
  "senha": "senha123"
}
```

### Usuários (Requer Autenticação)

#### Listar Usuários
```http
GET /api/usuarios?page=1&limit=10
Authorization: Bearer <token>
```

#### Buscar Usuário por ID
```http
GET /api/usuarios/:id
Authorization: Bearer <token>
```

#### Atualizar Usuário
```http
PUT /api/usuarios/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "nome": "João Silva Santos",
  "telefone": "(11) 88888-8888"
}
```

#### Alterar Senha
```http
PUT /api/usuarios/:id/senha
Authorization: Bearer <token>
Content-Type: application/json

{
  "senha_atual": "senha123",
  "nova_senha": "novaSenha456"
}
```

#### Desativar Usuário (Soft Delete)
```http
DELETE /api/usuarios/:id
Authorization: Bearer <token>
```

#### Remover Usuário Permanentemente
```http
DELETE /api/usuarios/:id/permanent
Authorization: Bearer <token>
```

### Perfil do Usuário Logado

#### Obter Perfil
```http
GET /api/usuarios/perfil
Authorization: Bearer <token>
```

#### Atualizar Perfil
```http
PUT /api/usuarios/perfil
Authorization: Bearer <token>
Content-Type: application/json

{
  "nome": "João Silva Santos",
  "telefone": "(11) 88888-8888"
}
```

#### Alterar Senha do Perfil
```http
PUT /api/usuarios/perfil/senha
Authorization: Bearer <token>
Content-Type: application/json

{
  "senha_atual": "senha123",
  "nova_senha": "novaSenha456"
}
```

## 🔐 Autenticação

A API utiliza JWT (JSON Web Tokens) para autenticação. Inclua o token no header:

```http
Authorization: Bearer <seu_token_jwt>
```

## 📝 Validações

### Cadastro de Usuário
- **nome**: Obrigatório, 2-255 caracteres
- **cpf**: Obrigatório, formato 000.000.000-00
- **email**: Obrigatório, formato de email válido
- **senha**: Obrigatório, 6-100 caracteres
- **telefone**: Opcional, formato (00) 00000-0000
- **endereco**: Opcional, máximo 500 caracteres
- **pronome**: Opcional, máximo 20 caracteres
- **data_nascimento**: Opcional, não pode ser futura

### Login
- **email**: Obrigatório, formato de email válido
- **senha**: Obrigatório

## 🛡️ Segurança

- Rate limiting (100 req/15min geral, 5 req/15min para auth)
- Criptografia de senhas com bcrypt (12 rounds)
- Validação de dados com Joi
- Headers de segurança com Helmet
- CORS configurado
- JWT com expiração de 24h

## 📊 Respostas da API

### Sucesso
```json
{
  "success": true,
  "message": "Operação realizada com sucesso",
  "data": {
    // dados retornados
  }
}
```

### Erro
```json
{
  "success": false,
  "message": "Descrição do erro",
  "errors": [
    {
      "field": "campo",
      "message": "mensagem de erro"
    }
  ]
}
```

## 🔧 Variáveis de Ambiente

```env
# Supabase
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=sua_chave_anonima
SUPABASE_SERVICE_KEY=sua_chave_de_servico

# JWT
JWT_SECRET=seu_jwt_secret_muito_seguro

# Servidor
PORT=3000
NODE_ENV=development
```

## 🧪 Testando a API

### Com curl

```bash
# Cadastro
curl -X POST http://localhost:3000/api/usuarios/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "cpf": "123.456.789-00",
    "email": "joao@email.com",
    "senha": "senha123"
  }'

# Login
curl -X POST http://localhost:3000/api/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "senha": "senha123"
  }'
```

### Com Postman/Insomnia

Importe as rotas e configure o token JWT no header Authorization.

## 📁 Estrutura do Projeto

```
backend/
├── config/
│   ├── database.js      # Configuração do Supabase
│   └── env.js          # Configurações de ambiente
├── controllers/
│   └── usuarioController.js  # Lógica de negócio
├── middleware/
│   ├── auth.js         # Autenticação JWT
│   ├── validation.js   # Validação de dados
│   └── errorHandler.js # Tratamento de erros
├── models/
│   └── Usuario.js      # Modelo de dados
├── routes/
│   └── usuarioRoutes.js # Rotas da API
├── app.js              # Servidor principal
├── package.json        # Dependências
└── README.md          # Documentação
```

## 🚀 Deploy

Para fazer deploy em produção:

1. Configure as variáveis de ambiente
2. Instale as dependências: `npm install --production`
3. Execute: `npm start`

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação ou abra uma issue.
