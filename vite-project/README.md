# Sistema de Usuários - React + API

Este projeto é um **CRUD de usuários** usando **React** no frontend e **Node.js + Express + SQLite** no backend.  
Permite **listar, adicionar e excluir usuários**, com os dados persistidos no banco SQLite.

---

## 🔹 Tecnologias utilizadas

- **Frontend:** React (via Vite)  
- **Backend:** Node.js + Express  
- **Banco de dados:** SQLite  
- **Estilização:** CSS simples  

---

## 📁 Estrutura do projeto


vite-project/
├ src/
│ ├ App.jsx
│ └ App.css
├ api/
│ ├ server.js
│ └ database.js
├ package.json
├ package-lock.json
└ vite.config.js


---

## ⚡ Passo a passo para rodar o projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/SEU_USUARIO/NOME_DO_REPO.git
cd NOME_DO_REPO
2️⃣ Rodar a API (backend)
cd vite-project/api
npm install
node server.js
A API ficará rodando em: http://localhost:3000
3️⃣ Rodar o React (frontend)

Em outro terminal:

cd vite-project
npm install
npm run dev
O frontend ficará em: http://localhost:5173
📝 Funcionalidades
✅ Listar usuários cadastrados
✅ Adicionar usuário
✅ Excluir usuário

Observação: os dados são persistidos no arquivo SQLite usuarios.db.

💡 Observações importantes
Para reiniciar a API, pressione CTRL + C no terminal e execute node server.js novamente.
O banco usuarios.db armazena os dados, então mesmo que a API seja reiniciada, os usuários cadastrados permanecem.
Não é necessário subir a pasta node_modules no GitHub. Ela será criada ao executar npm install.