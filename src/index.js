import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

// Import CSS
import "./styles/navbar.css";
import "./styles/home.css";
import "./styles/characters.css";
import "./styles/episodes.css";
import "./styles/aliveDead.css";
import "./styles/CharacterCard.css";
import "./styles/characters.css";
import "./styles/CharacterModal.css";
import "./styles/EpisodeCard.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
