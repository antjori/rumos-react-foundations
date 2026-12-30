import { use } from "react";
import { EpisodesContext } from "../contexts/episodes-context";

export default function SeriesCard({ series }) {
  const { id, title, year, episodes, rating } = series;

  const { episodesCounter, incrementEpisode } = use(EpisodesContext);

  const counter = episodesCounter.find((ec) => ec.id === id)?.counter;
  const isFinished = counter === episodes;

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <p className="subtitle">
        {isFinished
          ? "Terminada 🎉"
          : `${counter ?? 0} de ${episodes} episódios`}
      </p>
      <button
        className="theme-toggle"
        onClick={() => incrementEpisode(id)}
        disabled={isFinished}
      >
        + 1 episódio
      </button>
    </article>
  );
}
