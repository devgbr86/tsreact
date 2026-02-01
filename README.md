# Meu Projeto React + TypeScript + Vite

Projeto básico de demonstração usando **React**, **TypeScript** e **Vite**.

Este é um projeto de estudo criado para entender os fundamentos do React moderno, gerenciamento de estado e deploy.

## 🚀 Tecnologias

- **React** 18 - Biblioteca para interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool moderna e rápida
- **CSS** vanilla - Estilização sem frameworks

## 📦 Como rodar localmente

### Pré-requisitos

- **Node.js** instalado (versão 16 ou superior)
- **Git** instalado

### 1. Clone o repositório

```bash
git clone https://github.com/SEU-USUARIO/meu-projeto-react.git
cd meu-projeto-react
```

### 2. Instale as dependências

```bash
npm install
```

Este comando instala todas as bibliotecas necessárias listadas no `package.json`.

### 3. Rode o projeto em desenvolvimento

```bash
npm run dev
```

Acesse: `http://localhost:5173`

O servidor vai recarregar automaticamente sempre que você salvar alterações (hot reload).

## 🎯 Funcionalidades

### Contador Interativo

O aplicativo demonstra o uso básico de **estado (state)** no React através de um contador simples.

**Código principal** (`src/App.tsx`):

```tsx
import { useState } from 'react'
import './App.css'

function App() {
  // useState cria uma variável de estado
  // contador: valor atual (começa em 0)
  // setContador: função que atualiza o valor
  const [contador, setContador] = useState(0)

  return (
    <div className="App">
      <h1>Meu Primeiro Projeto React + TypeScript</h1>
      
      {/* Mostra o valor atual do contador */}
      <p>Contador: {contador}</p>
      
      {/* Quando clica, soma +1 no contador */}
      <button onClick={() => setContador(contador + 1)}>
        Clica aqui
      </button>
    </div>
  )
}

export default App
```

### Como funciona o código:

**1. Importação do useState**

```tsx
import { useState } from 'react'
```

O `useState` é um **hook** do React que permite criar variáveis que, quando mudam, atualizam a interface automaticamente.

**2. Criação do estado**

```tsx
const [contador, setContador] = useState(0)
```

- `useState(0)` → cria uma variável que começa com valor **0**
- `contador` → variável que guarda o valor atual
- `setContador` → função que **atualiza** o valor do contador

**3. Renderização do valor**

```tsx
<p>Contador: {contador}</p>
```

As chaves `{}` permitem inserir JavaScript dentro do HTML (JSX). Sempre que `contador` muda, esse parágrafo atualiza automaticamente.

**4. Botão que incrementa**

```tsx
<button onClick={() => setContador(contador + 1)}>
```

- `onClick` → evento de clique
- `() => setContador(contador + 1)` → função que pega o valor atual e soma +1
- Quando clica → `setContador` é chamado → React re-renderiza o componente → interface atualiza

## 📂 Estrutura do projeto

```
meu-projeto-react/
├── src/
│   ├── App.tsx          # Componente principal (onde fica o contador)
│   ├── main.tsx         # Ponto de entrada do React
│   ├── App.css          # Estilos do componente App
│   ├── index.css        # Estilos globais
│   └── vite-env.d.ts    # Tipos do Vite para TypeScript
├── public/              # Arquivos estáticos (imagens, ícones)
├── index.html           # HTML base da aplicação
├── vite.config.ts       # Configuração do Vite
├── tsconfig.json        # Configuração do TypeScript
├── package.json         # Dependências e scripts
└── README.md            # Este arquivo
```

## 🛠️ Scripts disponíveis

```bash
npm run dev       # Inicia servidor de desenvolvimento (localhost:5173)
npm run build     # Gera build otimizado para produção (pasta dist/)
npm run preview   # Preview local do build de produção
npm run deploy    # Faz deploy no GitHub Pages
```

### Como funciona cada comando:

- **`npm run dev`** - Usa o Vite para rodar um servidor local rápido com hot reload
- **`npm run build`** - Compila TypeScript → otimiza código → gera pasta `dist/`
- **`npm run preview`** - Testa o build localmente antes de fazer deploy
- **`npm run deploy`** - Usa `gh-pages` para publicar a pasta `dist/` no GitHub Pages

## 🌐 Deploy

### GitHub Pages (gratuito)

#### Configuração inicial:

**1. Edite `vite.config.ts`** e adicione o `base`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/meu-projeto-react/'  // Nome do seu repositório
})
```

**2. Instale gh-pages:**

```bash
npm install --save-dev gh-pages
```

**3. Adicione scripts no `package.json`:**

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

**4. Faça o deploy:**

```bash
npm run deploy
```

**5. Ative no GitHub:**

- Vá em **Settings** → **Pages**
- Em **Branch**, selecione **gh-pages** → **/root** → **Save**

**URL do site:** `https://SEU-USUARIO.github.io/meu-projeto-react/`

#### Atualizar o site:

```bash
git add .
git commit -m "atualizacao"
git push
npm run deploy
```

### Vercel (alternativa rápida)

```bash
npm install -g vercel
vercel
```

Siga as instruções no terminal.

## 📝 O que aprendi nesse projeto

### Conceitos de React:

- ✅ Componentes funcionais
- ✅ JSX (JavaScript + HTML)
- ✅ useState (gerenciamento de estado)
- ✅ Eventos (onClick)
- ✅ Renderização condicional
- ✅ Hot reload em desenvolvimento

### Conceitos de TypeScript:

- ✅ Tipagem estática
- ✅ Inferência de tipos
- ✅ Integração com React

### Ferramentas:

- ✅ Vite (build ultrarrápido)
- ✅ Git (controle de versão)
- ✅ GitHub (repositório remoto)
- ✅ GitHub Pages (hospedagem gratuita)
- ✅ npm (gerenciador de pacotes)

### Workflow:

- ✅ Criar projeto do zero
- ✅ Desenvolver localmente
- ✅ Versionar com Git
- ✅ Fazer deploy em produção

## 🔧 Possíveis melhorias futuras

- [ ] Adicionar mais componentes (botão de reset, input de incremento)
- [ ] Implementar React Router (navegação entre páginas)
- [ ] Consumir API externa (fetch de dados)
- [ ] Adicionar testes (Vitest)
- [ ] Implementar CSS modules ou Tailwind
- [ ] Adicionar LocalStorage (persistir contador)
- [ ] Criar formulários com validação
- [ ] Adicionar animações (Framer Motion)

## 📄 Licença

Projeto de estudos. Livre para uso e modificação.

## 👤 Autor

**Guilherme Ribeiro**  
Front-End Developer  

- [LinkedIn](https://linkedin.com/in/SEU-USUARIO)  
- [GitHub](https://github.com/SEU-USUARIO)

---

**Desenvolvido como parte do aprendizado de React + TypeScript + Vite**
