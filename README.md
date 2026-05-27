# Ariaaster Companion App 🩸⚔️

Este é o aplicativo companion oficial para o RPG **Ariaaster**. Ele foi desenvolvido com o objetivo de simplificar e automatizar toda a densidade matemática e mecânica das regras da mesa, fornecendo aos jogadores e mestres um assistente digital fluido, reativo e visualmente imersivo com uma estética medieval e gótica (tons de Crimson & Black).

---

## 🚀 Funcionalidades Principais

1. **Criação de Personagem Guiada (Wizard):**
   - **Passo 1 (Conceito):** Inserção de dados básicos e alinhamento do personagem.
   - **Passo 2 (Raça & Espécie):** Escolha hierárquica entre 16 macro-raças e 32 espécies oficiais, com preenchimento biográfico automático (idade, reino, peculiaridades).
   - **Passo 3 (Classe & Estirpe):** Seleção de 23 classes, estirpes dinâmicas, 9 subclasses e 8 guilda com injeção automática de equipamentos iniciais.
   - **Passo 4 (Atributos):** Distribuição de pontos capados em 30, rolagens no formato oficial `1D20 + 1` ou distribuição livre, e bônus de subclasse combatente (`1D20`).
   - **Passo 5 (Customização):** Seleção de perícias e verificação inteligente de pré-requisitos para 9 Talentos e 24 Defeitos.

2. **Ficha Ativa Inteligente e Automatizada:**
   - **Rankings por Nível:** Os Ranks de Combate, Ameaça, Guilda e Magia (incluindo o nível máximo de conjuração ✦) são calculados reativamente com base no Nível atual do personagem.
   - **Cálculo de Status Automático:** O HP/RP, MP/EP, ATK e DEF totais calculam-se dinamicamente somando o valor base rolado na criação, bônus de espécie, guilda, subclasse, rank e qualquer valor extra adicionado temporariamente.
   - **Regras Orgânicas Especiais:** 
     - Espécies tecnológicas (Robô, Cyborg), mineradoras (Golem, Agluty) e espectrais/morto-vivos têm as barras de sobrevivência desativadas e os poços renomeados para PR (Pontos de Resistência) e EP (Energia).
     - Espécies vegetais (Flora e Fungy) são marcadas como Imunes à degradação por fome.
   - **Limites de Inventário (Carga):** O número de slots de inventário ativos é restrito a `Math.floor(FOR / 2)` (com bônus de `+5` slots para Ciclopes).

---

## 🛠️ Tecnologias Utilizadas

- **Core:** [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Lógica e Estado:** React Context API para gerenciamento de estado global e reatividade.
- **Estilização:** Vanilla CSS customizado com Glassmorphism, bordas escarlates pulsantes, e tipografias do Google Fonts (*Cinzel* para títulos e *Outfit* para corpo do texto).

---

## 📦 Como Instalar e Rodar o Projeto

### Pré-requisitos
Certifique-se de possuir o **Node.js** (versão 18 ou superior) instalado em sua máquina.

### 1. Clonar e Acessar o Diretório
```bash
cd "c:\Users\Aranha\Downloads\Projetos\Aria Aster"
```

### 2. Instalar as Dependências
```bash
npm install
```

### 3. Executar o Servidor de Desenvolvimento
```bash
npm run dev
```
O Vite iniciará o servidor local. Basta abrir o seguinte endereço no seu navegador:
👉 **[http://localhost:5173/](http://localhost:5173/)**

### 4. Compilar para Produção (Build)
Para gerar uma build otimizada e testar a integridade do código para distribuição:
```bash
npm run build
```
Os arquivos prontos serão gerados na pasta `/dist`.

---

## 📂 Estrutura do Projeto

- `src/utils/rules.js` — Base de dados completa com as 16 raças, 32 espécies, 23 classes, estirpes, subclasses, talentos, defeitos e funções utilitárias matemáticas (ranks de nível, modificadores oficiais, slots de carga).
- `src/context/CharacterContext.jsx` — Gerenciamento do estado global do personagem (atributos, status ativos, inventário).
- `src/components/Wizard/` — Telas de criação passo a passo do personagem.
- `src/components/Painel/` — Painéis da ficha ativa do personagem:
  - `LeftColumn.jsx` — Atributos base, perícias dinâmicas e barras de sobrevivência.
  - `RightColumn.jsx` — Biografia, Rankings, Status de combate reativos, equipamentos, moedas e talentos.
  - `LayoutPainel.jsx` — Estrutura de grid e controle de visualização geral.
- `src/index.css` — Sistema de design Crimson/Black RPG gótico.
