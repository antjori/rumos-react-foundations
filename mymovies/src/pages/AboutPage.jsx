import { Outlet } from "react-router";
import SeriesCard from "../components/SeriesCard";

const series = { id: "1", title: "The Queen's Gambit", year: 2020, episodes: 7, rating: 8.5 };

export default function AboutPage() {
  return (
    <section>
      <title>Sobre · My Movies</title>
        <h2>About Page</h2>
        <p>React 19 React Router</p>
        <Outlet />
        <SeriesCard key={series.id} series={series}/>
    </section>
  )
}
