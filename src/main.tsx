import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// Bootstrap: primero los estilos, después el JavaScript que hace
// funcionar el menú desplegable y el acordeón de preguntas.
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "./index.css";
import App from "./App";
import AuthProvider from "./contexto/AuthProvider";

/*
 * BrowserRouter debe envolver a App para que las rutas funcionen.
 * AuthProvider va dentro, porque usa useNavigate y necesita estar
 * bajo el enrutador, y envuelve a App para que cualquier componente
 * pueda consultar quién inició sesión.
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
