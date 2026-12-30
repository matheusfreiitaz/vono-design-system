# Vono Design System

**Uma biblioteca visual em português para começar o próximo sistema.** Use os estilos em uma página existente ou escolha uma tela pronta como ponto de partida.

[**Explorar a vitrine**](https://matheusfreiitaz.github.io/vono-design-system/) · [Guia visual](docs/fundamentos.md) · [Componentes](docs/componentes.md) · [Adaptar a outra marca](docs/novo-projeto.md) · [Baixar ZIP](https://github.com/matheusfreiitaz/vono-design-system/archive/refs/heads/main.zip)

[![Vitrine clara da biblioteca Vono, com cores e exemplos](docs/catalogo.png)](https://matheusfreiitaz.github.io/vono-design-system/)

## Comece em dois minutos

1. Selecione **Use this template → Create a new repository** no GitHub ou baixe e extraia o ZIP.
2. Abra `index.html` no navegador. Troque o tema, selecione uma cor ou use **Copiar HTML**.
3. Para usar apenas os estilos, copie a pasta [`ui/`](ui/) inteira. O arquivo `vono.css` importa `tokens.css` pelo caminho relativo.
4. Adicione a classe `vn` ao contêiner e cole o componente dentro dele.

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Meu projeto</title>
  <link rel="stylesheet" href="ui/vono.css">
</head>
<body class="vn">
  <main class="vn-card vn-stack">
    <h1>Meu primeiro painel</h1>
    <p class="vn-muted">Selecione uma atividade para continuar.</p>
    <div class="vn-row">
      <a class="vn-btn" href="#atividade">Ver atividade</a>
      <span class="vn-badge vn-good">Disponível</span>
    </div>
    <section id="atividade"><h2>Revisar o atendimento</h2></section>
  </main>
</body>
</html>
```

A biblioteca visual funciona com CSS puro. A vitrine e os exemplos interativos usam JavaScript do navegador. Você pode abrir os arquivos localmente, sem conta, servidor de dados ou instalação de pacotes.

## Escolha uma tela

| [Acesso](exemplos/acesso.html) | [Painel](exemplos/painel.html) | [Atendimento](exemplos/chat.html) |
| --- | --- | --- |
| ![Formulário de exemplo](docs/acesso.png) | ![Painel de aprendizagem](docs/painel.png) | ![Mensagens de atendimento](docs/chat.png) |
| Teste a validação com 123456. | Filtre os cursos pelo andamento. | Experimente uma ação rápida. |

Os exemplos usam dados fictícios e descartam o estado ao recarregar. O formulário simula a passagem entre páginas. **Nunca use essa validação como autenticação real.** A conversa usa respostas locais predefinidas.

<details>
<summary><strong>Ver a vitrine em tema escuro</strong></summary>

![Vitrine em tema escuro](docs/escuro.png)

Aplique `data-vn-theme="night"` ao mesmo elemento que recebe `class="vn"`. Remova o atributo para restaurar o tema claro.
</details>

## Onde editar

| Caminho | Responsabilidade |
| --- | --- |
| [ui/tokens.css](ui/tokens.css) | Cores por função, tipografia, espaçamentos, raios e duração |
| [ui/vono.css](ui/vono.css) | Componentes e classes de composição reutilizáveis |
| [exemplos/](exemplos/) | Três páginas completas com estilos de layout próprios |
| [docs/](docs/) | Guias, capturas e arquivos exclusivos da vitrine |
| [tests/](tests/) | Verificações de layout e interação no Chrome |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Como testar, contribuir e atualizar imagens |

## Para o próximo projeto

Consulte o [roteiro de personalização](docs/novo-projeto.md) para trocar a paleta, importar os estilos em React e preparar uma nova interface. Registre mudanças relevantes no [histórico de versões](CHANGELOG.md).

Repositório independente, inspirado na linguagem visual da Vono. Não há conexão com o sistema de atendimento, dados de clientes, credenciais ou serviços de produção. A publicação deste material não concede direitos sobre marcas de terceiros.
