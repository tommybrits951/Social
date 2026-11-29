import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import SocialProvider from "./context/SocialProvider.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SocialProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SocialProvider>
  </StrictMode>,
);
