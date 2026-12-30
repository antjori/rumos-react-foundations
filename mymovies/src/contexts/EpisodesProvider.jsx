import useLocalStorage from "../hooks/useLocalStorage";
import { EpisodesContext } from "./episodes-context";

export default function EpisodesProvider({ children }) {
  const [episodesCounter, setEpisodesCounter] = useLocalStorage(
    "episodesCounter",
    [],
  );

  function includesSeries(prev, id) {
    return prev.some((elem) => elem.id === id);
  }

  function incrementEpisode(id) {
    setEpisodesCounter((prev) =>
      prev.length === 0
        ? [{ id, counter: 1 }]
        : includesSeries(prev, id)
          ? [
              ...prev.map((ec) =>
                ec.id === id ? { ...ec, counter: ec.counter + 1 } : ec,
              ),
            ]
          : [{ id, counter: 1 }, ...prev],
    );
  }

  return (
    <EpisodesContext value={{ episodesCounter, incrementEpisode }}>
      {children}
    </EpisodesContext>
  );
}
