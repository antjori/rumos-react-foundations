import useWindowSize from "../hooks/useWindowSize";

export default function WindowSize() {
  const {width, height} = useWindowSize();

  return (
    <p>
      {width} / {height}
    </p>
  );
}
