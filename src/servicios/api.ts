/* =========================================================
   Capa de acceso a la API.

   Todas las llamadas al backend pasan por acá. Concentrarlas en
   un solo archivo evita repetir la dirección del servidor y el
   manejo de errores en cada componente.

   Se usa fetch, que viene incluido en el navegador: no hace falta
   instalar ninguna librería adicional.
   ========================================================= */

/** Dirección del backend. Se puede cambiar en el archivo .env */
export const URL_API =
  import.meta.env.VITE_API_URL ?? "http://localhost:8082/api";

const CLAVE_TOKEN = "techmarket_token";

/* ---------------------------------------------------------
   Guardado del token en el navegador

   localStorage conserva el dato aunque se cierre la pestaña,
   que es lo que permite que la sesión sobreviva a una recarga.
   Se envuelve en try/catch porque en modo incógnito puede fallar.
   --------------------------------------------------------- */

export function guardarToken(token: string): void {
  try {
    localStorage.setItem(CLAVE_TOKEN, token);
  } catch {
    // Sin almacenamiento disponible la sesión dura solo esta visita.
  }
}

export function leerToken(): string | null {
  try {
    return localStorage.getItem(CLAVE_TOKEN);
  } catch {
    return null;
  }
}

export function borrarToken(): void {
  try {
    localStorage.removeItem(CLAVE_TOKEN);
  } catch {
    // Nada que hacer: igual se limpia el estado en memoria.
  }
}

/* ---------------------------------------------------------
   Error propio, para distinguir un fallo del servidor de
   un problema de red
   --------------------------------------------------------- */

export class ErrorApi extends Error {
  estado: number;
  campos?: Record<string, string>;

  constructor(mensaje: string, estado: number, campos?: Record<string, string>) {
    super(mensaje);
    this.name = "ErrorApi";
    this.estado = estado;
    this.campos = campos;
  }
}

/* ---------------------------------------------------------
   Función base que usan todos los servicios
   --------------------------------------------------------- */

interface OpcionesPeticion {
  metodo?: "GET" | "POST" | "PUT" | "DELETE";
  cuerpo?: unknown;
  conToken?: boolean;
}

export async function peticion<T>(
  ruta: string,
  opciones: OpcionesPeticion = {}
): Promise<T> {
  const { metodo = "GET", cuerpo, conToken = false } = opciones;

  const cabeceras: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Si la ruta está protegida, se adjunta el token en la cabecera
  // Authorization con el formato que espera Spring Security.
  if (conToken) {
    const token = leerToken();
    if (token) {
      cabeceras["Authorization"] = `Bearer ${token}`;
    }
  }

  let respuesta: Response;

  try {
    respuesta = await fetch(`${URL_API}${ruta}`, {
      method: metodo,
      headers: cabeceras,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    });
  } catch {
    // fetch solo falla así cuando no hay red o el servidor está apagado.
    throw new ErrorApi(
      "No se pudo conectar con el servidor. Comprueba que el backend esté corriendo en " +
        URL_API,
      0
    );
  }

  // 204 No Content: la operación salió bien pero no devuelve datos.
  if (respuesta.status === 204) {
    return undefined as T;
  }

  const texto = await respuesta.text();
  const datos = texto ? JSON.parse(texto) : null;

  if (!respuesta.ok) {
    const mensaje =
      datos?.mensaje ??
      datos?.error ??
      `Error ${respuesta.status} al llamar a ${ruta}`;
    throw new ErrorApi(mensaje, respuesta.status, datos?.campos);
  }

  return datos as T;
}
