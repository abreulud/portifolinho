# DESIGN.md · portfólio ~/lud

Direção visual do redesign do abreulud.tech. Este arquivo é a fonte da verdade para implementar o novo visual: cores, tipos, componentes, movimento e as decisões de conteúdo. Cada escolha tem o motivo ao lado (regra R-31 do antislop).

Prévia interativa de referência: o artefato "Prévia ~/lud" (estilo Sálvia, fonte Hanken Grotesk).

---

## Leitura do design

> Portfólio pessoal de cibersegurança e back-end, para recrutadores e times técnicos do Brasil e de fora, em linguagem calma de documentação técnica com um toque de terminal.
> **Dial: ENERGY 2 / RHYTHM 2 / MOTION 2**

- **ENERGY 2:** o conteúdo (pesquisa na QuIIN, projetos, write-up) é o que vende; o visual não pode competir com ele.
- **RHYTHM 2:** as seções seguem uma grade consistente, com quebras de composição (hero com foto, cards com capa lateral, lista de write-ups, acordeão).
- **MOTION 2:** revelação ao rolar e transições respondendo a ações. Nada em loop infinito.

**Motivo de identidade:** o prompt `~/lud` no logo e o que é "digitado" (nome e títulos de página) em fonte mono. O resto é texto corrido.

---

## Cores · Sálvia

Vem da paleta do VetConnect (projeto de design da Ludmilla), que liga o portfólio ao próprio trabalho dela. No escuro, o fundo é grafite quente e neutro, e o verde fica só nos destaques, para não virar uma tela toda verde.

Os nomes seguem os tokens que já existem em `src/assets/main.css`.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--canvas` | `#EEEFEB` | `#1B1C1A` | fundo da página |
| `--surface` | `#F8F8F5` | `#232421` | cards, caixas, blocos de código |
| `--ink` | `#1E2620` | `#EAE9E4` | texto principal, botão principal |
| `--text-secondary` | `#3B433D` | `#C2C1BA` | parágrafos |
| `--text-muted` | `#646B62` | `#91908A` | datas, rótulos, links do menu |
| `--signal` | `#50735A` | `#A8B97C` | destaque (ver regra abaixo) |
| `--signal-text` | `#3F5E48` | `#B9C98F` | links e texto em destaque |
| `--signal-soft` | `#DDE5D3` | `#2C2F27` | fundo das capas sem imagem, idioma ativo |
| `--on-signal` | `#FFFFFF` | `#1B1C1A` | texto sobre `--signal` |
| `--border` | `#DCDDD5` | `#30312D` | divisórias e bordas de card |
| `--border-strong` | `#C9C6B3` | `#41423D` | hover de card, linha do ano |
| `--warn` | `#A97F2E` | `#D8B26A` | status "em andamento" |

**Destaque só nos momentos-chave** (antislop: um destaque deliberado). `--signal` aparece em: `~/` do logo, cursor, sublinhado do item atual do menu, links, marcador e progresso do índice de seções, ponto de disponibilidade. Categorias, tags de stack e código inline usam cores neutras.

**Contraste:** todos os pares de texto passam 4.5:1 nos dois temas (verificado).

**Tema:** abre no claro e a pessoa troca pelo botão. O `useTheme` atual continua igual.

---

## Tipografia

| Papel | Fonte | Tamanho | Motivo |
|---|---|---|---|
| Nome na home | JetBrains Mono 400 | `clamp(34px, 5vw, 50px)` | fonte original do site, escolha da Ludmilla; mono deixa o embaralhar estável |
| Título de página | JetBrains Mono 400 | `clamp(30px, 4.2vw, 42px)` | é o que "digita", mantém o motivo de terminal |
| Título de seção | Hanken Grotesk 600 | 22px | |
| Título de card | Hanken Grotesk 600 | 19px (destaque 24px) | |
| Texto | Hanken Grotesk 400 | 16.5px / 1.65 | grotesca quente, legível em texto longo, combina com a mono |
| Texto de artigo | Hanken Grotesk 400 | 17px / 1.75, máx. 68ch | leitura longa dos write-ups |
| Rótulos e datas | JetBrains Mono 500 | 12.5px | datas e metadados |

- Trocar `--font-sans` de Inter para `'Hanken Grotesk'` e o `@import` do Google Fonts.
- Títulos: `letter-spacing: -0.015em` (sans) e `-0.03em` (mono).
- Nada abaixo de 12px.

---

## Forma e espaço

- **Raios:** cards `18px`, botões `10px`, chips e pills `8px`, tags `6px`. Só o botão principal ("Baixar currículo") é pílula (`999px`). Motivo: o antislop marca pílula em tudo como padrão de IA; uma pílula só marca a ação principal.
- **Bordas:** 1px `--border`. Sem sombras nos cards.
- **Espaçamento:** escala 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64. Seções da home separadas por `clamp(56px, 8vw, 88px)`.
- **Largura:** conteúdo em até 1040px, gutter lateral `max(5vw, 16px)`.

---

## Componentes

### Header
- `~/lud` à esquerda (mono 700, 18px, `~/` em `--signal-text`, cursor `_` parado), links à direita, depois PT/EN e o botão de tema. **Sem espanhol.**
- **Sem linha embaixo do header.**
- Item atual: texto `--ink` + sublinhado de 2px em `--signal`.
- Celular (≤640px): logo e controles em cima, links numa segunda linha que rola de lado.

### Home
1. **Hero:** nome (embaralha ao carregar e no hover, **sem cursor**), frase "Estudante de Ciência da Computação, focada em cibersegurança e desenvolvimento back-end." (mantida como está), linha de disponibilidade com ponto (sem brilho em volta), botão "Baixar currículo" seguido de **LinkedIn e GitHub como ícones** (não botões com texto): círculo de 44px, borda `--border-strong`, ícone 20px em `--ink`, `aria-label` e `title` com o nome da rede. Usar `PhLinkedinLogo` e `PhGithubLogo` do `@phosphor-icons/vue`, que já está instalado (a prévia usa ícones genéricos só para mostrar o formato). Foto **redonda** à direita (240px; no celular 112px acima do nome), recortada no rosto.
2. **Meus projetos** `[3]`: card destaque (capa à esquerda, 200px) + 2 cards compactos (capa 96px). O número no título de seção é uma pill pequena com a contagem (substitui o ✳).
3. **Write-ups e notas** `[1]`: lista com título e `jul 2026 · writeup · 20 min de leitura`. "Próxima publicação" aparece apagada, com "em breve".

### Cards de projeto
- Capa sempre na lateral (no celular, em cima).
- **Sem a categoria** ("machine learning", "experiência web"). Meta mostra só a data de publicação (`17 jun 2026`).
- O card inteiro é o link para a página do projeto. Sem links "código-fonte"/"ver demo" dentro do card (ficam na página de detalhe).
- TCC travado: cadeado + "em andamento", sem link, e balança ao clicar (mantém o efeito atual).
- **Ordem:** pelo campo `index` em `messages.ts`. O primeiro vira o destaque. Hoje: Modelagem 01, Guitar Desktop 02, TCC 03.

### Página Projetos ("Minhas construções")
- Título digitado, frase "Projetos da faculdade e pessoais, cada um com o problema que resolve."
- Primeiro projeto em card grande (capa 44%), os outros em linhas (capa 280px).

### Página de detalhe (projeto e write-up)
- "← voltar", meta (data · tempo de leitura), título, resumo, botões Código-fonte ↗ / Ver demo ↗ com as URLs reais, imagem.
- **Índice de seções (substitui o `PreviewRail`):**
  - ≥1100px: coluna fixa à esquerda (196px) com título "Nesta página", nomes das seções H2 sempre visíveis, H3 abrem sob a seção ativa, barra de 2px em `--signal` desliza até a seção atual, progresso no fim ("35% · 13 min restantes"). Distância do texto: `clamp(64px, 8vw, 112px)`.
  - <1100px: barra fixa no topo com o nome da seção atual, % e linha de progresso; toque abre a lista. Além disso, um bloco "Nesta página" no início do artigo com as seções H2 (a NN/g mostra que índice recolhido no celular passa despercebido).
  - Seção ativa: último título que passou de 30% da altura da tela. Clique rola suave (ou direto com movimento reduzido).

### Experiência
- Acordeão: período + duração (mono), cargo, empresa, seta. Aberto: descrição e stack (tags neutras).
- **Conquistas:** ficam no código, mas escondidas do público até a Ludmilla escrever os textos (ex.: campo `achievements` opcional e só renderiza se tiver conteúdo).
- **Tecnologias e ferramentas:** uma linha por área (nome à esquerda, pills à direita): Desenvolvimento, Redes e Segurança, Sistemas e Suporte.

### Write-ups ("Write-ups e notas")
- Frase "Relatórios das atividades de segurança que faço, com o passo a passo de cada investigação."
- Filtros: todos / writeup / learning. Agrupado por ano.
- **OceanSec publicado** (`locked: false`). A Ludmilla revisa o texto depois.

### Rodapé
- "Contato" + "Para conversar sobre um projeto ou pesquisa, me chame no LinkedIn." e uma lista: LinkedIn, GitHub, Currículo (PDF ↓). **Sem e-mail e sem tipo de vaga.**
- Linha final: "Ludmilla Abreu · Salvador, BR" e "© 2026".

---

## Movimento

| Efeito | Comportamento | Motivo |
|---|---|---|
| Nome | embaralha ao carregar (150ms) e no hover, como o `useTextScramble` atual | assinatura do site |
| Títulos de página | digitam uma vez (65ms por letra), cursor pisca 4 vezes e para | pedido da Ludmilla; sem loop infinito |
| Rastro de bits | 0 e 1 saem do cursor conforme a velocidade do mouse, caem devagar, trocam de valor uma vez e somem; clique solta 12 bits; ~18% na cor `--signal` | interatividade do site original |
| Revelação ao rolar | card sobe 28px e aparece; capa abre como cortina da esquerda para a direita; atraso de 90ms entre cards | substitui o `RevealOnScroll` com blur |
| TCC travado | balança ao clicar | já existia |

- **Rastro de bits sem biblioteca:** reescrever `BinaryCursorTrail.vue` em canvas puro (≈30 linhas) e remover `@tsparticles/engine`, `@tsparticles/basic`, `@tsparticles/shape-text` e `utils/particlesEngine.ts`. Só com `(hover: hover) and (pointer: fine)`, máx. 140 bits, para quando a aba fica oculta.
- **Sem blur animado** (trava em celular).
- Tudo desliga com `prefers-reduced-motion: reduce`.

---

## Idioma, SEO e compartilhamento

- **Idiomas: só português e inglês.** Remover o `es` de `messages.ts`, do `Locale` e do seletor.
- **Idioma inicial:** o `useLocale.ts` já lê o `navigator.language`, mas quando o navegador não é `pt` nem `en` ele cai em `pt`. Trocar o padrão para `en`, para quem é de fora: navegador `pt` → PT, qualquer outro → EN.
- **Prévia de link (Open Graph/Twitter):** `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `twitter:card=summary_large_image`, por idioma quando possível.
- **Currículo:** a Ludmilla vai atualizar o PDF em português e inglês; cada idioma aponta para o seu arquivo.

---

## Conteúdo removido ou adiado

- Estatística de CTFs (e a linha de stats inteira) removida.
- Amado e VetConnect não entram por enquanto (não estão no código atual).
- Conquistas escondidas até ter texto.

---

## Acessibilidade e performance (verificado na prévia)

- Alvos de toque ≥44px no celular (menu, idiomas, tema, setas do acordeão, filtros, botões, índice).
- Sem rolagem lateral em 390px. Hover só em `@media (hover: hover)`.
- Foto do hero com `width`/`height` e `fetchpriority="high"`; capas com `loading="lazy"`.
- Foco visível (`outline: 2px solid var(--signal)`).

---

## Exceções antislop aceitas pela dona

O antislop marca estes padrões; a Ludmilla escolheu mantê-los:

- **JetBrains Mono no nome e nos títulos** (R-06, tipografia mono): é a fonte original do site e o motivo de terminal.
- **Títulos digitados com cursor** (R-19): o cursor para depois de 4 piscadas.
- **Metadados com ponto do meio** (`jul 2026 · writeup · 20 min`): veio da referência visual dela.

---

## Para implementar no VS Code

1. Instalar o antislop no chat do Claude no VS Code:
   ```
   /plugin marketplace add https://github.com/miqdadbadjuber/anti-slop
   /plugin install antislop@anti-slop
   ```
2. Pedir: "Implemente o DESIGN.md neste projeto, mantendo o i18n (pt/en) e o que eu já fiz."
3. Ordem sugerida: tokens e fontes (`main.css`) → header → home → cards de projeto → página de detalhe e índice → experiência → write-ups → rodapé → movimento → idioma e Open Graph.
4. Rodar `npm run build` e conferir em 390px, 768px e 1280px, nos dois temas.
