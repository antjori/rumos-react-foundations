import { useEffect, useState } from "react";

export default function useSeries() {
  const [series, setSeries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSeries() {
      try {
        const res = await fetch("http://localhost:3000/series");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        setSeries(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadSeries();
  }, []);

  return { series, isLoading, error };
}
