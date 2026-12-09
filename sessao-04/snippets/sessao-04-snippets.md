# Sessão 4 · State e formulários

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 4.ª 9 dez

Escrevam vocês o código, porque copiar não conta. Usem esta folha só se encravarem, e para rever depois.

**Como ler esta folha:** 📖 TEORIA é só para consulta · ✍️ STOP é o que escrevemos juntos, cada um no seu ficheiro · 🧑‍💻 SOZINHOS são os vossos exercícios · 👀 SÓ VER é para ver no ecrã do formador, sem escrever · ✅ SOLUÇÃO vem depois · 📋 RESUMO é a cábula.

- Antes de começar: onde ficámos 3 · solução 3.2, 4
- Parte 1 · State e eventos: teoria 6 · hooks 7 a 13 · useState 14 e o ciclo de um clique 15 → juntos 16 · uma pergunta 17
- Parte 2 · Formulários e lifting state up: input controlado 19 → juntos 20 · lifting state up 21 → juntos 22 · sozinhos 23 · intervalo 24 · solução 25
- Fecho: para casa, o exercício 4.2

Os effects (`useEffect`) ficaram para a sessão 5.

---

## Antes de começar

- `git pull` na pasta do repositório e copiar a pasta `sessao-04` para a vossa `react-trabalho`.
- O `index.css` novo: `sessao-04/ficheiros-mymovies/index.css` (ver o README da sessão 4).

### ✅ SOLUÇÃO · Exercício 3.2 · slide 4

> `src/components/MovieStats.jsx`

```jsx
// Exercício 3.2 (A): um painel com números calculados a partir das props.
// Só lê o array que recebe: filter, reduce e toSorted devolvem valores novos.
export default function MovieStats({ movies }) {
  if (movies.length === 0) {
    return <p className="empty">Sem dados</p>;
  }

  const rated = movies.filter((m) => m.rating !== null);
  const average = rated.length === 0 ? null : rated.reduce((sum, m) => sum + m.rating, 0) / rated.length;
  const best = rated.toSorted((a, b) => b.rating - a.rating)[0];
  const withoutRating = movies.length - rated.length;

  return (
    <section className="stats">
      <div className="stat">
        <strong>{movies.length}</strong>
        <span>filmes</span>
      </div>
      <div className="stat">
        <strong>{average?.toFixed(1) ?? '—'}</strong>
        <span>média do rating</span>
      </div>
      <div className="stat">
        <strong>{best?.title ?? '—'}</strong>
        <span>o melhor</span>
      </div>
      <div className="stat">
        <strong>{withoutRating}</strong>
        <span>sem rating</span>
      </div>
    </section>
  );
}
```

> `src/App.jsx` (parte B: uma lista por realizador)

```jsx
// { 'Christopher Nolan': [ … ], 'David Fincher': [ … ], … }
const byDirector = Object.groupBy(movies, (m) => m.director);

// De objeto para array de pares [realizador, filmes]; só quem tem 3 ou mais filmes;
// do que tem mais para o que tem menos e, em caso de empate, por ordem alfabética.
const topDirectors = Object.entries(byDirector)
  .filter(([, films]) => films.length >= 3)
  .toSorted(([nameA, filmsA], [nameB, filmsB]) => filmsB.length - filmsA.length || nameA.localeCompare(nameB));

// no JSX, por baixo do Header e depois das quatro listas:
<MovieStats movies={movies} />

{topDirectors.map(([director, films]) => (
  <MovieList key={director} title={director} movies={films} />
))}
```

- O `return` antecipado trata a lista vazia; os cálculos ficam antes do `return`.
- `toSorted`, nunca `sort`: as props não se alteram.
- A `key` vai no elemento que o `map` devolve (o `MovieList`).

---

## Parte 1 · State e eventos

### 📖 TEORIA · Uma variável não chega · slide 6

```jsx
function MovieCard({ movie }) {
  let isFavorite = false;           // ✗ não funciona

  function toggleFavorite() {
    isFavorite = !isFavorite;       // a variável muda…
    console.log(isFavorite);        // true
  }                                 // …mas o ecrã não

  return (
    <button onClick={toggleFavorite}>
      {isFavorite ? '❤️' : '🤍'}
    </button>
  );
}
```

- Um componente é uma **função**: o React chama-a para desenhar, e o que devolve é o ecrã.
- Mudar uma variável **não avisa** o React: ninguém volta a chamar a função.
- E se a chamasse outra vez? `let isFavorite = false` outra vez: as variáveis locais perdem-se no fim de cada chamada.
- Precisamos de **memória entre chamadas** e de **um aviso** ao React. É o state.

### 👀 SÓ VER · A demonstração da variável · slide 6

**Não é para escrever:** é só para ver no ecrã do formador e tirar dúvidas. O código do `MovieCard` volta ao que era a seguir.

```jsx
function MovieCard({ movie }) {
  const { title, director, year, rating } = movie;
  let isFavorite = false;
  console.log('render', title); // aparece quando o React chama a função

  function toggleFavorite() {
    isFavorite = !isFavorite;
    console.log('clique', title, isFavorite);
  }

  return (
    <article className="card">
      {/* … h2, subtitle, details e badge como estão … */}
      <button className="favorite" onClick={toggleFavorite}>
        {isFavorite ? '❤️' : '🤍'}
      </button>
    </article>
  );
}
```

O que se vê na consola (F12):

1. Ao abrir, as linhas `render …` (duas por cartão, por causa do `StrictMode`).
2. Três cliques no 🤍: `clique … true`, `false`, `true`. **A variável muda mesmo**, mas não há nenhum `render` novo, e o coração continua branco: o React não sabe que algo mudou.
3. Um clique (fica `true`) e gravar o ficheiro: o Vite faz um novo render, a função corre do início, `let isFavorite = false` outra vez, e o valor perdeu-se.
4. **Depois, com o `useState` (slides 14 e 15):** cada clique faz um `render` só daquele cartão e o coração muda; ao gravar o ficheiro, o ❤️ mantém-se, porque o React guarda o valor fora da função.

### 📖 TEORIA · Hooks · slides 7 a 13

**Os três princípios do React (slide 7)**

`UI = f(state)`: o mesmo componente, com state diferente, dá um ecrã diferente (`isFavorite` a `false` → 🤍, a `true` → ❤️). Descrevemos o ecrã para cada state; o React trata de o atualizar.

- **Declarativo:** dizemos o quê, não o como, como o `map` e o `filter` da sessão 2.
- **Componentes encapsulados:** cada um com os seus dados, a sua lógica e o seu aspeto; compõem-se como peças.
- **Learn once, write anywhere:** na web com o React DOM, no telemóvel com o React Native.

Os hooks servem estes princípios: são a forma de um function component ter dados que mudam sem deixar de ser declarativo nem encapsulado.

**Dois tipos de componentes (slide 8)**

```jsx
// Apresentação: só props → JSX. Não guarda nada:
// as mesmas props dão sempre o mesmo ecrã.
function MovieList({ title, movies }) {
  return (
    <section>
      <h2>{title}</h2>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}

// Com state: props + hooks. Recebe props E lembra-se de coisas.
import { useState } from 'react';

function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="card">
      <h2>{movie.title}</h2>
      <button onClick={() => setIsFavorite(!isFavorite)}>
        {isFavorite ? '❤️' : '🤍'}
      </button>
    </article>
  );
}
```

**O que são hooks (slide 9)**

- **Funções do React que começam por `use`.** Dão a um function component o que ele sozinho não tem: state, effects, context. *Hook* quer dizer gancho: o componente "engancha-se" no React.
- **Desde o React 16.8 (2019).** Hoje, uma aplicação React escreve-se com funções e hooks.
- **Declarativos:** dizemos o que queremos (um valor que se lembra), não como o guardar.
- **Lógica reutilizável:** são só funções, fáceis de ler, de testar e de partilhar entre componentes.

**A mentalidade dos hooks (slide 10)**

- **Separar** a lógica com state da lógica de render.
- **Fluxo de dados:** pensar em "quando isto muda, acontece aquilo", em vez do lifecycle.
- **Reagir a mudanças:** um hook pode correr quando props ou state mudam (`useEffect`, hoje).
- **Reutilizar:** custom hooks, a mesma lógica em vários componentes sem mudar a component tree (sessão 5).

**Rules of Hooks (slide 11)**

```jsx
// ✗ Assim não
function MovieCard({ movie }) {
  if (movie.rating >= 9) {
    useState(true);          // ✗ dentro de um if
  }
  for (const id of [1, 2]) {
    useState(id);            // ✗ dentro de um ciclo
  }
  function handleClick() {
    useState(0);             // ✗ numa função interna
  }
}
function formatRating(r) {
  useState(r);               // ✗ numa função JavaScript normal
}

// ✓ Assim sim
function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(movie.rating >= 9); // ✓ no topo

  function handleClick() {
    setIsFavorite(!isFavorite); // ✓ o SET pode ser chamado em qualquer lado
  }
}
```

1. **Só no topo do componente**, sempre pela mesma ordem. O React guarda os hooks de cada componente numa lista, pela ordem em que são chamados: se um `if` saltar um, os valores trocam-se.
2. **Só em componentes ou em custom hooks** (funções nossas que começam por `use`).

O oxlint do projeto avisa (`react/rules-of-hooks`): `npm run lint`.

**Porque é que a ordem importa (slide 12)**

| | 1.ª chamada → posição [0] | 2.ª chamada → posição [1] |
|---|---|---|
| 1.º render, rating 9.0 (o `if` entra) | `isTop` = `true` | `isFavorite` = `false` |
| 2.º render, rating 8.5 (o `if` salta) | `isFavorite` = **`true`** ✗ | ninguém lê |

O React não conhece os nomes das variáveis, só a ordem das chamadas. Se um `if` salta um hook, o `isFavorite` recebe o valor do `isTop`.

**O mapa dos hooks (slide 13)**

| | Hooks | Quando |
|---|---|---|
| Básicos | `useState`, `useEffect`, `useContext` | hoje, hoje, sessão 5 |
| Adicionais | `useReducer`, `useRef`, `useMemo`, `useCallback` | sessão 7 |
| Custom e da comunidade | os nossos (`use…`) e bibliotecas como https://usehooks.com | sessão 5 |

### 📖 TEORIA · useState e eventos · slides 14 e 15

- `const [isFavorite, setIsFavorite] = useState(false)`: o valor atual e a função para o mudar (array destructuring). O `false` é só o valor inicial.
- O `set` **pede um novo render**: o React guarda o valor novo e volta a chamar o componente com ele.
- `onClick={toggleFavorite}` recebe a **função**, sem parênteses. Com `onClick={toggleFavorite()}` a função corria já, durante o render: `Too many re-renders`.
- **Substituir, nunca alterar**: hoje é um boolean. Com objetos e arrays, um novo com spread: `setMovie({ ...movie, rating: 9.5 })`, nunca `movie.rating = 9.5` (sessão 2).
- `useState` é um **hook**: segue as Rules of Hooks (slide 11).

**O que acontece num clique (slide 15):** render (`isFavorite = false`) → ecrã 🤍 → clique, `setIsFavorite(true)` → o React guarda `true` e pede um re-render → `MovieCard()` corre outra vez, agora com `isFavorite = true` → ❤️. Não mudamos o ecrã: mudamos o state (`UI = f(state)`). Dentro do handler, `isFavorite` ainda é `false`: o valor novo só existe no render seguinte.

### ✍️ STOP · ESCREVER JUNTOS · O botão de favorito · slide 16

> `src/components/MovieCard.jsx` (as classes `card-footer` e `favorite` estão no `index.css` novo).

```jsx
// Sessão 3: o filme chega de fora, por props, e cada cartão tem o seu state (favorito).
// As props são só de leitura: o MovieCard nunca altera o movie que recebe.
import { useState } from 'react';

function MovieCard({ movie }) {
  const { title, director, year, rating } = movie; // destructuring, como na sessão 2

  // useState devolve [valor atual, função para o mudar]; false é o valor inicial.
  const [isFavorite, setIsFavorite] = useState(false);

  // Chamar setIsFavorite pede ao React para voltar a desenhar ESTE cartão com o valor novo.
  function toggleFavorite() {
    setIsFavorite(!isFavorite);
  }

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <div className="card-footer">
        {/* ?. e ??: há filmes sem rating (null) */}
        <span className={`badge ${rating >= 8 ? 'high' : 'normal'}`}>
          ⭐ {rating?.toFixed(1) ?? 'Sem rating'}
        </span>
        {/* onClick recebe a FUNÇÃO (sem parênteses): o React chama-a no clique */}
        <button
          className="favorite"
          onClick={toggleFavorite}
          aria-label={isFavorite ? 'Tirar dos favoritos' : 'Marcar como favorito'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
    </article>
  );
}

export default MovieCard;
```

- Cada cartão tem o seu state: clicar num não muda os outros.
- **React DevTools**: em cada `MovieCard`, `hooks` › `State`.

### 📖 Uma pergunta · slide 17

Marquem **The Dark Knight** como favorito em "Os melhores". Em "Deste século", o mesmo filme **não** está marcado. Porquê? São dois `MovieCard` diferentes, cada um com o seu `useState`, como duas instâncias de uma classe em Java. Para partilhar o state, ele tem de **subir** para o pai comum e descer por props: o *lifting state up*, já a seguir, na Parte 2 (e no vosso exercício 4.1).


---

## Parte 2 · Formulários e lifting state up

### 📖 TEORIA · Input controlado · slide 19

```jsx
const [query, setQuery] = useState('');

<input
  type="search"
  value={query}
  onChange={(e) => setQuery(e.target.value)}
/>
```

- O `value` **lê** do state; o `onChange` **escreve** no state. O state é a fonte de verdade do que se escreve.
- O ciclo, a cada tecla: escrevem "d" → `onChange` (`e.target.value` é o texto todo do input) → `setQuery('d')` → re-render → o input mostra o que está no state.
- Sem `onChange`, o input fica só de leitura e a consola avisa: *You provided a `value` prop to a form field without an `onChange` handler*.
- O mesmo vale para `<textarea>` e `<select>` (`value` + `onChange`) e para as checkboxes (`checked` + `onChange`).

### ✍️ STOP · ESCREVER JUNTOS · A pesquisa por título · slide 20

> `src/App.jsx` (o `index.css` novo já tem as classes `.search`)

```jsx
import { useState } from 'react';

import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieList from './components/MovieList';

import db from '../db.json';

function App() {

  // O texto da pesquisa: um input controlado
  const [query, setQuery] = useState('');

  const movies = db.movies;

  // Derived state: calculado em cada render a partir do query, sem um useState novo
  const text = query.trim().toLowerCase();
  const visibleMovies = movies.filter((m) => m.title.toLowerCase().includes(text));

  const bestMovies = visibleMovies.filter((m) => m.rating >= 9);
  const thisCentury = visibleMovies.filter((m) => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter((m) => m.year >= 2026);

  return (
    <>
      <main className="app">
        <Header />
        <div className="search">
          <input
            type="search"
            placeholder="Pesquisar por título…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <MovieList title='Os Melhores' movies={bestMovies} />
        <MovieList title='Deste Século' movies={thisCentury} />
        <MovieList title='Do Futuro' movies={fromTheFuture} />
        <MovieList title='Todos Os Filmes' movies={visibleMovies} />
      </main>
      <Footer />
    </>
  )
}

export default App
```

- A pesquisa **não** guarda uma lista nova no state: `visibleMovies` calcula-se em cada render. Uma só fonte de verdade, o `query`.
- `toLowerCase` dos dois lados: "Dark" e "dark" dão o mesmo.
- Experimentem tirar o `onChange`: o input deixa de aceitar texto.

### 📖 TEORIA · Lifting state up · slide 21

```text
            App  ← useState(query)
          ↙  ↗        ↘
   query    onQueryChange('dark')    visibleMovies
      ↓                                 ↓
  SearchBar                          MovieList
```

1. **Quem precisa do valor?** O `SearchBar` mostra-o; o `App` filtra com ele.
2. **Sobe para o pai comum:** o `useState` vai para o `App`, o primeiro componente acima dos dois.
3. **Desce por props:** `query` para o `SearchBar`; a lista já filtrada para o `MovieList`.
4. **Sobe por uma função:** o `App` passa `setQuery` como `onQueryChange`; o filho chama-a.

**Os dados descem por props; os eventos sobem por funções.**

### ✍️ STOP · ESCREVER JUNTOS · O SearchBar · slide 22

> `src/components/SearchBar.jsx` (novo)

```jsx
// Sessão 4: um input controlado. O SearchBar NÃO guarda o texto:
// recebe-o do App (query) e avisa o App quando muda (onQueryChange).
export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search">
      <input
        type="search"
        placeholder="Pesquisar por título…"
        aria-label="Pesquisar por título"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      {query && (
        <button className="clear" onClick={() => onQueryChange('')}>
          Limpar
        </button>
      )}
    </div>
  );
}
```

> `src/App.jsx`: o `<div className="search">` sai e entra o `SearchBar`

```jsx
import SearchBar from './components/SearchBar';

// … o useState(query) fica no App, porque é o App que filtra

<Header />
<SearchBar query={query} onQueryChange={setQuery} />
```

- O `SearchBar` não importa o `useState`: recebe o valor e uma função.
- **React DevTools:** no `App`, hooks › State: `"dark"`; no `SearchBar`, as props `query` e `onQueryChange`.

### 🧑‍💻 SOZINHOS · Exercício 4.1 · Os favoritos partilhados · slide 23

O enunciado está em `sessao-04/exercicio-4.1-favoritos-partilhados.md`. Cerca de 14 minutos.

- O favorito sai do `MovieCard` e sobe para o `App`: `const [favoriteIds, setFavoriteIds] = useState([])` e uma função `toggleFavorite(id)`.
- O `MovieList` recebe `favoriteIds` e `onToggleFavorite` e passa a cada `MovieCard` `isFavorite` e `onToggleFavorite`.
- Uma lista nova, no topo: "Os meus favoritos".
- **Substituir, nunca alterar:** `filter` para tirar, spread para pôr.

---

## ☕ Intervalo · slide 24

---

### ✅ SOLUÇÃO · Exercício 4.1 · slide 25

> `src/App.jsx` (as partes novas)

```jsx
// Lifting state up: os favoritos vivem no pai comum das listas
const [favoriteIds, setFavoriteIds] = useState([]);

// Substituir, nunca alterar: um array novo com filter ou com spread
function toggleFavorite(id) {
  setFavoriteIds(
    favoriteIds.includes(id)
      ? favoriteIds.filter((favId) => favId !== id)
      : [...favoriteIds, id]
  );
}

const favorites = visibleMovies.filter((m) => favoriteIds.includes(m.id));

// no JSX: todas as listas recebem as mesmas duas props
<MovieList title='Os Meus Favoritos' movies={favorites}
  favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
<MovieList title='Os Melhores' movies={bestMovies}
  favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
<MovieList title='Deste Século' movies={thisCentury}
  favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
<MovieList title='Do Futuro' movies={fromTheFuture}
  favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
<MovieList title='Todos Os Filmes' movies={visibleMovies}
  favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
```

> `src/components/MovieList.jsx`

```jsx
import MovieCard from "./MovieCard";

// Sessão 4: o MovieList não guarda favoritos, só os passa a cada MovieCard.
export default function MovieList({ title, movies, favoriteIds, onToggleFavorite }) {

  function renderMovies(movies) {
    return movies.map((m) => (
      <MovieCard
        key={m.id}
        movie={m}
        isFavorite={favoriteIds.includes(m.id)}
        onToggleFavorite={() => onToggleFavorite(m.id)}
      />
    ));
  }

  return (
    <section>
      <h2 className="section-title">
        {title} <small>({movies.length})</small>
      </h2>
      {movies.length === 0 ? (
        <p className="empty">Nenhum Filme</p>
      ) : (
        <section className="grid">
          {renderMovies(movies)}
        </section>
      )}
    </section>
  );
}
```

> `src/components/MovieCard.jsx`

```jsx
// Sessão 4: o favorito subiu para o App (lifting state up).
// O MovieCard volta a ser só de apresentação: recebe isFavorite e avisa com onToggleFavorite.
export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {

  const {title, director, rating, year} = movie;

  return (
    <article className='card'>
        <h2>{title}</h2>
        <p className="subtitle">{director}</p>
        <p className="details">{year}</p>
        <div className="card-footer">
          <span className={`badge ${rating >= 8 ? 'high' : 'normal'}`}>
              ⭐️ {rating?.toFixed(1) ?? 'Sem Rating'}
          </span>
          {/* o clique sobe para o App: é lá que o state muda */}
          <button
            className="favorite"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Tirar dos favoritos' : 'Marcar como favorito'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
    </article>
  )
}
```

- Com `push`, o array era o mesmo (a mesma referência) e o React não via a mudança.
- O `MovieList` recebe duas props que só passa ao `MovieCard`: é o *prop drilling*. A Context API, na sessão 5, resolve isto.
- **EXTRA:** `<Header favoriteCount={favoriteIds.length} />` e, no `Header`, `{favoriteCount > 0 && <p>❤️ {favoriteCount} favoritos</p>}`.

> **💡 OPÇÃO · Sem repetir as props: as listas como dados e um só `map`**

Em vez de cinco `<MovieList>` quase iguais, as listas passam a ser um array de objetos, e o JSX diz uma só vez como se desenha cada uma (como o `map` dos realizadores no 3.2):

```jsx
// As listas como dados: título e filmes de cada uma
const lists = [
  { title: 'Os Meus Favoritos', movies: favorites },
  { title: 'Os Melhores', movies: bestMovies },
  { title: 'Deste Século', movies: thisCentury },
  { title: 'Do Futuro', movies: fromTheFuture },
  { title: 'Todos Os Filmes', movies: visibleMovies },
];

// no JSX: um MovieList por lista, com o título como key
{lists.map(({ title, movies }) => (
  <MovieList
    key={title}
    title={title}
    movies={movies}
    favoriteIds={favoriteIds}
    onToggleFavorite={toggleFavorite}
  />
))}
```

- Acrescentar uma lista passa a ser uma linha no array.
- A repetição desaparece, mas o *prop drilling* continua: o `MovieList` recebe `favoriteIds` e `onToggleFavorite` só para os passar ao `MovieCard`. Na sessão 5, com Context, deixa de os receber.

---

### 🧑‍💻 PARA CASA · Exercício 4.2 · A minha nota

O enunciado completo está em `sessao-04/exercicio-4.2-a-minha-nota.md`. **Entrega até domingo, 13 de dezembro, à noite.**

- **4.2:** um componente `StarRating`, usado no `MovieCard`, com `useState(0)` para a nota. Cinco botões, com `map` sobre `[1, 2, 3, 4, 5]` e `key`, mostram ★ até à nota e ☆ depois. Clicar numa estrela muda a nota: `onClick={() => setMyRating(n)}`. Quando há nota, aparecem `3/5` e um botão `Limpar` (com `&&`).
- **Onde vive o state?** A nota só interessa a um cartão: fica no `StarRating`. Os favoritos interessam a várias listas: ficaram no `App`.
- **EXTRA:** no `App`, um `useState` para a década, botões "Todas · 1950s · 1960s…" calculados a partir dos filmes (`map`, `Set`, `toSorted`), e a última lista a mostrar só essa década.
- **Entregar:** partilhar comigo o repositório no GitHub (`JoaoGoncalves`) ou enviar o projeto num `.zip`, **sem a `node_modules`**, para edu@joaogoncalves.net.

---

## 📋 RESUMO · A sintaxe de hoje

```jsx
const [query, setQuery] = useState('');
<input value={query}
  onChange={(e) => setQuery(e.target.value)} />

<SearchBar query={query} onQueryChange={setQuery} />

setIds([...ids, id]);                 // pôr
setIds(ids.filter((x) => x !== id));  // tirar
```

## Resumo da sessão

- **State:** o `useState` lembra e faz re-render; substituir, nunca alterar.
- **Input controlado:** o state é a fonte de verdade do que se escreve (`value` + `onChange`).
- **Lifting state up:** partilhar é subir para o pai comum; os dados descem por props, os eventos sobem por funções.

## Até 6.ª feira

- **Sessão 5, 6.ª 11 dez:** os effects (`useEffect`) e os filmes a chegar de uma API.
- **Para casa:** o exercício 4.2 (e o EXTRA), até domingo à noite. Ler em react.dev "Sharing State Between Components" e "Synchronizing with Effects".
- **No fim de cada sessão:** `git pull` no repositório: o código da aula, a solução do 4.1, os snippets e os slides em PDF.

---

## O CSS novo (`sessao-04/ficheiros-mymovies/index.css`)

O mesmo da sessão 3, com estas regras no fim:

```css
/* Sessão 4: a pesquisa e o tamanho da janela (useEffect com cleanup) */

.search {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.search input {
  flex: 1;
  padding: 0.6rem 0.9rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  font: inherit;
  background: var(--card-bg);
}

.search input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.search .clear {
  margin-left: 0;
}

.footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.footer-toggle {
  padding: 0.2rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  font: inherit;
  color: inherit;
  background: transparent;
  cursor: pointer;
}

.window-size {
  margin: 0;
  font-family: ui-monospace, Consolas, monospace;
}
```

---

## Links

- React, "Responding to Events": https://react.dev/learn/responding-to-events
- React, "State: A Component's Memory": https://react.dev/learn/state-a-components-memory
- React, "Rules of Hooks": https://react.dev/reference/rules/rules-of-hooks
- React, "Reacting to Input with State": https://react.dev/learn/reacting-to-input-with-state
- React, "Sharing State Between Components" (lifting state up): https://react.dev/learn/sharing-state-between-components
- React, `<input>` (inputs controlados): https://react.dev/reference/react-dom/components/input

Para preparar a sessão 5 (effects):

- React, "Synchronizing with Effects": https://react.dev/learn/synchronizing-with-effects
- React, "You Might Not Need an Effect": https://react.dev/learn/you-might-not-need-an-effect
- React, `useEffect`: https://react.dev/reference/react/useEffect
- Dan Abramov (equipa do React), "A Complete Guide to useEffect": https://overreacted.io/a-complete-guide-to-useeffect/
