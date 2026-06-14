import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import Editor from "./components/editor/Editor.tsx";
import { GameManagerContext } from "./context/GameManagerContext.tsx";
import GameManager from "./lib/GameManager.ts";
import Dominios from "./components/dominios/Dominios.tsx";
const gameManager = new GameManager();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GameManagerContext.Provider value={gameManager}>
      <BrowserRouter>
        <Routes>
          <Route index element={<App />} />
          <Route path="editor" element={<Editor />} />
          <Route path="dominios" element={<Dominios />} />
        </Routes>
      </BrowserRouter>
    </GameManagerContext.Provider>
  </StrictMode>
);
