import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import FavoritesProvider from "./contexts/FavoritesProvider.jsx";
import ThemeProvider from "./contexts/ThemeProvider.jsx";
import "./index.css";

import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./components/Homepage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<HomePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  </StrictMode>,
);
