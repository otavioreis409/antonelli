# DESIGN.md — Antonelli Pilates e Personal

**Documento-base de direção visual.** Sempre consulte este arquivo antes de editar qualquer arquivo de design do projeto.  
*Última atualização: 04/12/2026*  
*Dono: Otávio · Cidade: Amparo/SP · Modelo: presença digital local para profissionais autônomos*

> **⚠️ Atualização de 04/12/2026 — identidade real do cliente:** a paleta e o logotipo mudaram do mockup 18.2 (petróleo/areia/terracota) para a **identidade oficial do Instagram** (@antonellistudio_): **turquesa + laranja**, com o logo em `img/logo-instagram.jpg`. A fonte da verdade visual passou a ser **`IDENTIDADE.md`**. Este `DESIGN.md` segue válido para as regras transversais (mobile §11, acessibilidade, conformidade legal §5) e como histórico de decisões; em caso de conflito de cores/marca, **IDENTIDADE.md prevalece**.
*Identidade: ver também `IDENTIDADE.md` (briefing do Instagram oficial)*

---

## 1. Paleta de Cores (Tokens CSS)

Todos os componentes devem usar os tokens definidos em `css/estilo.css` via `:root`. Não usar valores hexadecimais diretamente no HTML/JS.

**Identidade oficial:** TURQUESA (azul) + LARANJA — extraída da logotipo do cliente (`img/logo-instagram.jpg`, perfil @antonellistudio_). Substitui a paleta do mockup 18.2 do plano (petróleo/areia/terracota).

| Token | Valor | Uso |
|-------|-------|-----|
| `--turquesa` | `#16A9BE` | ciano da logo — destaques, strokes decorativos |
| `--turquesa-claro` | `#BFE3EA` | fundos de ícones, textos claros sobre escuro |
| `--turquesa-escuro` | `#0E6B7C` | header (alt), títulos, texto de link |
| `--turquesa-deep` | `#0A5563` | header, footer, CTA final, base do hero |
| `--turquesa-fundo` | `#E8F6F8` | fundos de seção alternada, chips |
| `--turquesa-fundo-alt` | `#F2FAFC` | fundo de cards claros |
| `--laranja` | `#F47421` | CTA sólido, badge, step-num, mapa |
| `--laranja-hover` | `#F68B3C` | hover do CTA |
| `--laranja-texto` | `#B4540B` | eyebrows, links, texto laranja (AA) |
| `--branco` | `#FFFFFF` | texto do símbolo, fundos |
| `--grafite` | `#232A2E` | texto corrido, texto sobre laranja |
| `--grafite-suave` | `#4E585D` | textos secundários |

### Contraste (WCAG 2.2 AA)

- Texto do CTA: `#232A2E` sobre `#F47421` → **5,5:1** ✓
- Texto sobre header/footer/hero: `#FFFFFF` sobre `#0A5563`/`#0E6B7C` → **6,2:1+** ✓
- Eyebrows e links: `#B4540B` sobre branco → **5:1** ✓
- Estrelas: `#B45309` sobre branco → **5:1** ✓
- **Regra:** nunca texto branco sobre laranja puro (falha AA). Botões laranja sempre levam texto grafite.

### Aliases semânticos (compatibilidade)

O CSS mantém aliases (`--petroleo`, `--areia`, `--terracota*`) apontando para os tokens acima, para não quebrar classes existentes. Novos componentes devem usar os nomes novos.

---

## 2. Tipografia

| Uso | Fonte | Peso | Observação |
|-----|-------|------|------------|
| Títulos (h1/h2/h3, botões, números) | `Montserrat` | 600/700/800 | sans geométrica — direção do mockup 18.2; 800 no display (headline, manifesto, contadores, wordmark) |
| Corpo | `Inter` | 400/500 | leitura fluida |
| Eyebrow | `Montserrat` | 600, .75rem, tracking .16em, maiúsculas | cor `--laranja-texto` |

### Regras transversais (DESIGN.MD §11 / plano)

- **Base:** `1rem` no body, line-height `1.6`.
- **Alvos ≥ 44px** em todo elemento clicável (botões, links de menu, FAQ).
- **`text-wrap: balance`** em títulos; **`pretty`** em parágrafos longos.
- **`100dvh`** no hero (não `100vh`).
- **Safe-area:** botão WhatsApp com `env(safe-area-inset-bottom)`.
- **`:active`** em `@media (hover: none)`.
- **Sem scroll horizontal** em 360/390/430px.
- **CTA acima da dobra** em 360×640.

---

## 3. Direção Visual

### 3.1 Hero

- **Background:** gradiente `150deg` de `--turquesa-deep` → `--turquesa-escuro` → `#12909f`.
- **Glow decorativo:** radial `--laranja` a 30% (canto superior direito) — cria o diálogo azul+laranja da logo.
- **Ondas SVG** na base: `--turquesa-claro` (.10) + `--laranja` (.12).
- **Headline (fixa, do mockup):** "Pilates e personal em Amparo, com acompanhamento de perto."
- **Subhead (fixa, do mockup):** "Turmas pequenas, horários flexíveis e aula experimental para você conhecer o método antes de decidir. Nota 5,0 em 74 avaliações no Google."
- **CTA:** laranja sólido, texto grafite; secundário ghost (transparente com borda branca).
- **Trust list:** nota Google · turmas de até 6 · aulas de 50 min.
- **Visual:** ilustração SVG do reformer (stroke turquesa, detalhes laranja) em card claro + badge de nota 5,0.

### 3.2 Logotipo

- **Arquivo oficial:** `img/logo-instagram.jpg` (1080×1080, foto de perfil do Instagram).
- **Header/footer:** versão de 38×38 com `border-radius: 10px` e sombra discreta (formato "app icon"), ao lado do nome.
- **Descrição:** "A" branco estilizado com silhueta de aluna em movimento e pontos de coluna, sobre fundo dividido na diagonal laranja/ciano.
- **Favicon:** `favicon.svg` com A estilizada sobre gradiente laranja→turquesa (recriado, não é a foto).
- **Pendente:** versão vetorial (SVG/AI) e `og.png` 1200×630 — usar a logo + headline quando o cliente enviar.

### 3.3 Seções (esqueleto 18.4 do plano)

| # | Seção | Fundo | Destaque |
|---|-------|-------|----------|
| 1 | Hero | gradiente turquesa-deep | CTA laranja; grão sutil e entrada em cascata |
| 1b | Manifesto | `--turquesa-deep` | bio oficial do Instagram em display 800 |
| 2 | Prova social | `--turquesa-fundo` | chip 5,0 + ✓ laranja |
| 3 | Sobre | branco | fact-list com borda laranja; contadores animados |
| 4 | Modalidades | `--turquesa-fundo` | cards com top border laranja; capítulo pinado com scroll horizontal no desktop |
| 5 | Primeira aula | branco | steps com numeração laranja |
| 6 | Diferenciais | `--turquesa-fundo` | check turquesa |
| 7 | Horários | branco | chips turquesa |
| 8 | Depoimentos | `--turquesa-fundo` | estrelas douradas |
| 9 | Localização | branco | pin laranja |
| 10 | FAQ | `--turquesa-fundo` | acordeão com +/− laranja |
| 11 | CTA final | `--turquesa-deep` | CTA laranja |
| — | Footer | `--turquesa-deep` | logo, links Instagram/Linktree |

### 3.4 Direção visual detalhada

- **Ritmo:** seções alternam branco / `--turquesa-fundo`, criando ondas suaves sem serrar.
- **Capítulo editorial (17/12/2026):** inspirado no scrollytelling do site do Ousmane Dembélé (só conceitos, sem assets nem dependências). No desktop (≥900px, sem `prefers-reduced-motion`) as Modalidades fixam a seção e deslizam os 3 cards na horizontal com numeral 01–03, barra de progresso e contagem; abaixo de 900px, sem JS ou com movimento reduzido, continua o grid vertical. O pin é vanilla JS com `position: sticky` (sem Lenis/GSAP) e não sequestra o scroll.
- **Microinterações:** grão de filme sutil (`.grain`, SVG inline) em hero/manifesto/CTA/rodapé; contadores numéricos com valor final já no HTML; revelação em cascata dos 3 passos; parallax leve (±36px) na foto de "O espaço"; wordmark "ANTONELLI" gigante em contorno no rodapé. Tudo neutralizado por `prefers-reduced-motion` e invisível sem JS.
- **Bordas e sombras** em tons derivados do turquesa-deep (`rgba(10,85,99,...)`), nunca cinza puro.
- **Ícones SVG inline** (sem bibliotecas), `currentColor` nos botões.
- **Hover:** clareamento do laranja (`--laranja-hover`) — nunca escurecer (manter contraste do texto grafite).
- **Foco visível:** outline `--laranja-texto`.
- **Seleção de texto:** fundo laranja, texto grafite.

---

## 4. Checklist Mobile (DESIGN.MD §11)

| # | Item | Status |
|---|------|--------|
| 1 | Base 1rem / line-height 1.6 | ✅ `css/estilo.css` |
| 2 | Alvos ≥ 44px (botões, menu, FAQ, links) | ✅ |
| 3 | Safe-area no WhatsApp fixo | ✅ `env(safe-area-inset-bottom)` |
| 4 | CTA acima da dobra em 360×640 | ✅ hero padding-top 3rem |
| 5 | `100dvh` no hero | ✅ |
| 6 | `text-wrap: balance/pretty` | ✅ |
| 7 | `:active` em `@media (hover: none)` | ✅ |
| 8 | Sem scroll horizontal em 360/390/430 | ✅ (validar pós-deploy) |
| 9 | `scroll-margin-top` para header sticky | ✅ |
| 10 | `prefers-reduced-motion` | ✅ |

---

## 5. Conformidade Legal (Pilates/Personal)

- **NÃO usar:** "fisioterapia", "reabilitação", "cura/tratamento de lesões", "resultado garantido", "perda de peso garantida", "antes/depois" sensacionalista.
- **Sempre:** mencionar "Instrutores com formação em CREF-SP" (dado a confirmar — placeholder aceito).
- **Depoimentos:** exemplos atuais são fictícios (marcados no HTML); substituir por avaliações reais autorizadas.
- **Fotos do estúdio:** pendentes; usar ilustração SVG/placeholders até receber com autorização.
- **Prova social:** 5,0/74 Google (número real do snapshot) + "Perfil verificado no Instagram" (não publicar nº de seguidores — varia).

---

## 6. Assets — status

| Asset | Status |
|-------|--------|
| `img/logo-instagram.jpg` | ✅ Baixada do perfil (usada no header/footer) |
| `favicon.svg` | ✅ Criado (A estilizada, gradiente laranja→turquesa) |
| `og.png` (1200×630) | ✅ Criado — logo oficial + headline + selo 5,0/74 (identidade turquesa/laranja) |
| `img/estudio.jpg` | ✅ Foto do Google Maps — **principal** (salão de pilates: reformers, cadillac). Usada no hero |
| `img/estudio-personal.jpg` | ✅ Foto do Google Maps — **secundária** (área de personal). Usada na faixa "O espaço" |
| Fotos com alunos | ⏳ Pendente — depende de autorização (LGPD) |
| Vetor da logo (SVG/AI) | ⏳ Pendente — solicitar ao cliente |
| Horários/CREF/planos | ⏳ Pendente — confirmar com cliente |

---

## 7. Decisões Tomadas

| Data | Decisão | Justificativa |
|------|---------|---------------|
| 04/12 | Paleta do mockup (petróleo/areia/terracota) **substituída** por turquesa + laranja | Identidade real do cliente (logo + bio 💙🧡) prevalece |
| 04/12 | CTA laranja com **texto grafite** (não branco) | Contraste AA 5,5:1; branco sobre laranja falha |
| 04/12 | Hover do CTA **clareia** o laranja | Escurecer quebraria o contraste do texto |
| 04/12 | Logo do Instagram usada no header/footer (38px, raio 10px) | Cliente já tem marca consolidada; foto de perfil é a logo |
| 04/12 | "Perfil verificado no Instagram" na prova social | Conta verificada; sem publicar nº de seguidores (varia) |
| 04/12 | Instagram + Linktree no rodapé | Canais oficiais (@antonellistudio_, linktr.ee/antonellistudio_) |
| 04/12 | `theme-color` = `#0A5563` | Alinha a barra do browser ao header |
| 04/12 | CSS reescrito para cobrir 100% do HTML (header, hero-grid, cards, steps, FAQ, CTA final, rodapé, WhatsApp) | O CSS antigo estilizava só o esqueleto e deixava dezenas de classes sem estilo |
| 04/12 | Base de fonte elevada de `.82rem` (≈13px) para `1rem` (16px) | Piso de leitura confortável; o valor antigo contradizia a intenção de ~17px registrada no checklist |
| 04/12 | Foco visível `:focus-visible` global + `prefers-reduced-motion` + revelação só com JS ativo | WCAG 2.2 AA; sem JS o conteúdo fica 100% visível |
| 04/12 | Alvos de toque ≥44px em header/nav/botões/telefone/rodapé | Regra interna (WCAG 2.2 AA mínimo é 24px) |
| 04/12 | JSON-LD `LocalBusiness` (endereço, telefone, área, aggregateRating 5,0/74) | Dados estruturados para busca local; `og:url` com domínio placeholder até definir |
| 04/12 | Nota visível em Depoimentos ("amostra de formatação") + legenda da ilustração do hero | Placeholders honestos até receber avaliações/fotos autorizadas |
| 04/12 | Grid de modalidades corrigido (`.modalities-grid` também na regra `≥700px`) | Renomeação da classe tinha quebrado o layout de 3 colunas no desktop |
| 04/12 | Verificação: auditoria `_dev/_check.js` em 360/390/430/1440 → sem falhas | Scroll horizontal zero, hierarquia de headings sem saltos, links OK, contraste AA, alvos ≥44px, SEO e JSON-LD presentes |
| 17/12/2026 | Capítulo editorial nas Modalidades (pin + scroll horizontal no desktop) + manifesto, grão, contadores, reveals em cascata, parallax e wordmark no rodapé | Referência de scrollytelling adaptada à conversão local; zero dependências novas, só tokens atuais; fallback vertical em mobile, sem JS e com movimento reduzido |
| 17/12/2026 | CTA, copy, links `wa.me`, JSON-LD, dados legais e fontes existentes preservados | Conversão e SEO não podem regredir; Montserrat 800 já foi incorporado ao Google Fonts |
| 17/12/2026 | Verificação em Chromium (Playwright): 360×640, 390×844, 820×800, 1440×900 + `prefers-reduced-motion` | Zero scroll horizontal, CTA acima da dobra em 360×640 (base 513px), pin com progresso/contagem corretos, resize 1440→820 desativa pin e limpa estilos; Lighthouse 100 em acessibilidade, boas práticas e SEO, sem erros de console |
| 17/12/2026 | Corrigida regra `@media (min-width: 700px)` do grid de modalidades para `.modalities-grid` | O seletor estava como `.modalidades-grid` e não aplicava as 3 colunas fora do pin |

---

## 8. Próximos Passos

1. Confirmar dados operacionais com a Antonelli (modalidades, grade, CREF-SP, planos/valores)
2. Substituir depoimentos fictícios por avaliações reais autorizadas
3. Receber vetor da logo + fotos do estúdio (`og.png` e `favicon.svg` já criados — refazer se o vetor chegar)
4. Enviar print do hero (SOP 18.6 do plano) e registrar na planilha de leads
5. Publicar (Vercel/Netlify) após validação; revisão de design pós-publicação (prints em `_dev/evidencias/`)