import { Outlet } from "react-router";


export default function AboutPage() {
  return (
    <section>
      <title>Sobre · My Movies</title>
        <h2>About Page</h2>
        <p>React 19 REact Router</p>
        <Outlet />
    </section>
  )
}
