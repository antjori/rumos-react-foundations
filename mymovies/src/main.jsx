import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import FavoritesProvider from "./contexts/FavoritesProvider.jsx";
import ThemeProvider from "./contexts/ThemeProvider.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import { AddMoviePage, MovieDetailsPage } from "./pages/lazy-pages.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} >
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} >
                <Route path="xpto" element={<p>XPTO</p>} />
              </Route>
              <Route path="movies/:id" element={<MovieDetailsPage />} />
              <Route path="movies/new" element={<AddMoviePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  </StrictMode>,
);
