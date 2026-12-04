import MovieCard from "./MovieCard";

export default function MovieList({title, movies, sortByRating=false}) {
    const size = movies.length;
    console.log(sortByRating);
    const sortedMovies = movies.toSorted((a, b) => b.rating - a.rating);

    return (
        <section>
            <h2 className="section-title">
                {title} <small>({size})</small>
            </h2>
            { size == 0 ? 
            <p className="empty">Nenhum filme</p> :
                <div className="grid">
                    {sortedMovies.map(m => (<MovieCard key={m.id} movie={m}/>))}
                </div>
            }
        </section>
    )
}