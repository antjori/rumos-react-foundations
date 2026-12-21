# Exercício 8.2 · Um filme de cada vez: useMovie(id)

**Sessão 8 · para casa** (até 3.ª, 29/12)

![O que se pretende: a página do filme pede à API só esse filme](imagens/ex82-um-filme.png)

## O que se pretende

Hoje, a página de um filme (`/movies/3`) usa o `useMovies()`: vai buscar **a lista toda** à API e depois escolhe um filme com `find`. Funciona, mas traz 45 filmes para mostrar 1.

A API sabe dar-nos só um filme: `GET http://localhost:3000/movies/3`. O objetivo é um custom hook novo, `useMovie(id)`, que faz esse pedido, e usá-lo na página do filme.

Não há nada de novo: é o `useMovies` (sessão 6) com o `id` que vem do `useParams` (hoje).

## Passos

1. **O hook:** `src/hooks/useMovie.js`. Partam de uma cópia do `useMovies.js`.
   - recebe o id: `export default function useMovie(id)`;
   - em vez de `movies` (uma lista, `[]`), guarda `movie` (um filme, começa a `null`);
   - o URL do `fetch` leva o id: `` `http://localhost:3000/movies/${id}` ``;
   - **as dependências do `useEffect` passam de `[]` para `[id]`**: se o id mudar (outro filme), o effect corre outra vez;
   - devolve `{ movie, isLoading, error }`.
2. **Um id que não existe:** a API responde `404`. O `res.ok` é `false`, por isso o `throw` já existente leva-nos ao `catch` e fica um `error`.
3. **Na página do filme** (`MovieDetailsPage.jsx`):
   - `const { movie, isLoading, error } = useMovie(id);` no lugar do `useMovies()`;
   - o `movies.find(…)` sai;
   - se houver `error` (ou não houver `movie`): a mensagem "Não há nenhum filme com o id …", como já estava.

**Porquê `[id]`?** Com `[]`, o effect só corria na primeira vez que a página aparece. Se passássemos de `/movies/3` para `/movies/7` sem sair da página, ficava o filme 3. Com `[id]`, o React volta a correr o effect sempre que o id muda.

## Como testar

- `/movies/3`: aparece o filme, como antes.
- F12 › Network: em vez de um pedido a `movies` (a lista), um pedido a `movies/3`.
- `/movies/9999`: um pedido com `404` e a mensagem "Não há nenhum filme com o id 9999".
- Se fizeram o 8.1, o `RatingForm` continua a funcionar: recebe o `movie` na mesma.

**Quem usa a API Java (Spring Boot):** o URL é `/api/movies/${id}`, como no `useMovies`. E como já não há `find`, deixa de importar se o id é texto ou número.

## Links

- React, `useEffect` e as dependências: https://react.dev/reference/react/useEffect#specifying-reactive-dependencies
- React, os custom hooks: https://react.dev/learn/reusing-logic-with-custom-hooks
