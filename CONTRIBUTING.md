# 🤝 Guia de Contribuição

Obrigado por considerar contribuir para o Federal Associados! Este documento fornece diretrizes e instruções.

## 📋 Código de Conduta

Todos os contribuidores devem seguir nosso código de conduta:
- Respeitar todos os membros da comunidade
- Fornecer feedback construtivo
- Focar em problemas, não em pessoas
- Reportar comportamento inadequado

## 🚀 Como Contribuir

### 1. Reportar Bugs

**Antes de criar um issue:**
- Verifique se o bug já foi reportado
- Teste em múltiplos navegadores
- Colete informações do sistema

**Ao criar um issue:**
```markdown
## Descrição
[Descrição clara do bug]

## Passos para Reproduzir
1. Acesse [URL]
2. Clique em [elemento]
3. Observe [comportamento]

## Comportamento Esperado
[O que deveria acontecer]

## Screenshots
[Se aplicável]

## Ambiente
- Browser: [Chrome/Firefox/Safari]
- OS: [Windows/Mac/Linux]
- Versão: [versão do navegador]
```

### 2. Sugerir Melhorias

```markdown
## Descrição da Melhoria
[Descrição clara]

## Benefícios
- [Benefício 1]
- [Benefício 2]

## Exemplos
[Links ou exemplos]

## Contexto Adicional
[Informações extras]
```

### 3. Pull Requests

**Processo:**

1. **Fork o repositório**
   ```bash
   git clone https://github.com/seu-usuario/federal-associados-luxury.git
   cd federal-associados-luxury
   ```

2. **Criar branch**
   ```bash
   git checkout -b feature/descricao-clara
   # ou
   git checkout -b fix/descricao-do-bug
   ```

3. **Fazer mudanças**
   ```bash
   # Editar arquivos
   # Testar localmente
   pnpm dev
   pnpm build
   ```

4. **Commit com mensagens claras**
   ```bash
   git add .
   git commit -m "feat: adiciona nova funcionalidade"
   # ou
   git commit -m "fix: corrige bug em componente X"
   ```

5. **Push para branch**
   ```bash
   git push origin feature/descricao-clara
   ```

6. **Abrir Pull Request**
   - Descreva as mudanças
   - Referencie issues relacionadas
   - Inclua screenshots se necessário

## 📝 Convenções de Commit

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```
<tipo>(<escopo>): <descrição>

<corpo>

<rodapé>
```

### Tipos
- `feat` — Nova funcionalidade
- `fix` — Correção de bug
- `docs` — Documentação
- `style` — Formatação (sem mudanças lógicas)
- `refactor` — Refatoração de código
- `perf` — Melhorias de performance
- `test` — Testes
- `chore` — Tarefas de build/dependências

### Exemplos
```bash
git commit -m "feat(hero): adiciona animação de fade-in"
git commit -m "fix(modal): corrige overflow em mobile"
git commit -m "docs: atualiza README com instruções"
git commit -m "refactor(components): simplifica lógica de PlansSection"
```

## 🎨 Guia de Estilo

### TypeScript/React

```typescript
// ✅ Bom
export default function MyComponent() {
  const [state, setState] = useState(false);
  
  useEffect(() => {
    // effect
  }, []);
  
  return <div>Content</div>;
}

// ❌ Evitar
const MyComponent = () => {
  // ...
};
export default MyComponent;
```

### CSS/Tailwind

```css
/* ✅ Bom */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}

/* ❌ Evitar */
.container {
  padding: 1rem !important;
}
```

### Componentes

```typescript
// ✅ Estrutura recomendada
import { ReactNode } from "react";

interface MyComponentProps {
  title: string;
  children: ReactNode;
  onClose?: () => void;
}

export default function MyComponent({
  title,
  children,
  onClose,
}: MyComponentProps) {
  return (
    <div>
      <h1>{title}</h1>
      {children}
      {onClose && <button onClick={onClose}>Close</button>}
    </div>
  );
}
```

## 🧪 Testes

### Executar Testes
```bash
pnpm test
pnpm test:watch
pnpm test:coverage
```

### Escrever Testes
```typescript
import { render, screen } from "@testing-library/react";
import MyComponent from "./MyComponent";

describe("MyComponent", () => {
  it("should render title", () => {
    render(<MyComponent title="Test" />);
    expect(screen.getByText("Test")).toBeInTheDocument();
  });
});
```

## 📋 Checklist para PR

- [ ] Código segue guia de estilo
- [ ] Testes adicionados/atualizados
- [ ] Documentação atualizada
- [ ] Sem console.log ou debugger
- [ ] Sem mudanças desnecessárias
- [ ] Commits com mensagens claras
- [ ] Build passa sem erros
- [ ] Testado em múltiplos navegadores
- [ ] Responsivo em mobile/tablet/desktop

## 🔍 Revisão de Código

### O que esperamos
- Código limpo e legível
- Sem duplicação
- Performance otimizada
- Acessibilidade considerada
- Documentação clara

### Feedback Construtivo
```
✅ Bom: "Considerou usar useMemo aqui para otimizar?"
❌ Ruim: "Este código é ruim"

✅ Bom: "Podemos adicionar um teste para este caso?"
❌ Ruim: "Falta teste"
```

## 🚀 Processo de Release

1. **Versioning** — Seguimos [Semantic Versioning](https://semver.org/)
   - MAJOR: mudanças incompatíveis
   - MINOR: novas funcionalidades
   - PATCH: correções de bugs

2. **Changelog** — Atualizado em cada release

3. **Tags** — Git tags para cada versão
   ```bash
   git tag -a v1.0.0 -m "Release version 1.0.0"
   git push origin v1.0.0
   ```

## 📚 Recursos Úteis

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Conventional Commits](https://www.conventionalcommits.org/)

## 🎯 Áreas de Contribuição

### Bem-vindo
- Correções de bugs
- Melhorias de performance
- Documentação
- Testes
- Acessibilidade
- Internacionalização (i18n)

### Discussão Necessária
- Mudanças de API
- Novas funcionalidades maiores
- Mudanças de design significativas

## 💬 Comunicação

- **Issues** — Bugs e features
- **Discussions** — Perguntas e ideias
- **Pull Requests** — Mudanças de código
- **Email** — suporte@federalassociados.com.br

## 📄 Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a MIT License.

---

**Obrigado por contribuir!** 🙏

Sua ajuda torna este projeto melhor para todos.
