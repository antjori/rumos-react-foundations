import { useActionState } from "react";
import { useNavigate } from "react-router";

export default function AddMoviePage() {
  const navigate = useNavigate();

  async function addMovie(formData) {
    const newMovie = {
      title: formData.get("title"),
      director: formData.get("director"),
      year: Number(formData.get("year")),
      rating: Number(formData.get("rating")),
    };

    const res = await fetch("http://localhost:3000/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMovie),
    });

    const created = await res.json();

    navigate(`/movies/${created.id}`);
  }

  async function addMovieEnhanced(prevState, formData) {
    const newMovie = {
      title: formData.get("title"),
      director: formData.get("director"),
      year: Number(formData.get("year")),
      rating: Number(formData.get("rating")),
    };

    try {
      const res = await fetch("http://localhost:3000/movies", {
        method: "POST",
        headers: { "Content-Type:": "application/json" },
        body: JSON.stringify(newMovie),
      });

      const created = await res.json();

      navigate(`/movies/${created.id}`);

      return { error: null }
    } catch (error) {
      return {
        error: `Ocorreu um erro a adicionar o filme: ${error.message}.`,
      }
    }
  }

  const [state, formAction, isPending] = useActionState(addMovieEnhanced, {
    error: null,
  });

  return (
    <section>
      <title>Adicionar filme · My Movies</title>
      <h2 className="section-title">Adicionar filme</h2>

      <form className="movie-form" action={addMovie}>
        <label htmlFor="title">Título</label>
        <input name="title" id="title" required />
        <label htmlFor="director">Realizador</label>
        <input name="director" id="director" required />
        <label htmlFor="year">Ano</label>
        <input
          name="year"
          id="year"
          type="number"
          min="1900"
          max="2030"
          required
        />
        <label htmlFor="rating">Nota (0 a 10)</label>
        <input
          name="rating"
          id="rating"
          type="number"
          min="0"
          max="10"
          step="0.1"
          required
        />

        <button type="submit" disabled={isPending}>
          {isPending ? "A gravar..." : "Adicionar"}
        </button>
      </form>
    </section>
  );
}
