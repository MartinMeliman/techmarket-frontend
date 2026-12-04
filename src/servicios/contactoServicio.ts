import type { Contacto } from "../types/Producto";
import { peticion } from "./api";

/* =========================================================
   Consultas del formulario de contacto.
   Enviar es público; leerlas y administrarlas exige rol ADMIN.
   ========================================================= */

/** POST /api/contactos — público. */
export function enviarConsulta(datos: {
  nombreCompleto: string;
  correo: string;
  mensaje: string;
}): Promise<Contacto> {
  return peticion<Contacto>("/contactos", {
    metodo: "POST",
    cuerpo: datos,
  });
}

/** GET /api/contactos — solo ADMIN. */
export function listarConsultas(): Promise<Contacto[]> {
  return peticion<Contacto[]>("/contactos", { conToken: true });
}

/** PUT /api/contactos/{id}/atender — solo ADMIN. */
export function atenderConsulta(id: number): Promise<Contacto> {
  return peticion<Contacto>(`/contactos/${id}/atender`, {
    metodo: "PUT",
    conToken: true,
  });
}

/** DELETE /api/contactos/{id} — solo ADMIN. */
export function eliminarConsulta(id: number): Promise<void> {
  return peticion<void>(`/contactos/${id}`, {
    metodo: "DELETE",
    conToken: true,
  });
}
