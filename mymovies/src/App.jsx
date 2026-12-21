import { Suspense } from "react";
import { Outlet } from "react-router";
import { Footer } from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <>
      <main className="app">
        <Header />
        <Suspense fallback={<p className="status">A carregar a página...</p>}>
          <Outlet />
        </Suspense>
        <Footer />
      </main>
    </>
  );
}

export default App;
