import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App";
import EpisodesProvider from "./contexts/EpisodesProvider.jsx";
import FavoritesProvider from "./contexts/FavoritesProvider.jsx";
import ThemeProvider from "./contexts/ThemeProvider.jsx";
import "./index.css";
import AboutPage from "./pages/AboutPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import {
  AddMoviePage,
  FavoritesPage,
  MovieDetailsPage,
} from "./pages/lazy-pages.js";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import SeriesPage from "./pages/SeriesPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <EpisodesProvider>
      <ThemeProvider>
        <FavoritesProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<App />}>
                <Route index element={<HomePage />} />
                <Route path="series" element={<SeriesPage />} />
                <Route path="about" element={<AboutPage />}>
                  <Route path="xpto" element={<p>XPTO</p>} />
                </Route>
                <Route path="favorites" element={<FavoritesPage />} />
                <Route path="movies/:id" element={<MovieDetailsPage />} />
                <Route path="movies/new" element={<AddMoviePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </FavoritesProvider>
      </ThemeProvider>
    </EpisodesProvider>
  </StrictMode>,
);
