import SeriesCard from "../components/SeriesCard";
import useSeries from "../hooks/useSeries";

export default function SeriesPage() {
  const { series, isLoading, error } = useSeries();

  function renderSeries() {
    if (isLoading) {
      return <p className="status">A carregar as séries...</p>;
    }

    if (error) {
      return (
        <p className="status error">
          Não foi possível carregar as séries ({error}).
        </p>
      );
    }

    return series.map((s) => <SeriesCard key={s.id} series={s} />);
  }

  return <section className="grid">{renderSeries()}</section>;
}
