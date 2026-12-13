import { useEffect, useState } from "react";
import type { Producto, ProductoFormulario } from "../types/Producto";
import { NOMBRE_CATEGORIA } from "../types/Producto";
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  listarProductos,
} from "../servicios/productoServicio";
import { ErrorApi } from "../servicios/api";
import { formatearPeso } from "../utilidades/formato";
import Etiqueta from "../componentes/atomos/Etiqueta";
import Boton from "../componentes/atomos/Boton";
import FormularioProducto from "../componentes/organismos/FormularioProducto";

/* =========================================================
   PÁGINA: AdminProductos

   Panel de administración del catálogo. Es la pantalla donde se
   ven las cuatro operaciones del CRUD funcionando contra la API:
   listar, crear, actualizar y eliminar.

   Solo es accesible con rol ADMIN. La ruta está envuelta en
   RutaProtegida y, además, el backend rechaza las peticiones de
   escritura que no traigan un token de administrador.
   ========================================================= */

export default function AdminProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const [mostrandoFormulario, setMostrandoFormulario] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Producto | null>(null);
  const [guardando, setGuardando] = useState(false);

  /** Vuelve a pedir el catálogo al backend. */
  async function cargar() {
    setCargando(true);
    try {
      const datos = await listarProductos();
      setProductos(datos);
      setError("");
    } catch (e) {
      setError(e instanceof ErrorApi ? e.message : "No se pudo cargar el catálogo.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  /** Crea o actualiza, según haya o no un producto en edición. */
  async function guardar(datos: ProductoFormulario) {
    setGuardando(true);
    setError("");

    try {
      if (enEdicion) {
        await actualizarProducto(enEdicion.id, datos);
        setAviso(`"${datos.titulo}" se actualizó correctamente.`);
      } else {
        await crearProducto(datos);
        setAviso(`"${datos.titulo}" se agregó al catálogo.`);
      }

      cerrarFormulario();
      // Se recarga la lista para mostrar el estado que calculó el backend.
      await cargar();
    } catch (e) {
      setError(e instanceof ErrorApi ? e.message : "No se pudo guardar el producto.");
    } finally {
      setGuardando(false);
    }
  }

  async function borrar(producto: Producto) {
    const confirmado = window.confirm(
      `¿Eliminar "${producto.titulo}" del catálogo? Esta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    setError("");

    try {
      await eliminarProducto(producto.id);
      setAviso(`"${producto.titulo}" se eliminó del catálogo.`);
      await cargar();
    } catch (e) {
      setError(e instanceof ErrorApi ? e.message : "No se pudo eliminar el producto.");
    }
  }

  function abrirNuevo() {
    setEnEdicion(null);
    setMostrandoFormulario(true);
    setAviso("");
  }

  function abrirEdicion(producto: Producto) {
    setEnEdicion(producto);
    setMostrandoFormulario(true);
    setAviso("");
  }

  function cerrarFormulario() {
    setMostrandoFormulario(false);
    setEnEdicion(null);
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
        <div>
          <h1 className="h2 mb-1">Administrar productos</h1>
          <p className="text-secondary mb-0">
            Crear, editar y eliminar artículos del catálogo.
          </p>
        </div>

        {!mostrandoFormulario && (
          <Boton texto="Agregar producto" variante="acento" onClick={abrirNuevo} />
        )}
      </div>

      <hr className="mb-4" />

      {aviso && (
        <div className="alert alert-success alert-dismissible" role="status">
          {aviso}
          <button
            type="button"
            className="btn-close"
            aria-label="Cerrar"
            onClick={() => setAviso("")}
          ></button>
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {mostrandoFormulario && (
        <FormularioProducto
          /* La key cambia al pasar de crear a editar y de un producto a
             otro, así React monta el formulario de nuevo y sus campos se
             inicializan solos con los datos correctos. */
          key={enEdicion?.id ?? "nuevo"}
          producto={enEdicion}
          guardando={guardando}
          onGuardar={guardar}
          onCancelar={cerrarFormulario}
        />
      )}

      {cargando ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando…</span>
          </div>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <caption>{productos.length} productos en el catálogo</caption>
            <thead className="table-light">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Producto</th>
                <th scope="col">Categoría</th>
                <th scope="col">Precio</th>
                <th scope="col">Stock</th>
                <th scope="col">Estado</th>
                <th scope="col" className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td className="text-secondary">{producto.id}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={producto.imagen}
                        alt=""
                        width={44}
                        height={33}
                        style={{ objectFit: "cover" }}
                        className="rounded border"
                      />
                      <div>
                        <div className="fw-semibold small">{producto.titulo}</div>
                        <div className="text-secondary" style={{ fontSize: "0.8rem" }}>
                          {producto.marca} · {producto.anio}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="small">{NOMBRE_CATEGORIA[producto.categoria]}</td>
                  <td className="small">{formatearPeso(producto.precio)}</td>
                  <td className="small">{producto.stock}</td>
                  <td><Etiqueta estado={producto.estado} /></td>
                  <td className="text-end">
                    <div className="btn-group btn-group-sm">
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={() => abrirEdicion(producto)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-danger"
                        onClick={() => borrar(producto)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
