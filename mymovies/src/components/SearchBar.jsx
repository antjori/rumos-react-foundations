export default function SearchBar({query, onQueryChange}) {

  return (
    <div className="search">
      <input
        type="search"
        placeholder="pesquisar por titulo"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  );
}
