import type { RespuestaAuth } from "../types/Producto";
import { peticion } from "./api";

/* =========================================================
   Registro, inicio de sesión y comprobación del token.
   ========================================================= */

/** POST /api/auth/login */
export function iniciarSesion(
  correo: string,
  password: string
): Promise<RespuestaAuth> {
  return peticion<RespuestaAuth>("/auth/login", {
    metodo: "POST",
    cuerpo: { correo, password },
  });
}

/** POST /api/auth/registro — crea la cuenta y devuelve el token. */
export function registrarUsuario(
  nombre: string,
  correo: string,
  password: string
): Promise<RespuestaAuth> {
  return peticion<RespuestaAuth>("/auth/registro", {
    metodo: "POST",
    cuerpo: { nombre, correo, password },
  });
}

/**
 * GET /api/auth/perfil
 *
 * Sirve para comprobar, al abrir la página, que el token guardado
 * en el navegador sigue siendo válido y no venció.
 */
export function obtenerPerfil(): Promise<{ correo: string; roles: string[] }> {
  return peticion<{ correo: string; roles: string[] }>("/auth/perfil", {
    conToken: true,
  });
}

/**
 * POST /api/auth/renovar
 *
 * Pide un token nuevo presentando el que está vigente, sin volver a
 * escribir la contraseña. Así una sesión en uso no se corta de golpe
 * al cumplirse las ocho horas de vigencia del token.
 */
export function renovarToken(): Promise<RespuestaAuth> {
  return peticion<RespuestaAuth>("/auth/renovar", {
    metodo: "POST",
    conToken: true,
  });
}
