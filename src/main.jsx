import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { MainProvider } from "./context/MainContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MainProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MainProvider>
    </BrowserRouter>
  </StrictMode>,
);
