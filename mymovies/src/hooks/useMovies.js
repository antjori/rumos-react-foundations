import { useEffect, useState } from "react";

export default function useMovies() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadMovies() {
      await new Promise((resolve) => setTimeout(resolve));

      try {
        //const res = await fetch("http://localhost:8081/movies");
        /*const res = await fetch("/api/movies", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });*/
        const res = await fetch("/api/movies");

        if (!res.ok) {
          throw new Error(
            `An error occurred while requesting movies ${res.status}`,
          );
        }
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovies();
  }, []);

  return {
    movies,
    isLoading,
    error,
  };
}
