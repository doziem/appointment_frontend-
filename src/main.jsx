import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { MainContext } from "./context/MainContext.jsx";
import { AuthProvider } from "./context/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MainContext>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MainContext>
    </BrowserRouter>
  </StrictMode>,
);
