import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { RespuestaAuth, UsuarioSesion } from "../types/Producto";
import * as authServicio from "../servicios/authServicio";
import { borrarToken, guardarToken, leerToken } from "../servicios/api";
import { AuthContext } from "./AuthContext";
import type { ValorAuth } from "./AuthContext";

/* =========================================================
   Gestión de la sesión del usuario.

   Este componente envuelve a toda la aplicación y mantiene en un
   solo lugar quién inició sesión. Guarda el token y los datos del
   usuario en localStorage, que es lo que hace que la sesión
   sobreviva cuando se recarga la página o se cierra la pestaña.
   ========================================================= */

const CLAVE_USUARIO = "techmarket_usuario";

/** Lee del navegador los datos del usuario guardados en la visita anterior. */
function leerUsuarioGuardado(): UsuarioSesion | null {
  try {
    const texto = localStorage.getItem(CLAVE_USUARIO);
    return texto ? (JSON.parse(texto) as UsuarioSesion) : null;
  } catch {
    // Modo incógnito o almacenamiento bloqueado.
    return null;
  }
}

function guardarUsuario(usuario: UsuarioSesion): void {
  try {
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
  } catch {
    // La sesión durará solo lo que dure esta visita.
  }
}

function borrarUsuario(): void {
  try {
    localStorage.removeItem(CLAVE_USUARIO);
  } catch {
    // Nada que hacer.
  }
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  // Se parte con lo que haya quedado guardado, para que al recargar
  // la página el nombre del usuario aparezca de inmediato. Solo se
  // considera la sesión si además hay token: sin token no hay nada que
  // comprobar, así que tampoco se entra en estado de carga.
  const [usuario, setUsuario] = useState<UsuarioSesion | null>(() =>
    leerToken() ? leerUsuarioGuardado() : null,
  );
  const [cargando, setCargando] = useState(() => leerToken() !== null);

  /**
   * Al abrir la aplicación se comprueba contra el backend que el token
   * guardado siga siendo válido. Si venció o el usuario fue eliminado,
   * se cierra la sesión en silencio.
   */
  useEffect(() => {
    const token = leerToken();

    if (!token) {
      // Puede haber quedado un usuario guardado de una sesión cuyo token
      // ya desapareció. Se limpia para que no reaparezca más adelante.
      borrarUsuario();
      return;
    }

    let cancelado = false;

    authServicio
      .obtenerPerfil()
      .then(() => {
        // El token sigue vigente: se conserva la sesión y, de paso, se
        // pide uno nuevo para que la cuenta atrás de las ocho horas
        // vuelva a empezar. Si la renovación falla, no se toca nada: el
        // token actual todavía sirve.
        if (!cancelado) setCargando(false);
        return authServicio
          .renovarToken()
          .then((r) => {
            if (!cancelado) guardarToken(r.token);
          })
          .catch(() => undefined);
      })
      .catch(() => {
        if (!cancelado) {
          borrarToken();
          borrarUsuario();
          setUsuario(null);
          setCargando(false);
        }
      });

    // Si el componente se desmonta antes de que llegue la respuesta,
    // no se intenta actualizar un estado que ya no existe.
    return () => {
      cancelado = true;
    };
  }, []);

  /** Guarda en el navegador y en memoria lo que devolvió el backend. */
  const aplicarSesion = useCallback((respuesta: RespuestaAuth) => {
    const sesion: UsuarioSesion = {
      id: respuesta.id,
      nombre: respuesta.nombre,
      correo: respuesta.correo,
      rol: respuesta.rol,
    };

    guardarToken(respuesta.token);
    guardarUsuario(sesion);
    setUsuario(sesion);
  }, []);

  const iniciarSesion = useCallback(
    async (correo: string, password: string) => {
      const respuesta = await authServicio.iniciarSesion(correo, password);
      aplicarSesion(respuesta);
    },
    [aplicarSesion]
  );

  const registrar = useCallback(
    async (nombre: string, correo: string, password: string) => {
      const respuesta = await authServicio.registrarUsuario(nombre, correo, password);
      aplicarSesion(respuesta);
    },
    [aplicarSesion]
  );

  const cerrarSesion = useCallback(() => {
    borrarToken();
    borrarUsuario();
    setUsuario(null);
  }, []);

  // useMemo evita crear un objeto nuevo en cada render, que obligaría
  // a redibujar todos los componentes que consumen el contexto.
  const valor = useMemo<ValorAuth>(
    () => ({
      usuario,
      cargando,
      autenticado: usuario !== null,
      esAdmin: usuario?.rol === "ADMIN",
      iniciarSesion,
      registrar,
      cerrarSesion,
    }),
    [usuario, cargando, iniciarSesion, registrar, cerrarSesion]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
