# Sessão 4 · State, formulários e effects

**React Foundations · Rumos · 4.ª, 9 dez 2026 · 18:45–21:45**

Objetivos da sessão:

1. Dar memória a um componente com **`useState`** e reagir a eventos (`onClick`): o botão de favorito.
2. Escrever um **input controlado**: a pesquisa por título.
3. Partilhar state entre componentes com **lifting state up**: o state vive no pai comum, desce por props e sobe por funções.
4. Sincronizar o componente com o que está fora do React com **`useEffect`**: o título da página, os favoritos guardados no `localStorage` e um event listener do `window`, com a sua **cleanup function**.

---

## Antes da sessão

1. `git pull` na pasta do repositório.
2. Copiar a pasta `sessao-04` para a vossa `react-trabalho` (ao lado da `sessao-03`).
3. **O `index.css` novo:** `sessao-04/ficheiros-mymovies/index.css` traz, no fim, os estilos da pesquisa e do rodapé (o tamanho da janela).
   - Se não acrescentaram nada ao vosso `index.css`, copiem-no por cima do vosso:

     ```bash
     cd ~/Documents/react-trabalho
     cp sessao-04/ficheiros-mymovies/index.css mymovies/src/index.css
     ```

   - Se acrescentaram (por exemplo, o `.stats` do exercício 3.2), colem só o bloco `/* Sessão 4 … */` no fim do vosso.
4. Confirmar que o `mymovies` arranca (`npm run dev`) e mostra as listas.

**Não arranca?** Usem o do repositório: copiem `rumos-react-foundations/mymovies` para a vossa `react-trabalho/` e, lá dentro, `npm install` e `npm run dev`.

---

## O que fazemos

| Parte | Tema | Onde |
|---|---|---|
| 0 | Correção do exercício 3.2 (números e realizadores) | `src/components/MovieStats.jsx`, `src/App.jsx` |
| 1 | State e eventos: hooks, `useState`, `onClick`, o botão de favorito | `src/components/MovieCard.jsx` |
| 2 | Input controlado e lifting state up: a pesquisa por título e o `SearchBar` | `src/App.jsx`, `src/components/SearchBar.jsx` |
| 3 | Exercício 4.1, na aula: os favoritos partilhados | [`exercicio-4.1-favoritos-partilhados.md`](exercicio-4.1-favoritos-partilhados.md) |
| 4 | Side effects e `useEffect`: o título da página, os favoritos no `localStorage` e o tamanho da janela (cleanup) | `src/App.jsx`, `src/components/Footer.jsx`, `src/components/WindowSize.jsx` |
| 5 | Exercício 4.2, para casa: a minha nota | [`exercicio-4.2-a-minha-nota.md`](exercicio-4.2-a-minha-nota.md) |

`ficheiros-mymovies/index.css` — o `index.css` com os estilos novos.
