# 📦 Orders API

API REST em **Node.js** para gerenciamento de pedidos, com **PostgreSQL** como banco de dados.

---

## 🚀 Tecnologias

- **Node.js** + **Express**
- **PostgreSQL** + **Sequelize**
- **Swagger UI** (documentação)
- **dotenv** (variáveis de ambiente)

---

## ⚙️ Configuração e Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/orders-api.git
cd orders-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Crie o banco de dados no PostgreSQL
```bash
psql -U postgres -c "CREATE DATABASE orders_db;"
```

### 4. Configure as variáveis de ambiente
```bash
cp .env.example .env
```
Edite o arquivo `.env`:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=orders_db
DB_USER=postgres
DB_PASS=acesso23
```

### 5. Inicie o servidor
```bash
# Produção
npm start

# Desenvolvimento (com hot-reload)
npm run dev
```

> As tabelas `Order` e `Items` são criadas automaticamente no banco ao iniciar o servidor.

---

## 🗄️ Estrutura do Banco de Dados

**Tabela: Order**
| Coluna | Tipo |
|---|---|
| id | INTEGER (PK) |
| orderId | STRING |
| value | FLOAT |
| creationDate | DATE |

**Tabela: Items**
| Coluna | Tipo |
|---|---|
| id | INTEGER (PK) |
| orderId | STRING (FK) |
| productId | INTEGER |
| quantity | INTEGER |
| price | FLOAT |

---

## 🔁 Mapeamento de Campos

A API recebe os dados no formato de negócio e transforma internamente antes de salvar:

| Campo de Entrada | Campo no Banco |
|---|---|
| `numeroPedido` | `orderId` |
| `valorTotal` | `value` |
| `dataCriacao` | `creationDate` |
| `items[].idItem` | `items[].productId` |
| `items[].quantidadeItem` | `items[].quantity` |
| `items[].valorItem` | `items[].price` |

---

## 📋 Endpoints

| Método | URL | Descrição |
|---|---|---|
| POST | `/order` | Criar novo pedido |
| GET | `/order/:orderId` | Buscar pedido por ID |
| GET | `/order/list` | Listar todos os pedidos |
| PUT | `/order/:orderId` | Atualizar pedido |
| DELETE | `/order/:orderId` | Deletar pedido |

---

## 📨 Exemplo de Request — Criar Pedido

```bash
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--data '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
        {
            "idItem": 2434,
            "quantidadeItem": 1,
            "valorItem": 1000
        }
    ]
}'
```

### ✅ Response (201 Created)
```json
{
  "success": true,
  "message": "Pedido criado com sucesso.",
  "data": {
    "id": 1,
    "orderId": "v10089015vdb-01",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "id": 1,
        "orderId": "v10089015vdb-01",
        "productId": 2434,
        "quantity": 1,
        "price": 1000
      }
    ]
  }
}
```

---

## 📄 Documentação Swagger

Após iniciar o servidor, acesse:
```
http://localhost:3000/api-docs
```

---

## 🗂 Estrutura do Projeto

```
orders-api/
├── src/
│   ├── config/
│   │   ├── database.js        # Conexão com PostgreSQL (Sequelize)
│   │   └── swagger.js         # Configuração do Swagger
│   ├── controllers/
│   │   └── orderController.js # Lógica de negócio + mapping
│   ├── middlewares/
│   │   └── errorMiddleware.js # Tratamento de erros global
│   ├── models/
│   │   └── Order.js           # Models Sequelize (Order + Items)
│   ├── routes/
│   │   └── orderRoutes.js     # Definição das rotas
│   ├── app.js                 # Configuração do Express
│   └── server.js              # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 📊 Códigos HTTP Utilizados

| Código | Descrição |
|---|---|
| 200 | OK |
| 201 | Recurso criado com sucesso |
| 400 | Dados inválidos / campos ausentes |
| 404 | Pedido não encontrado |
| 409 | Conflito (pedido já existe) |
| 500 | Erro interno do servidor |