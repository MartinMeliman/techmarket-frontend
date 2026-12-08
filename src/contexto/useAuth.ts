import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import type { ValorAuth } from "./AuthContext";

/**
 * Hook propio para leer la sesión desde cualquier componente.
 *
 * El nombre empieza por «use» porque React lo exige: es la marca por
 * la que React y las herramientas de análisis reconocen un hook y
 * comprueban que se respeten sus reglas.
 *
 * Evita repetir useContext(AuthContext) y avisa con un error claro
 * si alguien lo usa fuera del AuthProvider.
 */
export function useAuth(): ValorAuth {
  const contexto = useContext(AuthContext);

  if (contexto === undefined) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }

  return contexto;
}
