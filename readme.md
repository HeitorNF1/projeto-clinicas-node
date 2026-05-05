# 🚀 Setup Completo — Node.js + TypeScript + Fastify + Prisma

Guia base para criar rapidamente o esqueleto de uma API backend moderna.

---

## 🟢 1. Inicializar projeto Node

```bash
npm init -y
```

---

## 🟢 2. Instalar TypeScript + ferramentas

```bash
npm install typescript --save-dev
npx tsc --init
npm install tsx
```

---

## 🟢 3. Configurar TypeScript (`tsconfig.json`)

Recomendado:

```json
{
  "compilerOptions": {
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "target": "ES2022",
    "lib": ["ES2022"],
    "types": ["node"],
    "strict": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "skipLibCheck": true
  }
}
```

---

## 🟢 4. Script para rodar o projeto

No `package.json`:

```json
"scripts": {
  "dev": "tsx watch src/server.ts"
}
```

---

## 🟢 5. Instalar Fastify

```bash
npm install fastify @fastify/cors
```

---

## 🟢 6. Instalar Prisma

```bash
npm install prisma --save-dev
npm install @prisma/client
```

---

### 👉 Inicializar Prisma

```bash
npx prisma init
```

---

### 👉 Após editar o `schema.prisma`

```bash
npx prisma generate
```

---

### 👉 Sincronizar com banco

```bash
npx prisma db push
```

---

### 👉 Interface visual (opcional)

```bash
npx prisma studio
```

---

## 🟢 7. Variáveis de ambiente (.env)

Exemplo:

```env
DATABASE_URL="mongodb+srv://user:senha@cluster/db"
```

---

## 🟢 8. Estrutura básica de pastas

```
src/
  server.ts
  routes/
  prisma/
    index.ts

prisma/
  schema.prisma
```

---

## 🟢 9. Instalar tipos do Node

```bash
npm install -D @types/node
```

---

## 🟢 10. Prisma Client (exemplo)

```ts
// src/prisma/index.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default prisma
```

---

## 🟢 11. Rodar projeto

```bash
npm run dev
```

---

# ⚠️ Dicas importantes

* Sempre rodar após alterar o schema:

```bash
npx prisma generate
```

* Não alterar o `output` do Prisma sem necessidade

* Usar Node LTS (18 ou 20)

* Se usar TypeScript moderno:

```ts
import type { FastifyReply } from 'fastify'
```

---

# 💡 Extras (opcional, recomendado)

```bash
npm install dotenv
npm install zod
npm install -D eslint prettier
```

---

# 🔥 Automação útil

Adicionar no `package.json`:

```json
"scripts": {
  "postinstall": "prisma generate"
}
```

---

# 🎯 Resumo rápido

```bash
npm init -y
npm install typescript tsx
npx tsc --init
npm install fastify @fastify/cors
npm install prisma --save-dev
npm install @prisma/client
npx prisma init
npx prisma generate
npx prisma db push
npm run dev
```

---

## ✅ Pronto!

Com isso você já consegue subir rapidamente qualquer API com:

* Fastify
* Prisma
* TypeScript
* MongoDB (ou outro banco)

---
