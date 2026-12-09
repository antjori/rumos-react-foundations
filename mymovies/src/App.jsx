
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieCard from './components/MovieCard';

import db from '../db.json';
import MovieList from './components/MovieList';
import { useState } from 'react';
import SearchBar from './components/SearchBar';

function App() {

  const [query, setQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState([])

  function toggleFavorite(id){
    setFavoriteIds(
      favoriteIds.includes(id)
        ? favoriteIds.filter( favId => favId !== id)
        : [...favoriteIds, id]
    )
  }

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = db.movies.filter( m => m.title.toLowerCase().includes(text));


  const movies = visibleMovies
  const bestMovies = visibleMovies.filter( m => m.rating >= 9);
  const thisCentury = visibleMovies.filter( m => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter( m => m.year >= 2026);

  return (
    <>
      <main className="app">
        <button onClick={()=>setQuery('dark')}>dark</button>
        <Header favoriteCount={favoriteIds.length} />
        <SearchBar query={query} onQueryChange={setQuery} />
        <MovieList title='Os Melhores' movies={bestMovies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
        <MovieList title='Deste Século' movies={thisCentury} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <MovieList title='Do Futuro' movies={fromTheFuture} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <MovieList title='Todos Os Filmes' movies={movies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
      </main>
      <Footer />
    </>
  )
}

export default App
