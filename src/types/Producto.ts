/* =========================================================
   Interfaces de TypeScript del proyecto.

   Desde la EP3 estos tipos describen exactamente lo que
   devuelve la API de Spring Boot, por eso las categorías y
   los estados van en mayúsculas: así los declara el backend.
   ========================================================= */

/** Categorías permitidas. Coincide con el enum Categoria del backend. */
export type Categoria = "NOTEBOOKS" | "SMARTPHONES" | "GAMING" | "ACCESORIOS";

/** Estado comercial. Coincide con el enum EstadoProducto del backend. */
export type EstadoProducto = "DISPONIBLE" | "ULTIMAS_UNIDADES" | "AGOTADO";

/** Roles del sistema. Coincide con el enum Rol del backend. */
export type Rol = "CLIENTE" | "ADMIN";

/** Un producto tal como lo entrega GET /api/productos */
export interface Producto {
  id: number;
  titulo: string;
  descripcion: string;
  precio: number;
  precioAnterior?: number | null;  // puede venir nulo: no todo está en oferta
  categoria: Categoria;
  marca: string;
  anio: number;
  imagen: string;
  estado: EstadoProducto;
  stock: number;
  specs: string[];
}

/** Lo que se envía al crear o actualizar un producto (sin id). */
export type ProductoFormulario = Omit<Producto, "id" | "estado">;

/** Respuesta de POST /api/auth/login y /api/auth/registro */
export interface RespuestaAuth {
  token: string;
  tipo: string;
  id: number;
  nombre: string;
  correo: string;
  rol: Rol;
  expiraEn: number;
}

/** Datos de la sesión que el frontend guarda y comparte. */
export interface UsuarioSesion {
  id: number;
  nombre: string;
  correo: string;
  rol: Rol;
}

/** Una consulta del formulario de contacto. */
export interface Contacto {
  id: number;
  nombreCompleto: string;
  correo: string;
  mensaje: string;
  estado: "PENDIENTE" | "ATENDIDO";
  fechaCreacion: string;
}

/* ---------------------------------------------------------
   Datos de los formularios y sus errores
   --------------------------------------------------------- */

export interface DatosRegistro {
  nombre: string;
  correo: string;
  telefono: string;
  password: string;
  password2: string;
  terminos: boolean;
}

export interface DatosLogin {
  correo: string;
  password: string;
}

export type ErroresRegistro = Partial<Record<keyof DatosRegistro, string>>;
export type ErroresLogin = Partial<Record<keyof DatosLogin, string>>;

/* ---------------------------------------------------------
   Nombres legibles para mostrar en pantalla
   --------------------------------------------------------- */

export const NOMBRE_CATEGORIA: Record<Categoria, string> = {
  NOTEBOOKS: "Notebooks",
  SMARTPHONES: "Smartphones",
  GAMING: "Gaming",
  ACCESORIOS: "Accesorios",
};

export const CATEGORIAS: Categoria[] = [
  "NOTEBOOKS",
  "SMARTPHONES",
  "GAMING",
  "ACCESORIOS",
];
