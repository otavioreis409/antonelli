# Antonelli Pilates e Personal — Landing Page

> **Página de captação para Antonelli Pilates e Personal** — Amparo/SP  
> *Lead nº 2 do plano de landing pages — Onda 1 (dias 1–8)*  
> *Baseado no mockup da seção 18.2 do `plano-landing-pages-amparo.md`*  
> *Identidade visual vigente: **turquesa + laranja** (logo oficial do Instagram) — ver `IDENTIDADE.md`*

---

## 📁 Estrutura de Pastas

```
antonelli/
├── index.html          ← Página principal (HTML, 13 seções, JSON-LD LocalBusiness)
├── img/
│   └── logo-instagram.jpg ← Logo oficial (header/footer)
├── css/
│   └── estilo.css      ← Estilos (paleta turquesa/laranja, tokens em :root)
├── js/
│   └── main.js         ← Menu mobile acessível, revelação em rolagem, sombra do header, contadores, capítulo pinado das Modalidades, parallax
├── _dev/               ← NÃO PUBLICAR — ferramentas locais
│   ├── _servidor.js    ← Servidor estático (porta 4599)
│   ├── _shots.js       ← Screenshots por blocos (largura, prefixo, escala)
│   ├── _check.js       ← Auditoria: scroll, alvos, headings, contraste, SEO
│   ├── _medir.js       ← Geometria de elementos-chave
│   ├── _diag.js        ← Diagnóstico de media queries/grid
│   ├── _gerar-og.js    ← Gera og.png a partir de _og.html
│   ├── _og.html        ← Página de capa 1200×630
│   ├── assets/         ← Recortes e versões da logo
│   └── evidencias/     ← Screenshots 390px e 1440px da última verificação
├── og.png              ← Open Graph image 1200×630
├── favicon.svg         ← Ícone da aba (A estilizada, laranja→turquesa)
├── IDENTIDADE.md       ← Fonte da verdade de marca (perfil oficial do Instagram)
├── DESIGN.md           ← Direção visual + checklist mobile §11
├── README.md           ← Este arquivo
└── .vercel/            ← (após deploy) configurações da Vercel
```

---

## ✅ Verificação (última execução — 04/12/2026)

Auditoria `_dev/_check.js` em **360, 390, 430 e 1440px** — resultado: **sem falhas**.

| Checagem | Resultado |
|---|---|
| Scroll horizontal | ✅ zero em todas as larguras |
| Hierarquia de headings | ✅ h1→h2→h3, sem saltos |
| Links internos | ✅ todos resolvem |
| Contraste de texto | ✅ todos os pares ≥ AA (mínimo 5:1; CTA laranja/grafite 5,1:1) |
| Alvos de toque | ✅ ≥44px em header, nav, botões, telefone e rodapé |
| SEO | ✅ título 40 caracteres, meta description 154, `lang="pt-BR"`, JSON-LD |
| Movimento | ✅ `prefers-reduced-motion` respeitado; sem JS tudo visível |

Screenshots de evidência: `_dev/evidencias/shot-mobile-*.png` (390px) e `_dev/evidencias/shot-desktop-*.png` (1440px).
Para rever localmente: `node _dev/_servidor.js` → http://localhost:4599

### Atualização 17/12/2026 — capítulo editorial

- **Implementado:** faixa manifesto (bio oficial), headline em Montserrat 800, grão sutil, contadores animados (nota 5,0 / 6 alunos / 50 min), revelação em cascata dos 3 passos da primeira aula, parallax leve em "O espaço", wordmark gigante no rodapé e **Modalidades com pin + scroll horizontal no desktop** (≥900px, sem `prefers-reduced-motion`).
- **Fallback:** em mobile, sem JS ou com movimento reduzido, as Modalidades continuam em grid vertical; nenhum texto, link, CTA ou dado legal foi removido.
- **Verificado em Chromium (Playwright):** 360×640, 390×844, 820×800 e 1440×900 — zero scroll horizontal, CTA acima da dobra em 360×640 (base em 513px), pin com progresso/contagem corretos, resize 1440→820 limpa o pin e volta ao grid, `prefers-reduced-motion` desativa animações e pin.
- **Lighthouse:** acessibilidade 100, boas práticas 100, SEO 100; sem erros de console.

---

## 🛠 Como Editar

### 1. HTML (`index.html`)
- Alterar conteúdo textual (substituir placeholders por dados reais da Antonelli).
- **NUNCA** remova a estrutura das seções (hero, manifesto, social-proof, about, modalities, first-class, differentials, estrutura, schedules, testimonials, location, faq, cta-final, footer) sem validar com o planner.
- Manter os tokens CSS (`var(--turquesa-deep)`, `var(--laranja)`, etc. — aliases `--petroleo`/`--terracota` seguem funcionando) — não substituir por valores hexadecimais diretos.

### 2. CSS (`css/estilo.css`)
- Todas as cores devem usar os tokens definidos em `:root` no próprio arquivo.
- Para adicionar nova cor: declarar em `:root` e usar a classe/selector adequada.
- **Breakpoints**: mobile-first. Alterações de layout ocorrem em `700px`, `768px`, `900px` e `1024px`.
- **Mobile checklist** (DESIGN.MD §11): sempre testar em 360×640, 390×844 e 430×932.

### 3. JavaScript (`js/main.js`)
- Não modificar a lógica de mobile menu nem o Intersection Observer sem necessidade.
- Novos observadores podem ser adicionados, mas devem respeitar o `rootMargin` e `threshold` padrões.
- Manter `DOMContentLoaded` como ponto de entrada.
- O pin horizontal das Modalidades (`[data-chapters]`) só ativa em `(min-width: 900px)` e sem `prefers-reduced-motion`; resize e mudança de media query recalculam ou desativam. Contadores usam o valor final do HTML como fallback.

### 4. DESIGN.md (`DESIGN.md`)
- Este documento é a "fonte da verdade visual". Qualquer mudança de paleta, tipografia ou layout deve ser documentada aqui.
- O checklist mobile (§11) deve ser **obrigatoriamente** verificado em cada nova versão.

### 5. Assets (og.png, favicon.svg)
- **og.png**: 1200×630px, formato PNG ou SVG. Deve conter o headline da hero ou o selo "5,0 · 74 avaliações".
- **favicon.svg**: vetorial, preferably com o logo "Antonelli" ou as iniciais "AP".

---

## 🚀 Publicação (Deploy)

### Opção A: Vercel (recomendada — grátis, HTTPS automático)

1. **Instalar a CLI** (caso não tenha):
   ```bash
   npm i -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy** (na pasta `antonelli/`):
   ```bash
   vercel --prod
   ```
   - Seguir as instruções na tela (selecionar o framework "Other", confirmar domínios, etc.)

4. **Após o deploy**, a Vercel fornecerá:
   - URL do site (ex: `https://antonelli.vercel.app`)
   - Registros DNS para apontar um domínio `.com.br` (se contratado)

### Opção B: Netlify

1. **Arrastar a pasta** `antonelli/` para a área de drop do Netlify (ou conectar repositório GitHub).
2. O Netlify detectará o `index.html` e publicará automaticamente.

### 3. DNS no Registro.br (caso tenha domínio próprio)

Após o deploy, a Vercel/Netlify fornecerá dois tipos de registros:

- **Tipo A**: apontar para o IP fornecido pelo serviço
- **Tipo CNAME**: `www` → `seu-site.vercel.app` (ou Netlify subdomain)

No Registro.br, em "Gerenciar DNS", adicionar:
- `@` | A | `198.41.212.100` (ou IP da Vercel)
- `www` | CNAME | `seu-site.vercel.app`

### 4. Google Meu Negócio

Após a publicação:

- Adicionar o link do site na ficha do Google Meu Negócio.
- Verificar se o domínio está correto nas "Página inicial".
- Publicar posts iniciais apresentando o novo site aos alunos.

---

## 📋 Checklist de Publicação (pré-deploy)

- [ ] **Dados confirmados** com a Antonelli: modalidades, grade de horários, CREF-SP, planos/valores, fotos do estúdio.
- [ ] **Vetor da logo (SVG/AI)** — para refinar `favicon.svg`/`og.png` (versões atuais já criadas e publicáveis).
- [x] **og.png** gerado (1200×630) com logo oficial + headline + selo 5,0/74.
- [ ] **Depoimentos** inseridos com autorização por escrito (placeholders atuais marcados como amostra de formatação).
- [ ] **FAQ** com respostas confirmadas (não inventar respostas).
- [ ] **Links `wa.me`** testados no celular — mensagem pré-preenchida correta.
- [ ] **Conformidade legal**: sem "fisioterapia", sem "curar", sem "resultado garantido", sem "antes/depois" sensacionalista.
- [ ] **`DESIGN.md`** checklist mobile §11 — todos os itens verificados.
- [ ] **Lighthouse** rodado: performance ≥ 90, accessibility 10/10, best practices 10/10, SEO 100.
- [x] **Sem scroll horizontal** em 360, 390, 430 e 1440px (auditado).
- [x] **Todos os alvos de toque ≥ 44px** (auditado).
- [x] **Contraste WCAG 2.2 AA** em todos os textos (auditado).
- [x] **`_dev/` fora do ar** — a pasta é só local; remova-a (ou ignore) ao publicar.

---

## 📞 Suporte / Próximos Passos

| Tarefa | Responsável | Prazo |
|--------|-------------|-------|
| Confirmar dados operacionais com Antonelli | Otávio / Cliente | Em até 3 dias úteis |
| Substituir placeholders no HTML/CSS | Otávio | Após confirmação dos dados |
| Enviar print da prévia (SOP 18.6) | Otávio | Imediato após pronto |
| Publicar no Vercel/Netlify | Otávio | Após validação do cliente |
| Atualizar planilha de leads (seção 5) | Otávio | Após envio da prévia |
| Primeira revisão de design (agente designer) | Agente designer | Após 1ª versão publicada |

---

> **Nota:** Este README segue o padrão do projeto **Renovari** (seção 20 do plano). Para alterações de design ou estrutura, consultar sempre o `DESIGN.md` e o `plano-landing-pages-amparo.md`. **Cores e marca:** `IDENTIDADE.md` (perfil oficial do Instagram) é a fonte da verdade — o mockup 18.2 prevalece apenas para estrutura de seções.