import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { usarAuth } from "../../contexto/usarAuth";

/* =========================================================
   ORGANISMO: RutaProtegida
   Envuelve a una página y decide si se puede mostrar.

   Sin sesión iniciada manda al login. Con sesión pero sin el rol
   exigido muestra un aviso de acceso denegado.

   Esto es una protección de la interfaz, no de los datos: quien
   realmente impide el acceso es el backend, que revisa el token
   en cada petición. Acá solo se evita mostrar pantallas inútiles.
   ========================================================= */

interface RutaProtegidaProps {
  children: ReactNode;
  soloAdmin?: boolean;
}

export default function RutaProtegida({
  children,
  soloAdmin = false,
}: RutaProtegidaProps) {
  const { autenticado, esAdmin, cargando } = usarAuth();
  const ubicacion = useLocation();

  // Mientras se comprueba el token guardado no se decide nada,
  // o se vería un parpadeo hacia el login en cada recarga.
  if (cargando) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Comprobando la sesión…</span>
        </div>
      </div>
    );
  }

  if (!autenticado) {
    // Se recuerda a dónde quería entrar, para volver ahí tras el login.
    return <Navigate to="/login" state={{ desde: ubicacion.pathname }} replace />;
  }

  if (soloAdmin && !esAdmin) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          <h1 className="h5">Acceso restringido</h1>
          <p className="mb-0">
            Esta sección es solo para administradores. Tu cuenta tiene rol de
            cliente.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
