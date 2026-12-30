# Componentes e padrões

[← Início](../README.md) · [Fundamentos](fundamentos.md) · [Novo projeto](novo-projeto.md)

Todos os trechos pressupõem `ui/vono.css` e um ancestral `.vn`. Os estilos não implementam envio de dados, controle de acesso ou regras de negócio.

## Ações

```html
<div class="vn-row">
  <button class="vn-btn" type="submit">Salvar alterações</button>
  <button class="vn-btn vn-outline" type="button">Cancelar</button>
  <button class="vn-btn" type="button" disabled>Processando…</button>
</div>
```

Use um botão para executar uma ação e um link com `href` para navegar. Defina o tipo do botão dentro de formulários. Se a ação ficar indisponível, explique o motivo perto dela.

## Formulário com erro

```html
<label class="vn-field" for="projeto">Nome do projeto</label>
<input class="vn-input" id="projeto" required aria-invalid="true"
       aria-describedby="erro-projeto">
<p id="erro-projeto" class="vn-alert vn-error">Informe um nome para continuar.</p>
```

Exiba o erro após validar. Remova `aria-invalid` e a referência ao erro quando o valor estiver correto. Preserve os dados preenchidos. Para um texto longo, use `textarea` com `vn-input`.

## Cartão e estado

```html
<article class="vn-card vn-stack">
  <div class="vn-row vn-between">
    <h3>Boas práticas</h3>
    <span class="vn-badge vn-warn">Em revisão</span>
  </div>
  <label>3 de 4 aulas
    <progress class="vn-progress" value="3" max="4">75%</progress>
  </label>
</article>
```

Use `vn-badge` para uma classificação curta e `vn-alert` para uma explicação. Ambas aceitam `vn-good`, `vn-warn` e `vn-error`. Sem modificador, o estilo é informativo.

## Carregamento e retorno

```html
<div class="vn-row" role="status">
  <span class="vn-loader" aria-hidden="true"><i></i><i></i><i></i></span>
  Carregando atividades…
</div>
```

Ao concluir, substitua a mensagem por um resultado. Quando uma consulta não retornar itens, informe o que está vazio e ofereça uma ação como “Limpar filtros”. Em caso de falha, diferencie a falha da ausência de resultados.

## Conversa

```html
<div class="vn-stack" role="log" aria-label="Conversa">
  <p class="vn-bubble vn-self">Onde encontro as aulas?</p>
  <p class="vn-bubble">Na página Minha aprendizagem.</p>
</div>
```

Inclua o autor quando houver vários participantes. Para mensagens digitadas, use `textContent` como no [exemplo](../exemplos/chat.html). Evite inserir texto de usuários como HTML.

## Composição rápida

| Classe | Uso |
| --- | --- |
| `vn-row` | Ações lado a lado com quebra automática |
| `vn-between` | Separar dois extremos de uma linha |
| `vn-grid` | Lista responsiva de cartões |
| `vn-stack` | Sequência vertical com intervalo consistente |
| `vn-muted` | Texto auxiliar |
| `vn-card` | Superfície com borda e sombra leve |
