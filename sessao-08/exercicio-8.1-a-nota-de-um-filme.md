# Exercício 8.1 · A nota de um filme

**Sessão 8 · começa na aula, acaba em casa** (até 3.ª, 29/12)

![O que se pretende: a nota de um filme, com um formulário](imagens/ex81-nota.png)

## O que se pretende

Na página de cada filme (`/movies/3`), um formulário pequeno para mudar a nota: um campo "A minha nota (0 a 10)" e um botão "Guardar a nota". Ao gravar, a nota muda logo na página e fica guardada na API (no `db.json`).

É o mesmo que fizemos juntos no "Adicionar filme", mais pequeno: um formulário, uma action com `fetch` e o `useActionState`.

## Passos

1. **O componente:** `src/components/RatingForm.jsx`, que recebe o filme por props: `RatingForm({ movie })`.
   - o state começa com a nota do filme: `useActionState(saveRating, { rating: movie.rating, error: null })`;
   - mostra o badge da nota com `state.rating` (o mesmo `<span className="badge …">` da página do filme);
   - um `<form className="movie-form" action={formAction}>` com um `<input name="rating" type="number" min="0" max="10" step="0.1">` e o botão;
   - o campo começa com a nota atual: `defaultValue={state.rating}`.
2. **A action:** `async function saveRating(prevState, formData)`
   - a nota nova: `Number(formData.get("rating"))` (o FormData dá texto);
   - um `fetch` com `PATCH` para `http://localhost:3000/movies/${movie.id}`, com o `body` `JSON.stringify({ rating })` e o header `"Content-Type": "application/json"`;
   - se correu bem: `return { rating, error: null }`;
   - se correu mal (`catch`): `return { ...prevState, error: "Não foi possível gravar a nota." }` (fica a nota anterior).
3. **O "A gravar…":** o botão fica `disabled={isPending}` e mostra "A gravar…" enquanto a action corre. Por baixo, a mensagem de erro, se houver.
4. **Na página do filme** (`MovieDetailsPage.jsx`): o `<span className="badge …">` da nota sai (passou para o `RatingForm`) e, no lugar dele, `<RatingForm movie={movie} />`.

**PATCH?** É como o POST, mas para mudar só alguns campos de um registo que já existe: `PATCH /movies/3` com `{ "rating": 9.5 }` muda só a nota do filme 3; o resto fica igual.

## Como testar

- Mudar a nota de um filme e carregar em "Guardar a nota": o badge muda logo.
- F12 › Network: um pedido `PATCH` para `movies/3`, com o Payload `{"rating":9.5}`.
- No `db.json`, o filme tem a nota nova. Voltar à lista: o cartão também.
- Com a API parada: aparece a mensagem de erro e a nota anterior fica.

## EXTRA · Apagar o filme

Um botão "🗑️ Apagar o filme" na página do filme. Uma action não precisa de `useActionState`: basta um `<form action={deleteMovie}>` com um botão.

```jsx
async function deleteMovie() {
  await fetch(`http://localhost:3000/movies/${movie.id}`, { method: "DELETE" });
  navigate("/"); // de volta à lista
}
```

## Links

- React, `useActionState`: https://react.dev/reference/react/useActionState
- React, o componente `<form>`: https://react.dev/reference/react-dom/components/form
- MDN, `FormData`: https://developer.mozilla.org/pt-BR/docs/Web/API/FormData
