# Exercício 4.1 · Os favoritos partilhados (na aula)

React Foundations · Sessão 4 · no vosso projeto `mymovies`. Cerca de **14 minutos**.

Na sessão 3, cada `MovieCard` ficou com o seu `useState` para o favorito. O problema: marcam **The Dark Knight** em "Os melhores" e, em "Deste século", o mesmo filme continua 🤍. São dois cartões, cada um com a sua memória.

Agora fazem o mesmo que fizemos com a pesquisa: **o state sobe para o pai comum** (o `App`) e desce por props. É o *lifting state up*.

## 4.1 · O favorito sobe para o `App`

1. **No `MovieCard`:** tirar o `useState` e o `toggleFavorite`. O cartão passa a receber duas props novas:
   - `isFavorite` (true ou false), para escolher entre ❤️ e 🤍;
   - `onToggleFavorite`, a função que o botão chama no `onClick`.
2. **No `App`:** um state com os **ids** dos favoritos, que começa vazio:

   ```jsx
   const [favoriteIds, setFavoriteIds] = useState([]);
   ```

   e uma função `toggleFavorite(id)`: se o id já lá está, sai; se não está, entra.
3. **No `MovieList`:** recebe `favoriteIds` e `onToggleFavorite` e, no `map`, passa a cada `MovieCard`:
   - `isFavorite={favoriteIds.includes(m.id)}`;
   - `onToggleFavorite={() => onToggleFavorite(m.id)}`.
4. **No `App`:** as listas todas recebem `favoriteIds={favoriteIds}` e `onToggleFavorite={toggleFavorite}`.
5. **Uma lista nova, no topo:** "Os meus favoritos", com os filmes cujo id está em `favoriteIds`. Se não houver favoritos, aparece o "Nenhum filme" do `MovieList`.

Marcar The Dark Knight numa lista tem de o marcar **em todas**, e de o pôr em "Os meus favoritos".

**Dicas**

- **Substituir, nunca alterar.** Para tirar, `filter`; para pôr, spread: `[...favoriteIds, id]`. Com `push`, o array é o mesmo (a mesma referência) e o React não vê a mudança.
- Guardem só os ids, não os filmes inteiros: é pouco, e não duplica dados.
- O `MovieList` não usa os favoritos, só os passa ao `MovieCard`. Está certo assim (chama-se *prop drilling*, e voltamos a isto na sessão 5).
- Confirmem nas React DevTools: o state está no `App`; o `MovieCard` só tem props.

## EXTRA · O número de favoritos no `Header`

O `Header` recebe uma prop `favoriteCount` e mostra, por baixo do título, "❤️ 3 favoritos" (ou nada, se forem 0).

## O que se pretende

The Dark Knight marcado em "Os melhores": aparece ❤️ em todas as listas onde está, e a lista "Os meus favoritos" tem 1 filme.

A solução vem já a seguir ao intervalo, e fica no repositório no fim da sessão.
