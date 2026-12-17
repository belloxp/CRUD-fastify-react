# Estoque de Camisetas

Sistema de estoque de camisetas com cadastro de **camisetas**, **usuários** e **movimentos**
de compra e venda. A venda baixa o estoque, e o valor total tem desconto por faixa de quantidade.

**Front:** React, Vite, React Router || 
**Back:** Node.js, Fastify, Sequelize, MySQL || 
**Testes:** Jest ||

## Rotas

| Método | Rota | O que faz |
|---|---|---|
| POST | `/camiseta` | Cadastra camiseta |
| GET | `/camisetas` | Lista camisetas |
| GET / PUT / DELETE | `/camiseta/:id` | Consulta, atualiza ou apaga |
| POST | `/usuario` | Cadastra usuário |
| GET | `/usuarios` | Lista usuários |
| GET / PUT / DELETE | `/usuario/:id` | Consulta, atualiza ou apaga |
| POST | `/movimento` | Registra compra ou venda (lote de 100 a 1000) |
| GET | `/movimentos` | Lista movimentos |

## Como rodar

Precisa de um **MySQL** em `localhost:3306` (usuário `root`, senha `senai`).

**Back:**
```bash
cd backend
npm install
node sync.js
npm start
```

**Testes** (com o back ligado):
```bash
cd backend
npm test
```

**Front:**
```bash
cd frontend
npm install
npm run dev
```

Abra http://localhost:5173

---

Guilherme Bello · [LinkedIn](https://linkedin.com/in/guilherme-bello-372989348)
