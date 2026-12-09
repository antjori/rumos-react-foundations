export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search">
      <input
        type="search"
        placeholder="Pesquisar por título"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  );
}
