import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Producto } from "../types/Producto";
import { NOMBRE_CATEGORIA } from "../types/Producto";
import { obtenerProducto } from "../servicios/productoServicio";
import { ErrorApi } from "../servicios/api";
import Boton from "../componentes/atomos/Boton";
import BotonEnlace from "../componentes/atomos/BotonEnlace";
import Etiqueta from "../componentes/atomos/Etiqueta";
import Precio from "../componentes/atomos/Precio";

/* =========================================================
   PÁGINA: DetalleProducto  →  ruta dinámica  /producto/:id

   useParams lee el id desde la dirección del navegador, y ese
   id se usa para pedir el producto al backend con
   GET /api/productos/{id}.

   Si el producto no existe, el backend responde 404 y acá se
   muestra el aviso correspondiente.
   ========================================================= */

interface DetalleProductoProps {
  onAgregar: (producto: Producto) => void;
}

export default function DetalleProducto({ onAgregar }: DetalleProductoProps) {
  const { id } = useParams<{ id: string }>();

  const [producto, setProducto] = useState<Producto | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // El efecto depende del id: si se navega de /producto/1 a /producto/4,
  // vuelve a ejecutarse y pide el producto nuevo.
  useEffect(() => {
    let cancelado = false;

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        // useParams siempre entrega texto, por eso se convierte a número.
        const datos = await obtenerProducto(Number(id));
        if (!cancelado) setProducto(datos);
      } catch (e) {
        if (!cancelado) {
          setProducto(null);
          setError(
            e instanceof ErrorApi && e.estado === 404
              ? `No existe un producto con el identificador «${id}».`
              : "No se pudo cargar el producto."
          );
        }
      } finally {
        if (!cancelado) setCargando(false);
      }
    }

    cargar();

    return () => {
      cancelado = true;
    };
  }, [id]);

  if (cargando) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando el producto…</span>
        </div>
      </div>
    );
  }

  if (error || !producto) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h3">Producto no encontrado</h1>
        <p className="text-secondary">{error}</p>
        <Link className="btn btn-primary mt-2" to="/catalogo">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const agotado = producto.estado === "AGOTADO";

  return (
    <div className="container py-5">
      <nav aria-label="Ruta de navegación" className="mb-4">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item">
            <Link to="/">Inicio</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/catalogo">Catálogo</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {producto.titulo}
          </li>
        </ol>
      </nav>

      {/* La separacion g-5 solo desde pantallas grandes: en telefono
          su margen negativo supera el relleno del contenedor y
          provoca desplazamiento horizontal. */}
      <div className="row g-4 g-lg-5">
        <div className="col-12 col-lg-6">
          <img
            src={producto.imagen}
            alt={producto.titulo}
            className="img-fluid rounded border w-100"
          />
        </div>

        <div className="col-12 col-lg-6">
          <Etiqueta estado={producto.estado} />

          <h1 className="h2 mt-3">{producto.titulo}</h1>

          <div className="my-3">
            <Precio
              valor={producto.precio}
              valorAnterior={producto.precioAnterior ?? undefined}
              grande
            />
          </div>

          <p className="text-secondary">{producto.descripcion}</p>

          <dl className="row small border-top border-bottom py-3 mb-4">
            <dt className="col-4 text-secondary fw-normal">Categoría</dt>
            <dd className="col-8 mb-1">{NOMBRE_CATEGORIA[producto.categoria]}</dd>

            <dt className="col-4 text-secondary fw-normal">Marca</dt>
            <dd className="col-8 mb-1">{producto.marca}</dd>

            <dt className="col-4 text-secondary fw-normal">Año del modelo</dt>
            <dd className="col-8 mb-1">{producto.anio}</dd>

            <dt className="col-4 text-secondary fw-normal">Stock</dt>
            <dd className="col-8 mb-0">
              {producto.stock > 0
                ? `${producto.stock} unidades disponibles`
                : "Sin unidades"}
            </dd>
          </dl>

          <div className="d-flex gap-2 flex-wrap mb-4">
            <Boton
              texto={agotado ? "Sin stock" : "Agregar al carrito"}
              variante="acento"
              deshabilitado={agotado}
              onClick={() => onAgregar(producto)}
            />
            <Link className="btn btn-outline-primary" to="/registro">
              Comprar ahora
            </Link>
          </div>

          <div className="alert alert-light border-start border-primary border-3 small">
            El pago queda retenido por TechMarket hasta que confirmes que
            recibiste el producto en las condiciones publicadas.
          </div>
        </div>
      </div>

      <section className="mt-5">
        <h2 className="h4 mb-3">Especificaciones técnicas</h2>
        <ul className="list-group list-group-flush border rounded">
          {producto.specs.map((spec) => (
            <li className="list-group-item" key={spec}>
              {spec}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-4">
        <BotonEnlace
          texto="← Volver al catálogo"
          destino="/catalogo"
          variante="secundario"
        />
      </div>
    </div>
  );
}
