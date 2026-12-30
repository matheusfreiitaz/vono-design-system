# Como contribuir

Abra `index.html` no navegador para experimentar a biblioteca. Se preferir um servidor local, execute `python -m http.server 8080 --bind 127.0.0.1` na raiz e acesse http://127.0.0.1:8080.

## Ao propor um componente

1. Descreva a tarefa e os estados necessários. Verifique se uma combinação de classes já resolve o caso.
2. Declare variáveis reutilizáveis em `ui/tokens.css`. Mantenha o prefixo `vn-` em estilos públicos.
3. Adicione um exemplo mínimo em `index.html` e documente a marcação em [componentes](docs/componentes.md).
4. Teste os dois temas e a navegação por teclado. Inclua apenas conteúdo fictício nas capturas.
5. Registre mudanças de comportamento ou de compatibilidade no [histórico](CHANGELOG.md).

## Teste de interface

Para desenvolvimento, use Node.js, Google Chrome e Playwright Core. A biblioteca em si não depende dessas ferramentas.

```sh
npm install --no-save --package-lock=false playwright-core
node tests/vitrine.cjs
```

O teste percorre quatro larguras, verifica transbordamento horizontal, alterna o tema, valida a passagem do formulário ao painel, filtra os cursos e envia uma mensagem local. Ao mudar a quantidade de amostras ou componentes, atualize as expectativas do teste.

Para recriar as prévias no diretório `docs/`, execute `node tests/vitrine.cjs --capturar`. Revise as imagens antes de enviá-las.

## Revisão manual

- [ ] Foco visível com Tab e retorno com Shift + Tab.
- [ ] Sem perda de conteúdo com zoom e textos longos.
- [ ] Paleta legível em ambos os temas.
- [ ] Ações de copiar verificadas em ambiente seguro.
- [ ] Animações respeitam a preferência de movimento reduzido.
- [ ] Nenhum dado pessoal, chave, URL privada ou imagem de produção no envio.
