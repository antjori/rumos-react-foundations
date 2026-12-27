import { useActionState } from "react";

export default function RatingForm({ movie }) {
  async function saveRating(prevState, formData) {
    const rating = Number(formData.get("rating"));

    try {
      const res = await fetch(`http://localhost:3000/movies/${movie.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating }),
      });

      const updated = await res.json();
      return { rating, error: null };
    } catch (error) {
      return { ...prevState, error: "Não foi possível gravar a nota." };
    }
  }

  const [state, formAction, isPending] = useActionState(saveRating, {
    rating: movie.rating,
    error: null,
  });

  return (
    <>
      <span className={`badge ${state.rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {state.rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <form className="movie-form" action={formAction}>
        <label htmlFor="rating">A minha nota (0 a 10)</label>
        <input
          name="rating"
          type="number"
          min="0"
          max="10"
          step="0.1"
          defaultValue={state.rating}
        />
        <button type="submit" disabled={isPending}>
          {isPending ? "A gravar..." : "Guardar a nota"}
        </button>
        {state.error && <p className="status error">{state.error}</p>}
      </form>
    </>
  );
}
