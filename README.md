# Federal Associados — Planos Premium de Internet e Telefonia

Site profissional e luxuoso para Federal Associados, com design premium cinematográfico (Luxury Noir Cinematic) e responsividade total para mobile, tablet e desktop.

## 🎯 Visão Geral

Site de apresentação e cadastro de planos exclusivos de internet e telefonia para associados da Federal. Integra modal de cadastro com iframe externo e botão flutuante de WhatsApp para contato direto.

**Design Philosophy:** Cinematographic Noir — fundo preto profundo com detalhes dourados, tipografia Paytone One, e imagem de águia épica segurando chip.

## 🏗️ Estrutura do Projeto

```
federal-associados-luxury/
├── client/
│   ├── public/
│   │   ├── favicon.ico
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx              # Navegação principal com modal
│   │   │   ├── HeroSection.tsx         # Hero responsiva com águia
│   │   │   ├── BenefitsSection.tsx     # Benefícios premium
│   │   │   ├── HowItWorksSection.tsx   # Como funciona (4 steps)
│   │   │   ├── PlansSection.tsx        # Planos com tabs (Vivo/TIM/Claro)
│   │   │   ├── TestimonialsSection.tsx # Depoimentos reais
│   │   │   ├── FAQSection.tsx          # FAQ com accordion
│   │   │   ├── CTASection.tsx          # Call-to-action final
│   │   │   ├── Footer.tsx              # Footer com links
│   │   │   ├── WhatsAppButton.tsx      # Botão flutuante WhatsApp
│   │   │   ├── CadastroModal.tsx       # Modal de cadastro com iframe
│   │   │   └── ErrorBoundary.tsx       # Error handling
│   │   ├── pages/
│   │   │   ├── Home.tsx                # Página principal
│   │   │   └── NotFound.tsx            # 404
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx        # Contexto de tema
│   │   ├── hooks/
│   │   │   └── useScrollReveal.ts      # Hook para animações
│   │   ├── lib/
│   │   │   └── utils.ts                # Utilitários
│   │   ├── App.tsx                     # Roteamento principal
│   │   ├── main.tsx                    # Entrada React
│   │   └── index.css                   # Estilos globais + media queries
│   └── index.html                      # Template HTML
├── server/
│   └── index.ts                        # Servidor Express (compatibilidade)
├── shared/
│   └── const.ts                        # Constantes compartilhadas
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

## 🎨 Design System

### Paleta de Cores (Luxury Noir Cinematic)
- **Background:** `oklch(0.085 0.005 60)` — Preto profundo
- **Foreground:** `oklch(0.94 0.015 75)` — Creme claro
- **Gold:** `oklch(0.72 0.12 75)` — Dourado quente
- **Gold Light:** `oklch(0.82 0.10 78)` — Dourado claro
- **Card:** `oklch(0.11 0.005 60)` — Preto com elevação

### Tipografia
- **Display:** Paytone One (headlines, títulos)
- **Serif Display:** Cormorant Garamond (estatísticas, números)
- **Labels:** Cinzel (labels, badges)
- **Body:** Lato (descrições, corpo de texto)

### Componentes
- **Buttons:** `btn-gold`, `btn-outline-gold` com hover effects
- **Cards:** `luxury-card` com efeitos de elevação
- **Sections:** Padding responsivo com `clamp()`
- **Animations:** Fade-in, slide-up com transições suaves

## 📱 Responsividade

### Breakpoints
- **Mobile:** < 640px
- **Tablet:** 640px - 1023px
- **Desktop:** 1024px - 1279px
- **Large Desktop:** 1280px - 1535px
- **Extra Large:** ≥ 1536px

### Media Queries Implementadas
- ✅ Tamanhos de fonte fluidos com `clamp()`
- ✅ Padding responsivo para diferentes telas
- ✅ Layout flexbox adaptativo
- ✅ Otimização para landscape mode
- ✅ Suporte a reduced motion
- ✅ Otimização para high DPI displays

### Hero Section
- Imagem de águia com `background-size: contain`
- Texto centralizado abaixo da imagem (sem sobreposição)
- Responsivo em mobile (50vh) até desktop (600px)
- Sem overflow ou cortes

## 🔧 Tecnologias

- **React 19** — UI framework
- **TypeScript** — Type safety
- **Tailwind CSS 4** — Utility-first styling
- **shadcn/ui** — Componentes premium
- **Wouter** — Client-side routing
- **Framer Motion** — Animações
- **Vite** — Build tool
- **Express** — Server (compatibilidade)

## 🚀 Instalação e Desenvolvimento

### Pré-requisitos
- Node.js 18+
- pnpm (recomendado) ou npm

### Setup
```bash
# Clonar repositório
git clone https://github.com/seu-usuario/federal-associados-luxury.git
cd federal-associados-luxury

# Instalar dependências
pnpm install

# Iniciar dev server
pnpm dev

# Build para produção
pnpm build

# Preview da build
pnpm preview
```

### Dev Server
- URL Local: `http://localhost:3000`
- URL Network: `http://169.254.0.21:3000`
- Hot Module Replacement (HMR) ativado

## 📋 Funcionalidades

### ✅ Implementadas
- [x] Hero section com imagem responsiva
- [x] Navegação com modal de cadastro
- [x] Seção de benefícios (6 items)
- [x] Como funciona (4 steps)
- [x] Planos com tabs (Vivo/TIM/Claro)
- [x] Depoimentos reais (3 testimonials)
- [x] FAQ com accordion (7 perguntas)
- [x] CTA final com fundo cinematográfico
- [x] Footer com links
- [x] Botão flutuante WhatsApp
- [x] Modal de cadastro com iframe
- [x] Responsividade total (mobile/tablet/desktop)
- [x] Animações suaves (fade-in, slide-up)
- [x] Design premium Luxury Noir

### 🔌 Integrações
- **WhatsApp:** `https://wa.me/5511972506989`
- **Cadastro:** `https://cadastro.federalassociadoscadastro.com/?indicador=159140`
- **Google Fonts:** Paytone One, Cormorant Garamond, Cinzel, Lato

## 📊 Performance

### Otimizações
- ✅ Imagens em WebP com fallback
- ✅ Lazy loading de componentes
- ✅ CSS-in-JS otimizado
- ✅ Tree-shaking automático
- ✅ Code splitting por rota
- ✅ Compressão de assets

### Métricas Recomendadas
- Lighthouse Score: 90+
- Core Web Vitals: Passing
- FCP: < 1.5s
- LCP: < 2.5s

## 🔐 Segurança

- ✅ HTTPS obrigatório em produção
- ✅ CSP headers configurados
- ✅ XSS protection
- ✅ CSRF tokens (se necessário)
- ✅ Sanitização de inputs

## 📝 Variáveis de Ambiente

```env
# .env (local development)
VITE_APP_TITLE=Federal Associados
VITE_APP_LOGO=/logo.svg
VITE_ANALYTICS_WEBSITE_ID=your-id
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
```

## 🎯 SEO

### Meta Tags
- Title: "Federal Associados — Planos Premium de Internet e Telefonia"
- Description: "Planos exclusivos de internet e telefonia para associados..."
- OG Tags: Configurados
- Canonical: Automático

### Estrutura
- H1 único por página
- Headings hierárquicos (H2, H3)
- Alt text em imagens
- Schema.org markup (recomendado)

## 📱 Testes

### Responsividade
```bash
# Testar em diferentes breakpoints
- iPhone 12 (390px)
- iPad (768px)
- Desktop (1920px)
- Landscape mode
```

### Navegadores
- Chrome/Edge (últimas 2 versões)
- Firefox (últimas 2 versões)
- Safari (últimas 2 versões)
- Mobile browsers

## 🚢 Deployment

### Manus Hosting
```bash
# Publicar via UI
1. Clique em "Publish" no painel
2. Configure domínio personalizado (opcional)
3. Deploy automático via GitHub
```

### GitHub Pages / Vercel / Netlify
```bash
# Build estático
pnpm build

# Deploy
# Vercel: vercel deploy
# Netlify: netlify deploy --prod
# GitHub Pages: push para gh-pages
```

## 📚 Documentação Adicional

### Componentes
- `Navbar.tsx` — Navegação com modal integrado
- `HeroSection.tsx` — Hero responsiva com imagem contida
- `PlansSection.tsx` — Tabs para diferentes operadoras
- `CadastroModal.tsx` — Modal com iframe de cadastro

### Hooks
- `useScrollReveal()` — Animações ao scroll

### Utilitários
- `clsx()` — Conditional class names
- `cn()` — Tailwind merge

## 🤝 Contribuindo

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

MIT License — veja LICENSE.md para detalhes

## 📞 Suporte

- **WhatsApp:** +55 11 97250-6989
- **Email:** suporte@federalassociados.com.br
- **Issues:** GitHub Issues

## 🎉 Créditos

- Design: Luxury Noir Cinematic
- Imagens: Geradas com IA
- Componentes: shadcn/ui
- Tipografia: Google Fonts

---

**Versão:** 1.0.0  
**Última Atualização:** Março 2026  
**Status:** Pronto para Produção ✅
