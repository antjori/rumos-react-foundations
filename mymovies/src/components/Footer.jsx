import { useTheme } from "../contexts/theme-context";
import useWindowSize from "../hooks/useWindowSize";

const course = {
  name: "React Foundations",
  provider: "Rumos",
  sessions: 9,
};

export const Footer = () => {
  const { width, height } = useWindowSize();

  const { name, provider, sessions } = course;
  const description = `${name} • ${provider} • ${sessions} sessões`;

  const { theme, toggleTheme } = useTheme();

  return (
    <section>
      <p>
        Width: {width} / {height}
      </p>
      <footer className="footer">{description}</footer>
      <button className="footer-toggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Escuro" : "☀️ Claro"}
      </button>
    </section>
  );
};
