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
