# 🚀 Guia de Deployment — Federal Associados

Instruções completas para publicar o site em produção.

## 📋 Pré-requisitos

- ✅ Projeto testado localmente
- ✅ Todas as variáveis de ambiente configuradas
- ✅ GitHub repository conectado
- ✅ Domínio personalizado (opcional)

## 🌐 Opções de Deployment

### 1️⃣ Manus Hosting (Recomendado)

**Vantagens:**
- Deploy automático via GitHub
- Domínio grátis (manus.space)
- SSL automático
- CDN integrado
- Analytics built-in

**Passos:**

1. **Conectar GitHub**
   ```bash
   # No painel Manus → Settings → GitHub
   - Autorizar aplicação Manus
   - Conectar repositório
   ```

2. **Configurar Domínio**
   ```
   Settings → Domains
   - Usar domínio automático: fedluxplan-jewv3zsb.manus.space
   - OU comprar domínio personalizado
   - OU vincular domínio existente
   ```

3. **Publicar**
   ```
   - Clique em "Publish" no painel
   - Aguarde build automático (2-3 minutos)
   - Site ao vivo em https://seu-dominio.manus.space
   ```

### 2️⃣ Vercel

**Setup:**

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Configurar variáveis de ambiente
vercel env add VITE_APP_TITLE
vercel env add VITE_ANALYTICS_WEBSITE_ID

# 5. Deploy para produção
vercel --prod
```

**Arquivo `vercel.json`:**
```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "env": {
    "VITE_APP_TITLE": "@federal-associados-title",
    "VITE_ANALYTICS_WEBSITE_ID": "@analytics-id"
  }
}
```

### 3️⃣ Netlify

**Setup:**

```bash
# 1. Instalar Netlify CLI
npm i -g netlify-cli

# 2. Login
netlify login

# 3. Deploy
netlify deploy --prod --dir=dist

# 4. Configurar variáveis de ambiente
# Netlify UI → Site settings → Build & deploy → Environment
```

**Arquivo `netlify.toml`:**
```toml
[build]
  command = "pnpm build"
  publish = "dist"

[build.environment]
  VITE_APP_TITLE = "Federal Associados"
  VITE_ANALYTICS_WEBSITE_ID = "your-id"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 4️⃣ GitHub Pages

**Setup:**

```bash
# 1. Atualizar vite.config.ts
# base: '/federal-associados-luxury/'

# 2. Build
pnpm build

# 3. Deploy para gh-pages
npm run deploy

# 4. Configurar GitHub
# Settings → Pages → Source: gh-pages branch
```

**Arquivo `package.json`:**
```json
{
  "scripts": {
    "deploy": "gh-pages -d dist"
  },
  "devDependencies": {
    "gh-pages": "^5.0.0"
  }
}
```

### 5️⃣ Docker (Self-Hosted)

**Dockerfile:**
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm i -g pnpm && pnpm install
COPY . .
RUN pnpm build

FROM node:18-alpine
WORKDIR /app
RUN npm i -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build e Run:**
```bash
docker build -t federal-associados .
docker run -p 3000:3000 federal-associados
```

## 🔧 Configuração de Produção

### Variáveis de Ambiente

```env
# .env.production
VITE_APP_TITLE=Federal Associados
VITE_APP_LOGO=/logo.svg
VITE_ANALYTICS_WEBSITE_ID=your-analytics-id
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_FRONTEND_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_URL=https://api.example.com
```

### Build Optimization

```bash
# Análise de bundle
pnpm build --analyze

# Build com source maps
pnpm build --sourcemap

# Build com minificação
pnpm build --minify
```

### Performance Checklist

- ✅ Imagens otimizadas (WebP)
- ✅ CSS minificado
- ✅ JavaScript minificado
- ✅ Tree-shaking ativado
- ✅ Code splitting configurado
- ✅ Lazy loading implementado
- ✅ Cache headers configurados

## 🔐 Segurança em Produção

### Headers de Segurança

```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' fonts.googleapis.com; style-src 'self' 'unsafe-inline' fonts.googleapis.com;
```

### HTTPS

- ✅ SSL/TLS obrigatório
- ✅ Certificado válido (Let's Encrypt)
- ✅ HSTS header ativado
- ✅ Redirect HTTP → HTTPS

### Variáveis Sensíveis

- ✅ Nunca commitar `.env.local`
- ✅ Usar secrets do CI/CD
- ✅ Rotacionar chaves regularmente
- ✅ Usar variáveis de ambiente

## 📊 Monitoramento

### Analytics

```javascript
// Integração com Umami
<script async defer src="https://analytics.example.com/script.js"
  data-website-id="your-id"></script>
```

### Error Tracking

```javascript
// Integração com Sentry (opcional)
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 0.1,
});
```

### Health Checks

```bash
# Verificar status
curl -I https://seu-dominio.com

# Verificar performance
lighthouse https://seu-dominio.com

# Verificar segurança
curl -I https://seu-dominio.com | grep -i "x-"
```

## 🔄 CI/CD Pipeline

### GitHub Actions

**.github/workflows/deploy.yml:**
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm build
      - run: pnpm run test (if applicable)
      
      - name: Deploy to Vercel
        run: vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## 📝 Checklist de Deploy

- [ ] Código testado localmente
- [ ] Variáveis de ambiente configuradas
- [ ] Build sem erros (`pnpm build`)
- [ ] Lighthouse score > 90
- [ ] Mobile responsiveness testada
- [ ] Links funcionando
- [ ] Formulários testados
- [ ] WhatsApp link funcionando
- [ ] Analytics configurado
- [ ] SSL/HTTPS ativado
- [ ] Domínio apontando corretamente
- [ ] Backups configurados
- [ ] Monitoramento ativado

## 🆘 Troubleshooting

### Build falha
```bash
# Limpar cache
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Site não carrega
```bash
# Verificar logs
tail -f /var/log/nginx/error.log

# Verificar DNS
nslookup seu-dominio.com

# Verificar SSL
openssl s_client -connect seu-dominio.com:443
```

### Performance lenta
```bash
# Analisar bundle
pnpm build --analyze

# Verificar imagens
# Converter para WebP
# Implementar lazy loading
# Ativar gzip compression
```

## 📞 Suporte

- **Manus:** https://help.manus.im
- **Vercel:** https://vercel.com/support
- **Netlify:** https://support.netlify.com
- **GitHub:** https://docs.github.com

---

**Última Atualização:** Março 2026
