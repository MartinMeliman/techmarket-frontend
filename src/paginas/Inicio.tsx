import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Producto } from "../types/Producto";
import { listarProductos } from "../servicios/productoServicio";
import ListaProductos from "../componentes/organismos/ListaProductos";

/* =========================================================
   PÁGINA: Inicio

   Pide el catálogo al backend y muestra como ofertas los
   productos que tienen precio anterior.
   ========================================================= */

interface InicioProps {
  onAgregar: (producto: Producto) => void;
}

export default function Inicio({ onAgregar }: InicioProps) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelado = false;

    listarProductos()
      .then((datos) => {
        if (!cancelado) setProductos(datos);
      })
      .catch(() => {
        if (!cancelado) {
          setError(
            "No se pudo conectar con el servidor. Comprueba que el backend esté corriendo."
          );
        }
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  // Solo los productos con precio anterior están en oferta.
  const ofertas = productos
    .filter((p) => p.precioAnterior !== null && p.precioAnterior !== undefined)
    .slice(0, 4);

  return (
    <>
      <section className="portada text-white py-5">
        <div className="container text-center py-4">
          <h1 className="display-5 fw-bold">Tu próximo dispositivo empieza aquí</h1>
          <p className="lead mx-auto mb-4" style={{ maxWidth: "36rem" }}>
            Notebooks, smartphones y consolas con garantía oficial, despacho a todo
            Chile y seguimiento de pedidos en línea.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link className="btn btn-warning btn-lg fw-semibold" to="/catalogo">
              Ver catálogo
            </Link>
            <Link className="btn btn-outline-light btn-lg" to="/registro">
              Crear mi cuenta
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="h3 mb-1">Cómo funciona tu compra</h2>
        <p className="text-secondary mb-4">
          Tres pasos entre elegir el equipo y tenerlo en la puerta.
        </p>

        <div className="row g-4">
          <div className="col-12 col-md-4">
            <div className="border-top border-primary border-3 pt-3 h-100">
              <h3 className="h6">1. Eliges tu equipo</h3>
              <p className="small text-secondary mb-0">
                Comparas especificaciones y precios en el catálogo.
              </p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="border-top border-primary border-3 pt-3 h-100">
              <h3 className="h6">2. Pagas en línea</h3>
              <p className="small text-secondary mb-0">
                El monto queda retenido hasta que confirmes la recepción.
              </p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="border-top border-primary border-3 pt-3 h-100">
              <h3 className="h6">3. Recibes en 48 horas</h3>
              <p className="small text-secondary mb-0">
                Despacho a domicilio o retiro gratuito en tienda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video de presentación. Se sirve desde el propio proyecto, en
          public/video, y no desde un servicio externo, para que la
          página funcione igual sin conexión a internet. */}
      <section className="bg-body-tertiary py-5">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-12 col-lg-5">
              <h2 className="h3">Conoce TechMarket en menos de un minuto</h2>
              <p className="text-body-secondary mb-0">
                Un recorrido por la tienda: cómo buscar un equipo en el
                catálogo, filtrar por categoría, revisar la ficha con sus
                especificaciones y seguir tu pedido desde tu cuenta.
              </p>
            </div>
            <div className="col-12 col-lg-7">
              <video
                className="w-100 rounded shadow-sm"
                controls
                preload="metadata"
                poster="/video/portada-video.jpg"
              >
                <source
                  src="/video/presentacion-techmarket.mp4"
                  type="video/mp4"
                />
                Tu navegador no puede reproducir este video.{" "}
                <a href="/video/presentacion-techmarket.mp4">Descárgalo aquí.</a>
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-2 mb-4">
            <h2 className="h3 mb-0">Ofertas de la semana</h2>
            {!cargando && !error && (
              <Link to="/catalogo" className="small">
                Ver los {productos.length} productos
              </Link>
            )}
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {cargando && (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando…</span>
              </div>
            </div>
          )}

          {!cargando && !error && (
            <ListaProductos productos={ofertas} onAgregar={onAgregar} />
          )}
        </div>
      </section>
    </>
  );
}
