# Exercício 4.2 · A minha nota (para casa)

React Foundations · Sessão 4 · no vosso projeto `mymovies`, tal como ficou no fim da sessão (os favoritos guardados no `localStorage`). Um ficheiro por componente, em `src/components`. **Entrega até domingo, 13 de dezembro, à noite.**

Cada filme já mostra o rating do IMDb. Agora cada um de vocês dá a **sua** nota, de 1 a 5 estrelas. Usa só o que vimos até hoje: props, listas com `map` e `key`, `useState`, `onClick`, lifting state up e `useEffect`.

Os estilos (`.stars`, `.star`, `.score`, `.clear` e `.decades`) já estão no vosso `index.css` desde a sessão 3. Se não estiverem, copiem o `index.css` novo da sessão 4 (`sessao-04/ficheiros-mymovies/index.css`).

**A pergunta de hoje, outra vez: onde vive o state?** A nota só interessa a um cartão, por isso fica no próprio componente (state local). Os favoritos interessavam a várias listas, por isso subiram para o `App`.

## 4.2 · O componente `StarRating`

1. Criar `src/components/StarRating.jsx` e usá-lo no `MovieCard`, por baixo do `card-footer`.
2. O `StarRating` guarda a nota com `useState`. Começa em `0`, que quer dizer "sem nota".
3. Dentro de um `<div className="stars">`, mostra **5 botões** (`className="star"`), gerados com `map` sobre `[1, 2, 3, 4, 5]` (com `key`). Cada botão mostra `★` se o número dele for **menor ou igual** à nota, e `☆` se não for.
4. Clicar numa estrela muda a nota para o número dessa estrela.
5. Quando há nota, aparecem ao lado:
   - `<span className="score">3/5</span>`;
   - um `<button className="clear">Limpar</button>` que volta a pôr a nota a `0`.

   Sem nota, nenhum dos dois aparece.
6. Cada cartão tem a sua nota. (Reparem: o mesmo filme, noutra lista, tem outra nota. Aqui não faz mal; se quisessem partilhá-la, já sabem o que fazer.)

**Dicas**

- Para passar o número da estrela, o `onClick` precisa de uma arrow function: `onClick={() => setMyRating(n)}`. Sem ela, `onClick={setMyRating(n)}` corria logo no render (o "Too many re-renders" que vimos na aula).
- Para mostrar várias coisas só quando há nota: `{myRating > 0 && ( <>…</> )}`. O `<>…</>` é um fragment: agrupa sem acrescentar um `<div>`.
- Acessibilidade: ``aria-label={`${n} estrelas`}`` em cada botão, para quem usa um leitor de ecrã.

## EXTRA · Filtrar por década

1. No `App`, um `useState` para a década escolhida. Começa em `null`, que quer dizer "todas".
2. As décadas calculadas a partir dos filmes (`movies`), com os métodos de array da sessão 2:
   - `Math.floor(year / 10) * 10` transforma 1994 em 1990;
   - `new Set(...)` tira os repetidos;
   - `toSorted` ordena.
3. Um `<nav className="decades">` com um botão **Todas** e um botão por década (`1950s`, `1960s`…), gerados com `map`.
4. Clicar num botão muda a década. O botão escolhido tem a classe `active`.
5. A última lista do `App` passa a mostrar só os filmes da década escolhida (e da pesquisa), com o título `Década de 1990` (ou `Todos os filmes` quando não há década escolhida). As outras listas ficam como estão.

**Dica:** nem as décadas nem a lista filtrada precisam de um state próprio. Calculem-nas no `App`, em cada render, a partir de `movies` e de `decade`: `const decadeMovies = decade === null ? visibleMovies : visibleMovies.filter(...)`.

## EXTRA 2 · A década não se perde no F5

Como os favoritos na aula: a década escolhida fica guardada no browser.

1. Um `useEffect` que grava `decade` no `localStorage` sempre que ela muda (dependências: `[decade]`).
2. O `useState` da década começa com o que estiver guardado, através de uma função (lazy initial state), para só ler o `localStorage` no 1.º render.

**Dica:** o `localStorage` só guarda texto. `JSON.stringify(decade)` para gravar e `JSON.parse(...)` para ler; quando não há nada guardado, o `getItem` devolve `null`, que é precisamente o "todas".

## Antes de entregar

- [ ] Um componente por ficheiro, em `src/components`.
- [ ] Props com destructuring.
- [ ] `key` em todas as listas.
- [ ] O state só muda com o `set`, nunca com `myRating = 3`; arrays novos, nunca `push`.
- [ ] O `onClick` recebe uma função.
- [ ] Hooks só no topo dos componentes (Rules of Hooks).
- [ ] Effects com as dependências certas (o `npm run lint` avisa quando falta uma).
- [ ] A consola do browser sem avisos, e `npm run lint` sem erros.

## Entregar

Até **domingo, 13 de dezembro, à noite**, de uma destas formas:

- **Partilhar comigo o repositório** do vosso `mymovies` no GitHub (utilizador `JoaoGoncalves`);
- ou **enviar por email** para **edu@joaogoncalves.net** a pasta do projeto num `.zip`, **sem a `node_modules`** (e sem a `dist`). Na pasta `react-trabalho`:

```bash
zip -r mymovies-o-vosso-nome.zip mymovies -x "mymovies/node_modules/*" "mymovies/dist/*"
```

No Windows, se o Git Bash não tiver o `zip`: apaguem primeiro a pasta `node_modules` (volta com `npm install`) e depois, no Explorador, botão direito › Comprimir para ficheiro ZIP.

A solução chega ao repositório na sessão 5.

## Para ler antes da sessão 5

Em react.dev:

- "Sharing State Between Components": https://react.dev/learn/sharing-state-between-components
- "Synchronizing with Effects": https://react.dev/learn/synchronizing-with-effects
- Para quem quiser ir mais longe: "You Might Not Need an Effect": https://react.dev/learn/you-might-not-need-an-effect
