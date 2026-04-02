# 📚 CRUD com Node.js e MongoDB

## 🎯 Objetivo
Construir e evoluir um sistema CRUD completo com Front-end, Express e MongoDB, implementando todos os desafios solicitados.

## 📋 Estrutura do Projeto

```
Crud/
├── server.js                 # Arquivo principal do servidor
├── package.json              # Dependências do projeto
├── .env                      # Variáveis de ambiente
├── models/
│   └── Usuario.js           # Modelo de dados (Mongoose)
├── controllers/
│   └── usuarioController.js # Lógica de negócios (CRUD)
├── routes/
│   └── usuarioRoutes.js     # Definição de rotas
└── public/
    ├── index.html           # Interface do usuário
    ├── style.css            # Estilos
    └── script.js            # Lógica front-end
```

## ✨ Desafios Implementados

### ✅ PARTE 1: Front-end → Express → Mongoose → MongoDB
- [x] Fluxo completo de dados
- [x] Rotas CRUD funcionais
- [x] Integração com MongoDB via Mongoose
- [x] Testes de requisições

### ✅ DESAFIO 1: Adicionar Telefone
- [x] Campo telefone no Model
- [x] Input no HTML
- [x] Salvamento no banco
- [x] Exibição na lista

### ✅ DESAFIO 2: Criar Busca por Nome
- [x] Campo de busca funcional
- [x] Filtro em tempo real
- [x] Busca case-insensitive

### ✅ DESAFIO 3: Ordenar por Data
- [x] Listar do mais recente para o mais antigo
- [x] Data de criação em cada registro
- [x] Ordenação automática

### ✅ DESAFIO 4: Validação
- [x] Validação no back-end
- [x] Nome obrigatório
- [x] Email obrigatório
- [x] Mensagens de erro claras

### ✅ DESAFIOS EXTRAS
- [x] Botão de confirmação antes de excluir (modal)
- [x] Mensagem de sucesso
- [x] Paginação completa
- [x] Contador de registros

## 🚀 Como Usar

### 1. Pré-requisitos
- Node.js instalado (v14+)
- MongoDB instalado e rodando localmente
- npm ou yarn

### 2. Instalação

```bash
# Navegar para o diretório do projeto
cd Crud

# Instalar dependências
npm install
```

### 3. Configurar MongoDB

Certifique-se de que o MongoDB está rodando:

**Windows (com MongoDB instalado):**
```bash
mongod
```

**Ou usando MongoDB local padrão:**
- O projeto tenta conectar em `mongodb://localhost:27017/crud_database`

### 4. Iniciar o Servidor

```bash
# Modo produção
npm start

# Modo desenvolvimento (com nodemon)
npm run dev
```

Você verá:
```
✅ Conectado ao MongoDB com sucesso!
🚀 Servidor rodando em http://localhost:3000
```

### 5. Acessar a Aplicação

Abra no navegador:
```
http://localhost:3000
```

## 📡 API REST

### Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/usuarios` | Criar novo usuário |
| GET | `/api/usuarios` | Listar usuários com paginação e busca |
| GET | `/api/usuarios/:id` | Buscar usuário por ID |
| PUT | `/api/usuarios/:id` | Atualizar usuário |
| DELETE | `/api/usuarios/:id` | Deletar usuário |

### Exemplo de Requisição (POST)

```javascript
POST /api/usuarios
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@example.com",
  "telefone": "(11) 99999-9999"
}
```

### Exemplo de Resposta

```json
{
  "sucesso": true,
  "mensagem": "Usuário criado com sucesso!",
  "usuario": {
    "_id": "507f1f77bcf86cd799439011",
    "nome": "João Silva",
    "email": "joao@example.com",
    "telefone": "(11) 99999-9999",
    "dataCriacao": "2024-01-15T10:30:00.000Z"
  }
}
```

### Busca com Paginação

```
GET /api/usuarios?busca=João&pagina=1&limite=10
```

## 🎨 Features da Interface

- ✨ Design moderno e responsivo
- 📱 Compatível com mobile
- 🔍 Busca em tempo real
- 📄 Paginação inteligente
- 🎯 Validação de formulários
- ✅ Mensagens de feedback
- ⚠️ Confirmação antes de deletar
- 📊 Contador de registros
- 🎭 Animações suaves

## 🔧 Tecnologias Utilizadas

- **Backend:** Node.js + Express.js
- **Banco de Dados:** MongoDB + Mongoose
- **Frontend:** HTML5 + CSS3 + JavaScript (Vanilla)
- **Ferramentas:** npm, nodemon, CORS

## 📝 Validações Implementadas

### Back-end
- Nome obrigatório (validação Mongoose)
- Email obrigatório (validação Mongoose)
- Trimming automático de espaços
- Email em minúsculas
- Mensagens de erro personalizadas

### Front-end
- Inputs requeridos
- Validação antes de salvar
- Feedback visual de erros
- Desabilitação de botões quando necessário

## 🐛 Troubleshooting

### MongoDB não conecta
```
Erro: MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017

Solução: Verifique se o MongoDB está rodando
- Windows: mongod via prompt
- Ou use MongoDB Atlas (cloud)
```

### Porta 3000 já em uso
```bash
# Mude a porta no .env
PORT=3001
```

### Erros CORS
O servidor permite requisições de qualquer origem (CORS habilitado)

## 📚 Próximos Passos

- [ ] Autenticação de usuários
- [ ] Upload de imagem de perfil
- [ ] Soft delete (arquivamento)
- [ ] Histórico de alterações
- [ ] Exportar para CSV
- [ ] Testes unitários
- [ ] Docker

## 👨‍💻 Autor
Desenvolvido como projeto educacional para aprender Node.js + MongoDB

---

**Sucesso na jornada de aprendizado! 🚀**
