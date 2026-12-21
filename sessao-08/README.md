# Sessão 8 · O fim do routing e os formulários

**React Foundations · Rumos · 2.ª 21 dez 2026 · 18:45–21:45**

## O que fizemos

1. **Uma página para cada filme:** as páginas passaram para `src/pages/`; `/movies/3` com `useParams`, o título de cada cartão passou a `Link`, o botão Voltar com `useNavigate`.
2. **O `<title>` do React 19** em cada página (sai o `useDocumentTitle` da `HomePage`).
3. **Lazy loading:** `lazy()` e um `<Suspense>` à volta do `<Outlet />`; as páginas lazy em `src/pages/lazy-pages.js`.
4. **Formulários com o React 19:** a página "Adicionar filme" (`/movies/new`), com `<form action>`, `FormData`, um `POST` ao json-server e o `useActionState` (o erro e o "A gravar…").

## Depois da sessão (`git pull`)

- `mymovies/`, na raiz: o projeto como ficou na aula (tag `sessao-08`). Não há pacotes novos.
- `sessao-08/snippets/`: o código da sessão.
- `sessao-08/slides/`: os slides em PDF.
- No fim dos snippets: as **perguntas da aula** (o `<title>` e o SEO; rotas criadas a partir de um JSON do backend) e leituras sobre bibliotecas de formulários e validação (Zod).

## Para casa

- **Exercício 7.1 · A página dos favoritos** (`sessao-07/exercicio-7.1-pagina-dos-favoritos.md`), até 3.ª, 29/12.
- **Exercício 8.1 · A nota de um filme** (`exercicio-8.1-a-nota-de-um-filme.md`), até 3.ª, 29/12: um formulário na página do filme que muda a nota com `PATCH`. EXTRA: apagar o filme.
- **Exercício 8.2 · Um filme de cada vez** (`exercicio-8.2-um-filme-de-cada-vez.md`), até 3.ª, 29/12: um custom hook `useMovie(id)` que pede à API só um filme (`GET /movies/:id`).

## Para saber mais (leitura, não faz parte do curso)

- **Bibliotecas de formulários:** [React Hook Form](https://react-hook-form.com) (a mais usada), [TanStack Form](https://tanstack.com/form) (a mais recente) e [Formik](https://formik.org) (vê-se em projetos antigos). Usam-se quando um formulário cresce: muitos campos, validação campo a campo, mensagens enquanto se escreve.
- **Validação com [Zod](https://zod.dev):** descreve-se a forma dos dados uma vez (um *schema*) e o Zod verifica tudo; liga-se ao React Hook Form com o [`zodResolver`](https://github.com/react-hook-form/resolvers). É a ideia do Bean Validation do Spring (`@NotNull`, `@Size`), no frontend. Há um exemplo no fim dos snippets desta sessão.

## Na 3.ª feira, 29 dez (a última sessão)

- As soluções do 7.1, do 8.1 e do 8.2.
- Consolidar e fechar o curso.
