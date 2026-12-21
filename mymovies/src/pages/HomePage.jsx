
import { use, useState } from "react";
import MovieList from "../components/MovieList";
import SearchBar from "../components/SearchBar";
import useMovies from "../hooks/useMovies";
/* import useDocumentTitle from "../hooks/useDocumentTitle"; */
import { FavoritesContext } from "../contexts/favorites-context";

export default function HomePage() {
 const { movies, isLoading, error } = useMovies();
   const [query, setQuery] = useState("");
 
   const {favoriteIds} = use(FavoritesContext);
 
   /* useDocumentTitle(`My Movies (${favoriteIds.length} 💚)`); */
 
   // derived state
   const text = query.trim().toLowerCase();
   const visibleMovies = movies.filter((m) =>
     m.title.toLowerCase().includes(text),
   );
 
   const bestMovies = visibleMovies.filter((m) => m.rating >= 9);
   const thisCentury = visibleMovies.filter((m) => m.year >= 2000);
   const fromTheFuture = visibleMovies.filter((m) => m.year >= 2026);
 
   function renderContent() {
     if (isLoading) {
       return <p className="status">A carregar os filmes…</p>;
     }
     if (error) {
       return (
         <p className="status error">
           Não foi possível carregar os filmes ({error}).
         </p>
       );
     }
     return (
       <>
         <MovieList title="Os Melhores" movies={bestMovies} />
         <MovieList title="Deste Século" movies={thisCentury} />
         <MovieList title="Do Futuro" movies={fromTheFuture}/>
         <MovieList title="Todos Os Filmes" movies={visibleMovies}/>
       </>
     );
   }
 
   return (
     <>
         <title>{`My Movies (${favoriteIds.length} 💚)`}</title>
         <SearchBar query={query} onQueryChange={setQuery} />
         {renderContent()}
     </>
   );
}
