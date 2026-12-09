



export default function Header({favoriteCount}){

    return (
        <header className="header">
            <h1> 🎬 My Movies</h1>
            <p>A minha Componente de React</p>
            <p> 💚  {favoriteCount} favoritos </p>
        </header>
    )
}