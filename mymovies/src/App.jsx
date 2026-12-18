import { Outlet } from "react-router";
import { Footer } from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <>
      <main className="app">
        <Header />
        <Outlet />
        <Footer />
      </main>
    </>
  );
}

export default App;
