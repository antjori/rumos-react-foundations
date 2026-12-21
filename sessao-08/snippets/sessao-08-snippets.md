
# Sessão 8 · O fim do routing e os formulários

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 2.ª 21 dez

Escrevam vocês o código, porque copiar não conta. Usem esta folha só se encravarem, e para rever depois.

**Como ler esta folha:** 📖 TEORIA é só para consulta · ✍️ STOP é o que escrevemos juntos, cada um no seu ficheiro · 🧑‍💻 SOZINHOS são os vossos exercícios · ✅ SOLUÇÃO vem depois · 📋 RESUMO é a cábula.

**Nos blocos de código:** `// 🆕 NOVO` marca o que se acrescenta, `// ✏️ MUDA` o que se altera (com o antes) e `// ❌ SAI` o que se apaga, sempre em relação à versão anterior do mesmo ficheiro. O que não tem marca fica como estava.

- Antes de começar: onde ficámos 3 · o ponto de partida
- Parte 1 · Routing: o mapa das rotas 5 · useParams 6 → juntos 7 · o `<title>` 8 · lazy loading 9 · exercício 7.1 (para casa) 10
- Parte 2 · Formulários: antes e depois 12 · o FormData 13 · useActionState 14 · intervalo 15 (20:00) → juntos 16 · exercício 8.1 17 · exercício 8.2 (para casa) 18
- Fecho: cábula 19 · resumo 20 · até 3.ª 21

---

## Antes de começar

- `git pull` na pasta do repositório. O `mymovies/` da raiz é o da aula de 6.ª (está também na tag `sessao-07`).
- Dentro de `mymovies/`: `npm install` (o `react-router` entrou na 6.ª) e `npm start` (a API e o Vite ao mesmo tempo).
- Hoje não há pacotes novos.

---

## Parte 1 · Routing: uma página por filme

### 📖 TEORIA · O mapa das rotas · slide 5

- O `main.jsx` é o mapa da aplicação. Já temos `index` (a lista), `about` e `*` (a 404), todas filhas do `App` (o layout com o `<Outlet />`).
- Hoje: `movies/:id` (um filme) e `movies/new` (adicionar um filme). A `favorites` é o exercício 7.1, para casa.

### 📖 TEORIA · Parâmetros no URL: useParams · slide 6

- **`useParams()`** lê os parâmetros do URL: em `/movies/3`, `{ id: "3" }`. Vem sempre como **texto**; o json-server também devolve o id como texto, por isso compara-se diretamente. (Numa API que devolva números: `Number(id)`.)
- **`<Link to="…">`**: um `<a>` que não recarrega a página. Para navegar dentro da aplicação, nunca `<a href>`.
- **`useNavigate()`**: navegar a partir de código. `navigate(-1)` é o botão Voltar.

### ✍️ STOP · ESCREVER JUNTOS · A página do filme e o Link no cartão · slide 7

**0 · Arrumar: a pasta `src/pages`.** Criar a pasta `src/pages` e arrastar para lá, no VS Code, a `HomePage.jsx`, a `AboutPage.jsx` e a `NotFoundPage.jsx`. Quando o VS Code perguntar "Update imports?", **Yes**. No `main.jsx` ficam assim:

```jsx
// src/main.jsx (só o que muda)
import HomePage from "./pages/HomePage.jsx"; // ✏️ MUDA (antes: ./components/HomePage.jsx)
import NotFoundPage from "./pages/NotFoundPage.jsx"; // ✏️ MUDA (antes: ./components/NotFoundPage.jsx)
import AboutPage from "./pages/AboutPage.jsx"; // ✏️ MUDA (antes: ./components/AboutPage.jsx)
```

- No `App.jsx` havia um `import HomePage from "./components/HomePage";` sem uso: pode sair (o layout não precisa dele; quem desenha a `HomePage` é a rota).
- Dentro das páginas, os imports `../components/…` e `../hooks/…` continuam certos (`pages` e `components` estão ao mesmo nível).

**1 · O CSS da sessão,** colado de uma vez no fim do `index.css` (inclui o do formulário de depois do intervalo)

```css
/* src/index.css · 🆕 NOVO: no fim do ficheiro */
/* Sessão 8: os links dos cartões e a página de um filme */
.card h2 a {
  color: inherit;
  text-decoration: none;
}

.card h2 a:hover {
  color: var(--accent);
  text-decoration: underline;
}

.movie-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1.5rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.movie-details > * {
  margin: 0;
}

.movie-details h2 {
  font-size: 2rem;
}

.back {
  background: none;
  border: none;
  color: var(--accent);
  cursor: pointer;
  padding: 0;
  font-size: 1rem;
}

/* Sessão 8: os formulários */
.movie-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 420px;
  padding: 1.5rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.movie-form label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-weight: 600;
}

.movie-form input {
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font: inherit;
  color: var(--text);
  background: var(--background);
}

.movie-form button {
  align-self: flex-start;
  padding: 0.5rem 1.2rem;
  border: none;
  border-radius: 8px;
  font: inherit;
  font-weight: 600;
  color: #ffffff;
  background: var(--accent);
  cursor: pointer;
}

.movie-form button:disabled {
  opacity: 0.6;
  cursor: wait;
}
```

**2 · A página do filme** (ficheiro novo)

```jsx
// src/pages/MovieDetailsPage.jsx // 🆕 NOVO: o ficheiro todo
import { use } from "react";
import { useNavigate, useParams } from "react-router";
import useMovies from "../hooks/useMovies";
import { FavoritesContext } from "../contexts/favorites-context";

// A página de um filme: /movies/3
export default function MovieDetailsPage() {
  const { id } = useParams(); // o :id do URL, sempre como texto: "3"
  const navigate = useNavigate();
  const { movies, isLoading } = useMovies();
  const { favoriteIds, toggleFavorite } = use(FavoritesContext);

  if (isLoading) {
    return <p className="status">A carregar o filme…</p>;
  }

  // o json-server também devolve o id como texto ("3"); numa API que devolva números: Number(id)
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return <p className="status error">Não há nenhum filme com o id {id}.</p>;
  }

  const isFavorite = favoriteIds.includes(movie.id);

  return (
    <article className="movie-details">
      <button className="back" onClick={() => navigate(-1)}>
        ← Voltar
      </button>
      <h2>{movie.title}</h2>
      <p className="subtitle">
        {movie.director} · {movie.year}
      </p>
      <span className={`badge ${movie.rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {movie.rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={() => toggleFavorite(movie.id)}>
        {isFavorite ? "💚" : "🤍"}
      </button>
    </article>
  );
}
```

> **☕ Quem está a usar a API Java (Spring Boot):** o Spring devolve os ids como **números** (`3`), e o `useParams` dá sempre texto (`"3"`). Na linha do `find`, comparem com `Number(id)`:
>
> ```jsx
> const movie = movies.find((m) => m.id === Number(id)); // API Java (ids em número)
> ```
>
> Sem isto aparece "Não há nenhum filme com o id 3", porque `3 === "3"` é `false`. Com o json-server fica como está acima.

**3 · A rota,** no `main.jsx`

```jsx
// src/main.jsx (só o que muda)
import MovieDetailsPage from "./pages/MovieDetailsPage.jsx"; // 🆕 NOVO

            <Route path="/" element={<App />} >
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} >
                <Route path="xpto" element={<p>XPTO</p>} />
              </Route>
              <Route path="movies/:id" element={<MovieDetailsPage />} /> {/* 🆕 NOVO */}
              <Route path="*" element={<NotFoundPage />} />
            </Route>
```

**4 · O título do cartão passa a link**

```jsx
// src/components/MovieCard.jsx (só o que muda)
import { Link } from "react-router"; // 🆕 NOVO

      <h2>
        <Link to={`/movies/${id}`}>{title}</Link> {/* ✏️ MUDA (antes: <h2>{title}</h2>) */}
      </h2>
```

- Testar: clicar num título, Voltar, F5 em `/movies/3`, `/movies/999`. O coração da página do filme e o do cartão são o mesmo (o context chega a todas as páginas).

### ✍️ STOP · O `<title>` em cada página · slide 8

No React 19, o `<title>` pode ir em qualquer componente: o React põe-no no `<head>`. Dentro dele, **uma só string** (uma template string).

```jsx
// src/pages/HomePage.jsx (só o que muda)
// ❌ SAI: import useDocumentTitle from "../hooks/useDocumentTitle";
// ❌ SAI: useDocumentTitle(`My Movies (${favoriteIds.length} 💚)`);

  return (
    <>
      {/* React 19: o <title> pode ir em qualquer componente; o React põe-no no <head> */}
      <title>{`My Movies (${favoriteIds.length} 💚)`}</title> {/* 🆕 NOVO */}
      <SearchBar query={query} onQueryChange={setQuery} />
      {renderContent()}
    </>
  );
```

```jsx
// src/pages/MovieDetailsPage.jsx (só o que muda)
    <article className="movie-details">
      <title>{`${movie.title} · My Movies`}</title> {/* 🆕 NOVO */}
```

```jsx
// src/pages/NotFoundPage.jsx (só o que muda)
    <section className="status">
      <title>Página não encontrada · My Movies</title> {/* 🆕 NOVO */}
```

```jsx
// src/pages/AboutPage.jsx (só o que muda)
    <section>
      <title>Sobre · My Movies</title> {/* 🆕 NOVO */}
```

- O `useDocumentTitle.js` pode ficar na pasta `hooks` (é a solução do 6.1); só deixa de ser usado.

### ✍️ STOP · ESCREVER JUNTOS · Lazy loading · slide 9

O código de uma página só é descarregado quando se entra nela. No modo declarativo, usa-se o `lazy()` do React e um `<Suspense>`.

**1 · As páginas lazy** (ficheiro novo)

```js
// src/pages/lazy-pages.js // 🆕 NOVO: o ficheiro todo
import { lazy } from "react";

// Lazy loading: o código de cada página só é descarregado quando se entra nela.
// Cada import() dá um ficheiro .js à parte (um chunk) no build.
export const MovieDetailsPage = lazy(() => import("./MovieDetailsPage.jsx"));
```

**2 · No `main.jsx`, muda só o import;** a rota fica igual.

```jsx
// src/main.jsx (só o que muda)
// ❌ SAI: import MovieDetailsPage from "./pages/MovieDetailsPage.jsx";
import { MovieDetailsPage } from "./pages/lazy-pages.js"; // 🆕 NOVO

              <Route path="movies/:id" element={<MovieDetailsPage />} /> {/* igual */}
```

**3 · Um `<Suspense>` para o grupo de páginas,** no layout

```jsx
// src/App.jsx
import { Suspense } from "react"; // 🆕 NOVO
import { Outlet } from "react-router";
import { Footer } from "./components/Footer";
import Header from "./components/Header";
// ❌ SAI: import HomePage from "./components/HomePage"; (se ainda lá estiver)

function App() {
  return (
    <>
      <main className="app">
        <Header />
        {/* um só Suspense para o grupo de páginas: enquanto o código chega, o fallback */}
        <Suspense fallback={<p className="status">A carregar a página…</p>}> {/* 🆕 NOVO */}
          <Outlet />
        </Suspense> {/* 🆕 NOVO */}
        <Footer />
      </main>
    </>
  );
}

export default App;
```

- Ver: F12 › Network, filtro JS. O `MovieDetailsPage.jsx` só aparece quando se entra num filme.
- Num segundo terminal: `npm run build`. Aparece um `MovieDetailsPage-xxxx.js` separado do `index-xxxx.js`.
- Para ver o fallback: Network › Slow 4G e F5 em `/movies/3` (tirar o throttling no fim).
- Porquê um ficheiro à parte? Com o `lazy()` no `main.jsx`, o oxlint avisa (only-export-components). Num `.js` com `export` fica arrumado, e é o sítio onde se juntam as páginas lazy.

### 🏠 PARA CASA · Exercício 7.1 · A página dos favoritos · slide 10

Para casa, até 3.ª, 29/12. Enunciado: `sessao-07/exercicio-7.1-pagina-dos-favoritos.md`. Uma página nova, `/favorites`, com a lista dos favoritos, a rota no `main.jsx` e um `NavLink` "💚 Favoritos" no `Header`. EXTRA: a pesquisa no URL, com o `useSearchParams`.

---

## Parte 2 · Formulários com useActionState

### 📖 TEORIA · Um formulário: antes e depois do React 19 · slide 12

- **Antes:** um `useState` e um `onChange` por campo (inputs controlados, como o `SearchBar`), mais um `useState` para o "a gravar…" e outro para o erro, e o `event.preventDefault()` no `onSubmit`.
- **React 19:** `<form action={…}>`. A action é uma função; o React chama-a ao submeter, com os dados do formulário. Sem `preventDefault`, sem `value`/`onChange` nos campos: cada campo só precisa de um `name`.

### 📖 TEORIA · O FormData · slide 13

- O `FormData` é do próprio browser: os pares nome → valor do formulário. Lê-se com `formData.get("title")`.
- A chave é o `name` de cada campo. **Sem `name`, o campo não vai.**
- **Tudo é texto**, mesmo num `type="number"`: `"2024"`. Para guardar números: `Number(formData.get("year"))`.
- Para ver tudo na consola: `Object.fromEntries(formData)`.

### 📖 TEORIA · useActionState · slide 14

```jsx
const [state, formAction, isPending] = useActionState(addMovie, { error: null });
```

- `state`: o que a action devolveu da última vez (ao início, o 2.º argumento).
- `formAction`: vai para o `<form action={formAction}>`.
- `isPending`: `true` enquanto a action corre (o "A gravar…").
- A action recebe **o state anterior e o FormData**: `async function addMovie(prevState, formData)`. O que ela devolve (`return`) passa a ser o state.

## ☕ Intervalo · slide 15

20:00 · 10 minutos. Na volta: escrevemos juntos a página para adicionar um filme.

### ✍️ STOP · ESCREVER JUNTOS · Adicionar um filme · slide 16

O CSS do formulário (`.movie-form`) já foi colado no início, com o da página do filme.

**Passo 1 · A página, com um formulário e uma action simples**

```jsx
// src/pages/AddMoviePage.jsx // 🆕 NOVO: o ficheiro todo
// A página "Adicionar filme": /movies/new
export default function AddMoviePage() {
  // a action: o React chama-a ao submeter, com os dados do formulário (o FormData)
  function addMovie(formData) {
    console.log(formData.get("title"));
    console.log(Object.fromEntries(formData)); // tudo de uma vez
  }

  return (
    <section>
      <title>Adicionar filme · My Movies</title>
      <h2 className="section-title">Adicionar filme</h2>

      <form className="movie-form" action={addMovie}>
        <label>
          Título
          <input name="title" required />
        </label>
        <label>
          Realizador
          <input name="director" required />
        </label>
        <label>
          Ano
          <input name="year" type="number" min="1900" max="2030" required />
        </label>
        <label>
          Nota (0 a 10)
          <input name="rating" type="number" min="0" max="10" step="0.1" required />
        </label>

        <button type="submit">Adicionar</button>
      </form>
    </section>
  );
}
```

```js
// src/pages/lazy-pages.js (só o que muda)
export const AddMoviePage = lazy(() => import("./AddMoviePage.jsx")); // 🆕 NOVO
```

```jsx
// src/main.jsx (só o que muda)
import { AddMoviePage, MovieDetailsPage } from "./pages/lazy-pages.js"; // ✏️ MUDA (antes: { MovieDetailsPage })

              <Route path="movies/:id" element={<MovieDetailsPage />} />
              <Route path="movies/new" element={<AddMoviePage />} /> {/* 🆕 NOVO */}
```

```jsx
// src/components/Header.jsx (só o que muda)
        <NavLink to='/' > 🎬 Filmes</NavLink>
        <NavLink to="/movies/new">➕ Adicionar</NavLink> {/* 🆕 NOVO */}
```

- Testar: preencher e carregar em Adicionar. A página **não** recarrega e a consola mostra o título. Os `required`, `min` e `max` são validação do próprio browser.
- `movies/new` e `movies/:id` não se confundem: o React Router prefere a rota fixa (`new`) à que tem parâmetro.

**Passo 2 · Gravar na API (POST) e ir para a página do filme novo**

```jsx
// src/pages/AddMoviePage.jsx
import { useNavigate } from "react-router"; // 🆕 NOVO

// A página "Adicionar filme": /movies/new
export default function AddMoviePage() {
  const navigate = useNavigate(); // 🆕 NOVO

  async function addMovie(formData) { // ✏️ MUDA (antes: function addMovie(formData), sem async)
    // ❌ SAI: os dois console.log
    const newMovie = { // 🆕 NOVO
      title: formData.get("title"), // o FormData dá sempre texto…
      director: formData.get("director"),
      year: Number(formData.get("year")), // …por isso os números passam por Number()
      rating: Number(formData.get("rating")),
    };

    const res = await fetch("http://localhost:3000/movies", { // 🆕 NOVO: o pedido POST
      method: "POST", // POST: enviar um registo novo
      headers: { "Content-Type": "application/json" }, // o corpo vai em JSON
      body: JSON.stringify(newMovie),
    });
    const created = await res.json(); // 🆕 NOVO: o json-server devolve o filme com o id novo
    navigate(`/movies/${created.id}`); // 🆕 NOVO
  }

  // o return fica igual
```

> **☕ Quem está a usar a API Java (com o proxy do Vite da sessão 5):** muda só o URL, para `"/api/movies"`, aqui e no `useMovies`. O method, os headers e o body ficam iguais: o proxy reencaminha o pedido inteiro para a vossa API (precisa do `@PostMapping` e de aceitar `title`, `director`, `year` e `rating`).
>
> ```js
> const res = await fetch("/api/movies", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newMovie) });
> ```

- Testar: adicionar um filme. Abre a página dele. Voltar à lista: está lá.
- F12 › Network › o pedido `movies` do tipo POST: o Payload (o que enviámos) e a Response (o filme com o `id`).
- Abrir o `db.json` no VS Code: o filme está lá, com um `id` de texto aleatório. (O json-server também pôs os ids antigos entre aspas e acrescentou uma linha `$schema`: é normal.)

**Passo 3 · useActionState: o erro e o "A gravar…"**

```jsx
// src/pages/AddMoviePage.jsx
import { useActionState } from "react"; // 🆕 NOVO
import { useNavigate } from "react-router";

// A página "Adicionar filme": /movies/new
export default function AddMoviePage() {
  const navigate = useNavigate();

  // a action: recebe o state anterior e o FormData; o que devolve passa a ser o state
  async function addMovie(prevState, formData) { // ✏️ MUDA (antes: addMovie(formData))
    const newMovie = {
      title: formData.get("title"),
      director: formData.get("director"),
      year: Number(formData.get("year")),
      rating: Number(formData.get("rating")),
    };

    try { // 🆕 NOVO
      const res = await fetch("http://localhost:3000/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMovie),
      });
      if (!res.ok) { // 🆕 NOVO
        throw new Error(`HTTP ${res.status}`);
      }
      const created = await res.json();
      navigate(`/movies/${created.id}`);
      return { error: null }; // 🆕 NOVO
    } catch (error) { // 🆕 NOVO
      return { error: `Não foi possível gravar o filme (${error.message}).` };
    }
  }

  const [state, formAction, isPending] = useActionState(addMovie, { error: null }); // 🆕 NOVO

  return (
    <section>
      <title>Adicionar filme · My Movies</title>
      <h2 className="section-title">Adicionar filme</h2>

      <form className="movie-form" action={formAction}> {/* ✏️ MUDA (antes: action={addMovie}) */}
        {/* … os 4 labels ficam iguais … */}

        <button type="submit" disabled={isPending}> {/* ✏️ MUDA (antes: <button type="submit">) */}
          {isPending ? "A gravar…" : "Adicionar"} {/* ✏️ MUDA (antes: Adicionar) */}
        </button>

        {state.error && <p className="status error">{state.error}</p>} {/* 🆕 NOVO */}
      </form>
    </section>
  );
}
```

- Testar o "A gravar…": F12 › Network › Slow 4G (tirar no fim).
- Testar o erro: parar a API. Com o `npm start` pára tudo; por isso, `npm run dev` num terminal e `npm run api` noutro, e Ctrl+C só no da API. Aparece a mensagem… e o formulário fica vazio. É o slide seguinte.

### 🧑‍💻 SOZINHOS · Exercício 8.1 · A nota de um filme · slide 17

Começa na aula, acaba em casa (até 3.ª, 29/12). Enunciado: `sessao-08/exercicio-8.1-a-nota-de-um-filme.md`. Na página do filme, um componente `RatingForm` com um formulário que muda a nota (`PATCH /movies/:id`), com o `useActionState`. EXTRA: um botão para apagar o filme (`DELETE`).

### 🏠 PARA CASA · Exercício 8.2 · Um filme de cada vez: useMovie(id) · slide 18

Só explicar (2 min). Enunciado: `sessao-08/exercicio-8.2-um-filme-de-cada-vez.md`. Um custom hook `useMovie(id)` que faz `GET /movies/:id` (o `useMovies` com o id no URL e `[id]` nas dependências do `useEffect`); a `MovieDetailsPage` deixa o `useMovies()` + `find`. Junta o custom hook (sessão 6) e o `useParams` (hoje). Até 3.ª, 29/12.

---

## 📋 RESUMO · A sintaxe de hoje · slide 19

```jsx
// Routing
<Route path="movies/:id" element={<MovieDetailsPage />} />
const { id } = useParams();                     // "3", sempre texto
const navigate = useNavigate();                 // navigate(-1), navigate("/")
<Link to={`/movies/${id}`}>…</Link>
<title>{`${movie.title} · My Movies`}</title>   // React 19: vai para o <head>
const Page = lazy(() => import("./Page.jsx"));  // + <Suspense fallback={…}> à volta do <Outlet />

// Formulários (React 19)
const [state, formAction, isPending] =
  useActionState(addMovie, { error: null });

async function addMovie(prevState, formData) {
  const year = Number(formData.get("year"));    // o FormData dá texto
  const res = await fetch("http://localhost:3000/movies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newMovie),
  });
  return { error: null };                      // o novo state
}

<form action={formAction}>
  <input name="title" />
  <button disabled={isPending}>{isPending ? "A gravar…" : "Adicionar"}</button>
</form>
```

## Resumo da sessão · slide 20

- **Parâmetros no URL:** `useParams`: `/movies/3` → `{ id: "3" }`.
- **Páginas:** a de cada filme e a de adicionar; cada uma com o seu `<title>`; o código de cada uma só chega quando se entra nela (`lazy`).
- **`<form action>`:** sem um `useState` por campo; o `FormData` traz tudo (como texto).
- **`useActionState`:** o `return` da action é o state; o `isPending` dá o "a gravar…".

## Até 3.ª feira, 29 · slide 21

- **Sessão 9 · 3.ª 29 dez** (a reposição), a última. 18:45–21:45.
- **Para casa:** o 7.1 (a página dos favoritos), o 8.1 (a nota de um filme) e o 8.2 (`useMovie(id)`), até 3.ª, 29/12.
- Boas festas!

## ❓ Perguntas da aula

### O `<title>` do React 19 ajuda no SEO?

Numa app como a nossa (Vite, só no browser), quase nada. O servidor envia sempre o mesmo `index.html`, com o título fixo; o `<title>` de cada página só aparece depois de o JavaScript correr.

- O Google corre JavaScript e muitas vezes apanha o título, mas mais tarde e sem garantias.
- As pré-visualizações de links (WhatsApp, LinkedIn, Slack) não correm JavaScript: veem sempre o título fixo.
- Onde ajuda mesmo é com **renderização no servidor** (SSR: Next.js, React Router em modo framework): o `<title>` e as `<meta>` já vão no HTML que sai do servidor, e o hoisting do React 19 torna isso simples, sem bibliotecas como o react-helmet.

Aqui serve para o separador e o histórico do browser; para SEO a sério, conta com renderização no servidor.

### Podemos criar as rotas a partir de um JSON que vem do backend?

Sim, com uma ressalva: **o backend pode mandar os caminhos, mas não os componentes** (um JSON não leva código React). No frontend fica um "mapa" que liga o nome que vem do backend ao componente:

```jsx
const pages = { home: HomePage, about: AboutPage, movie: MovieDetailsPage };

// JSON do backend: [{ "path": "about", "page": "about" }, …]
<Routes>
  <Route path="/" element={<App />}>
    {routes.map((r) => {
      const Page = pages[r.page];
      return <Route key={r.path} path={r.path} element={<Page />} />;
    })}
  </Route>
</Routes>
```

- **Modo declarativo (o nosso):** um `map` dentro do `<Routes>`. As rotas chegam por `fetch`, por isso há um momento em que ainda não existem: é preciso um "A carregar…" antes.
- **Modo data:** ainda mais natural, porque as rotas já são um array de objetos (`createBrowserRouter([...])`) e o JSON transforma-se quase direto nesse array. Faz-se o `fetch` primeiro e só depois se cria o router.
- **O caso real mais comum:** o backend decide que páginas cada utilizador vê (perfil, permissões) e o menu e as rotas adaptam-se.
- ☕ **Mas a segurança fica no backend:** esconder uma rota no React não protege os dados; quem protege é a API (no Spring, o Spring Security).

## 📚 Para saber mais (para ler em casa): bibliotecas de formulários e validação

Na aula usámos só o que o React 19 já traz: `<form action>`, `FormData` e `useActionState`. Para um formulário pequeno chega. Quando um formulário cresce (muitos campos, validação campo a campo, mensagens enquanto se escreve), usa-se uma biblioteca. Não faz parte deste curso; fica como leitura.

- **React Hook Form:** a mais usada. Também usa inputs não controlados (como fizemos, sem um `useState` por campo), por isso re-renderiza pouco. https://react-hook-form.com
- **TanStack Form:** a mais recente e a que mais cresce, da mesma família do TanStack Query. https://tanstack.com/form
- **Formik:** foi a mais popular e vê-se muito em projetos antigos, mas está praticamente parada; para projetos novos já não se recomenda. https://formik.org

**Validação com Zod.** Em vez de validar campo a campo à mão, descreve-se a forma dos dados uma vez (um *schema*) e o Zod verifica tudo:

```js
import { z } from "zod";

const movieSchema = z.object({
  title: z.string().min(1, "O título é obrigatório"),
  director: z.string().min(1, "O realizador é obrigatório"),
  year: z.coerce.number().min(1900).max(2030), // coerce: o texto do FormData passa a número
  rating: z.coerce.number().min(0).max(10),
});

const result = movieSchema.safeParse(Object.fromEntries(formData));
if (!result.success) {
  // result.error tem a mensagem de cada campo que falhou
}
```

- O Zod funciona sozinho (dentro da nossa action) ou ligado ao React Hook Form, com o `zodResolver` do pacote `@hookform/resolvers`.
- ☕ Para quem vem do Java: é a ideia do Bean Validation do Spring (`@NotNull`, `@Size`, `@Min`), mas no frontend. A validação no backend continua a ser obrigatória: a do frontend é para o utilizador ver o erro logo.
- Zod: https://zod.dev
- React Hook Form com Zod: https://react-hook-form.com/get-started#SchemaValidation
- Os resolvers (Zod e outros): https://github.com/react-hook-form/resolvers

## Links

- React Router, valores do URL (`useParams`): https://reactrouter.com/start/declarative/url-values
- React Router, navegação (`Link`, `NavLink`, `useNavigate`): https://reactrouter.com/start/declarative/navigating
- React, o componente `<title>`: https://react.dev/reference/react-dom/components/title
- React, `lazy`: https://react.dev/reference/react/lazy
- React, o componente `<form>`: https://react.dev/reference/react-dom/components/form
- React, `useActionState`: https://react.dev/reference/react/useActionState
- MDN, `FormData`: https://developer.mozilla.org/pt-BR/docs/Web/API/FormData
- MDN, `fetch` com POST: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
