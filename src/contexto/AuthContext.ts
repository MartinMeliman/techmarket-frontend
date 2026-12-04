import { createContext } from "react";
import type { UsuarioSesion } from "../types/Producto";

/* =========================================================
   Definición del contexto de sesión.

   Un contexto de React permite compartir datos con todos los
   componentes del árbol sin pasarlos por props nivel por nivel.
   Acá se comparte quién inició sesión, porque lo necesitan el
   Navbar, las rutas protegidas y varias páginas a la vez.
   ========================================================= */

export interface ValorAuth {
  usuario: UsuarioSesion | null;
  cargando: boolean;
  esAdmin: boolean;
  autenticado: boolean;
  iniciarSesion: (correo: string, password: string) => Promise<void>;
  registrar: (nombre: string, correo: string, password: string) => Promise<void>;
  cerrarSesion: () => void;
}

export const AuthContext = createContext<ValorAuth | undefined>(undefined);
