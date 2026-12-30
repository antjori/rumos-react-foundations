// import { use } from "react";
// import { EpisodesContext } from "../contexts/episodes-context";
import useLocalStorage from "../hooks/useLocalStorage";

export default function SeriesCard({ series }) {
  const { id, title, year, episodes, rating } = series;

  /*const { episodesCounter, incrementEpisode } = use(EpisodesContext);

  const counter = episodesCounter.find((ec) => ec.id === id)?.counter;
  const isFinished = counter === episodes;*/

  const [episodeCounter, setEpisodeCounter] = useLocalStorage(`${id}-episode-counter`, 0);
  const isFinished = episodeCounter === episodes;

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
          : `${episodeCounter} de ${episodes} episódios`}
      </p>
      <button
        className="theme-toggle"
        onClick={() => setEpisodeCounter(episodeCounter + 1)}
        disabled={isFinished}
      >
        + 1 episódio
      </button>
    </article>
  );
}
