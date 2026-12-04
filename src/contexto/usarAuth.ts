import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import type { ValorAuth } from "./AuthContext";

/**
 * Hook propio para leer la sesión desde cualquier componente.
 *
 * Evita repetir useContext(AuthContext) y avisa con un error claro
 * si alguien lo usa fuera del AuthProvider.
 */
export function usarAuth(): ValorAuth {
  const contexto = useContext(AuthContext);

  if (contexto === undefined) {
    throw new Error("usarAuth debe usarse dentro de un AuthProvider");
  }

  return contexto;
}
