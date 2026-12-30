# Como começar outro projeto

[← Início](../README.md) · [Fundamentos](fundamentos.md) · [Componentes](componentes.md)

## 1. Escolha o ponto de partida

- **Projeto existente** — copie `ui/` e carregue `vono.css` uma única vez. Coloque `class="vn"` somente na região que vai usar a biblioteca. As propriedades personalizadas com prefixo `--vn-` ficam disponíveis na raiz.
- **Projeto novo** — use o repositório modelo e substitua a página inicial pela sua tela. Se mover uma página de `exemplos/` para a raiz, atualize os caminhos `../ui/`, `layout.css` e os links entre páginas. O plano de fundo dos exemplos utiliza `docs/ondas.svg`.
- **Protótipo** — abra `index.html` e copie os trechos da vitrine. Os botões de copiar podem solicitar permissão do navegador. Caso a área de transferência esteja indisponível, selecione e copie o trecho exibido.

## 2. Crie um tema próprio

Salve como `marca.css` e carregue **depois** de `vono.css`. Use as variáveis semânticas para ajustar os dois temas de forma independente.

```css
.vn.projeto {
  --vn-primary: #006653;
  --vn-hover: #004b3d;
  --vn-tint: #e1f5ee;
  --vn-accent: #e99824;
  --vn-radius: 10px;
  --vn-radius-lg: 16px;
}
.vn.projeto[data-vn-theme="night"] {
  --vn-primary: #8ee7ce;
  --vn-hover: #bbf4e4;
  --vn-tint: #123b36;
}
```

```html
<link rel="stylesheet" href="ui/vono.css">
<link rel="stylesheet" href="marca.css">
<main class="vn projeto" data-vn-theme="night">
  <button type="button" class="vn-btn">Criar tarefa</button>
</main>
```

As cores da capa da vitrine ficam em `docs/catalogo.css`. Se for reaproveitar o catálogo como página do novo produto, troque também o símbolo `mark.svg`, as ondas, os títulos, as imagens e os links do GitHub.

## 3. Exemplo em React

Em um projeto que aceita importação de CSS, coloque `ui/` junto do componente ou ajuste o caminho.

```jsx
import './ui/vono.css'

export function Resumo({ titulo, quantidade, abrir }) {
  return (
    <section className="vn">
      <article className="vn-card vn-stack">
        <h2>{titulo}</h2>
        <p className="vn-muted">{quantidade} atividades</p>
        <div className="vn-row">
          <button className="vn-btn" type="button" onClick={abrir}>
            Ver atividades
          </button>
        </div>
      </article>
    </section>
  )
}
```

## 4. Briefing reutilizável

Copie o texto abaixo para orientar um designer ou um assistente de programação. Substitua os trechos entre colchetes.

> Crie [produto] para [público]. A tarefa mais importante é [ação]. Use ui/tokens.css e ui/vono.css como base visual. Organize a primeira tela com título, resumo e uma ação principal. Inclua os estados vazio, carregando, sucesso e erro. Preserve o foco do teclado e a legibilidade nos dois temas. Use os dados fictícios [exemplos]. Entregue a versão para celular e computador e explique os componentes reutilizados.

## 5. Antes de publicar

- Substitua a validação e as respostas simuladas por integrações próprias.
- Retire links, imagens e marcas que não pertencem ao novo produto.
- Confirme o comportamento offline, de erro e de espera nas integrações reais.
- Revise nomes de ações, contraste, ordem de foco, tamanho de toque e textos extensos.
- Registre qual versão desta biblioteca serviu de base. Um projeto criado por modelo evolui separadamente.
