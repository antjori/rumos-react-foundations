import { useActionState } from "react";
import { useNavigate } from "react-router";

export default function AddMoviePage() {
  const navigate = useNavigate();

  async function addMovie(prevState, formData) {
    const newMovie = {
      title: formData.get("title"),
      director: formData.get("director"),
      year: Number(formData.get("year")),
      rating: Number(formData.get("rating")),
    };

    try {
      const res = await fetch("http://localhost:3000/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMovie),
      });

      const created = await res.json();
      navigate(`/movies/${created.id}`);
      return {error: null}
    } catch (error) {
        return {error: `Nao Foi Possivel acrescentar o filme(${error.message}).`}
    }
  }

   const [state, formAction, isPending] = useActionState(addMovie, {error: null});

  return (
    <section>
      <title>Adicionar filme · My Movies</title>
      <h2 className="section-title">Adicionar filme</h2>

      <form className="movie-form" action={formAction}>
        <label>
          Título
          <input name="title" required />
        </label>
        {/*   <label htmlFor="title">Title</label>
          <input name="title" id="title" required /> */}
        <label>
          Realizador
          <input name="director" required />
        </label>
        <label>
          Ano
          <input name="year" type="number" min="1900" max="2030" required />
        </label>
        <label>
          Nota (0 a 10)
          <input
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            required
          />
        </label>

        <button type="submit" disabled={isPending}>
            {isPending ? "A Gravar..." : "Adicionar"}
        </button>
        {
           state.error && <p className="status error">{state.error}</p> 
        }
      </form>
    </section>
  );
}
