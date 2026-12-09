



export default function Header( {favoriteCount}){

    return (
        <header className="header">
            <h1> 🎬 My Movies</h1>
            {favoriteCount > 0 ? (
                <p className="details">❤️ {favoriteCount} favoritos</p>
            ) : (
                <div></div>
            )}
            <p>A minha Componente de React</p>
        </header>
    )
}