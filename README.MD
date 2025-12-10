# WebApp "Lista de Tarefas"

Este repositório tem como objetivo estudar e documentar o processo de construção de um _Web App_.  

Construído para organizar as tarefas, tendo em foco o gerenciamento: adição, marcação e exclusão da tarefa.  

Este aplicativo tem a opção de escolher o tema, claro ou escuro. Implementação realizada com o intuito de modernizar.  

Foram necessários três tipos de arquivos diferentes `html`, `css` e `js`.

1. [HTML](#indexhtml)
2. [CSS](#stylecss)
3. [JavaScript](#scriptjs)

## index.html  

```html
index.html
11 <header>
12   <input class="titulo" type="text" title="Título" placeholder="lista...">
13   <button class="tema" id="botaoTema" type="button" title="Ativar modo escuro">🌑</button>
14 </header>
```

`linha 12`: Onde se localiza o __título__, a ideia aqui é que o usuário possa alterá-lo ao seu gosto.
`linha 13`: Um __botão__ para que o usuário possa alterar o tema entre claro e escuro.

```html
index.html
17      <ul>
18         <li>
19            <p id="pItem0">1. Item da lista...</p><span class="remover" title="Remover item">❌</span>
20         </li>
21      </ul>
```

`linha 19`: Onde para cada item adicionado vai. Um __p__ dentro de __li__. O __span__ funciona como um apagador.

```html
index.html
23   <div class="acao">
24      <input id="inputItem" type="text" title="Digite aqui para adicionar um item" autocomplete="false" placeholder="Digite aqui..." autofocus>
25      <button id="botaoAddItem" type="button">➕</button>
26   </div>
```

`linha 23-26`: Não é coincidencia a nomeclatura da classe, aqui é onde ocorre parte da ação. No __input__ o usuário insere um valor a ser adicionado na lista e há um __button__ que o posiciona à lista.

## style.css

Como todo arquivo `css`, é usado para estilirizar.

```css
style.css
2 :root {
3   --plano-de-fundo: rgb(250, 250, 250);
4   --texto: rgb(0, 0, 0);
5   ...
```

```css
style.css
13 .modo-escuro {
14   --plano-de-fundo: rgb(5, 5, 5);
15   --texto: rgb(255, 255, 255);
16   ...
```

`Linhas 2 e 13`: Aqui é onde fica as regras para a alteração de tema.

## script.js

Aqui é onde a mágica acontece.

```js
script.js
12 botaoAddItem.addEventListener('click', () => {...
...
27 divLista.addEventListener('click', (event) => {...
...
53 document.addEventListener('keypress', (event) => {...
...
59 botaoTema.addEventListener('click', (event) => {...
```

`Linhas 12, 27, 53 e 59`: Há "ouvintes de evento" em cada um dessas linhas usados para agir de acordo com as ações.

`12`: Ouve o botão de adicionar item à lista. Ocorre resumidamente da seguinte maneira:

1. Captura o __valor do input__
2. __Cria o elemento__ a ser adicionado
3. __Adiciona o elemento__ à lista

`27`: Se trata de ações diretas à lista, como __riscar e remover__ um item.

1. Verifica onde foi acionado, há duas possibilidades
    1. Item acionado, é feita uma linha atraves do item e fica visível um __X__ para que seja possível o remover.
    2. X acionado, o item é removido

`53`: Resumidamente se trata de um evento relacionado a adição de um item utilizando a tecla __Enter__

`59`: Finalmente, aqui é onde ocorre a alteração de tema claro e escuro. Ocorre em junção às regras do `style.css`. Brevemente ocorre uma verificação: se está no modo escuro. Caso contrário, o __body__ recebe um atributo _class_  de valor "modo-escuro".
