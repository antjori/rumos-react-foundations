import db from '../../db.json';

// const movie = db.movies[0];

export default function MovieCard({movie}) {
// export default function MovieCard({movie: {title, director, rating, year}}) {

    const {title, director, rating, year } = movie;

    return (
        <article className='card'>
            <h2>{title}</h2>
            <p className='subtitle'>{director}</p>
            <p className='details'>{year}</p>
            {
            // <span className='subtitle'>{rating}</span>
            }
            <span className={`badge ${rating >= 8 ? 'high' : 'normal'}`}>
                ⭐️ {rating?.toFixed(1) ?? 'Sem Rating'}
            </span>
        </article>
    )
}