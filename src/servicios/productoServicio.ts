import type { Categoria, Producto, ProductoFormulario } from "../types/Producto";
import { peticion } from "./api";

/* =========================================================
   Operaciones sobre el catálogo.

   Las consultas son públicas. Crear, actualizar y eliminar
   envían el token, porque el backend exige rol ADMIN.
   ========================================================= */

/** GET /api/productos — devuelve el catálogo completo. */
export function listarProductos(): Promise<Producto[]> {
  return peticion<Producto[]>("/productos");
}

/** GET /api/productos?categoria=GAMING — filtra en el servidor. */
export function listarPorCategoria(categoria: Categoria): Promise<Producto[]> {
  return peticion<Producto[]>(`/productos?categoria=${categoria}`);
}

/** GET /api/productos/{id} — detalle de un producto. */
export function obtenerProducto(id: number): Promise<Producto> {
  return peticion<Producto>(`/productos/${id}`);
}

/** POST /api/productos — solo ADMIN. */
export function crearProducto(datos: ProductoFormulario): Promise<Producto> {
  return peticion<Producto>("/productos", {
    metodo: "POST",
    cuerpo: datos,
    conToken: true,
  });
}

/** PUT /api/productos/{id} — solo ADMIN. */
export function actualizarProducto(
  id: number,
  datos: ProductoFormulario
): Promise<Producto> {
  return peticion<Producto>(`/productos/${id}`, {
    metodo: "PUT",
    cuerpo: datos,
    conToken: true,
  });
}

/** DELETE /api/productos/{id} — solo ADMIN. */
export function eliminarProducto(id: number): Promise<void> {
  return peticion<void>(`/productos/${id}`, {
    metodo: "DELETE",
    conToken: true,
  });
}
