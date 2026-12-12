import { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import type { Producto } from "./types/Producto";
import Navbar from "./componentes/organismos/Navbar";
import Footer from "./componentes/organismos/Footer";
import RutaProtegida from "./componentes/organismos/RutaProtegida";
import Inicio from "./paginas/Inicio";
import Catalogo from "./paginas/Catalogo";
import DetalleProducto from "./paginas/DetalleProducto";
import Registro from "./paginas/Registro";
import Login from "./paginas/Login";
import Contacto from "./paginas/Contacto";
import AdminProductos from "./paginas/AdminProductos";

/* =========================================================
   App: define las rutas de la aplicación.

   Routes elige UNA sola ruta, la que calza con la URL actual,
   y dibuja su elemento entre el Navbar y el Footer. Por eso la
   cabecera y el pie quedan fuera: se mantienen en todas las
   vistas sin volver a cargar la página.
   ========================================================= */

export default function App() {
  // El carrito vive aquí porque lo usan varias páginas y el Navbar.
  // Se comparte hacia abajo por props.
  const [carrito, setCarrito] = useState<Producto[]>([]);
  const [aviso, setAviso] = useState("");

  function agregarAlCarrito(producto: Producto) {
    setCarrito((anterior) => [...anterior, producto]);
    setAviso(`${producto.titulo} se agregó al carrito.`);

    // El aviso desaparece solo a los 2,5 segundos
    window.setTimeout(() => setAviso(""), 2500);
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* <header> agrupa la cabecera del sitio. La barra de navegación
          vive dentro porque es parte de la cabecera, no contenido. */}
      <header>
        <Navbar cantidadCarrito={carrito.length} />
      </header>

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Inicio onAgregar={agregarAlCarrito} />} />
          <Route path="/catalogo" element={<Catalogo onAgregar={agregarAlCarrito} />} />

          {/* Ruta dinámica: ":id" es un parámetro que cambia según el
              producto. La página lo lee con useParams(). */}
          <Route
            path="/producto/:id"
            element={<DetalleProducto onAgregar={agregarAlCarrito} />}
          />

          <Route path="/registro" element={<Registro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* Ruta protegida: exige sesión iniciada y rol ADMIN.
              El backend vuelve a comprobarlo en cada petición. */}
          <Route
            path="/admin/productos"
            element={
              <RutaProtegida soloAdmin>
                <AdminProductos />
              </RutaProtegida>
            }
          />

          {/* "*" captura cualquier dirección que no exista */}
          <Route
            path="*"
            element={
              <section className="container py-5 text-center">
                <h1 className="h3">Página no encontrada</h1>
                <p className="text-secondary">
                  La dirección que escribiste no corresponde a ninguna sección del sitio.
                </p>
                <Link className="btn btn-primary mt-3" to="/catalogo">
                  Volver al catálogo
                </Link>
              </section>
            }
          />
        </Routes>
      </main>

      <Footer />

      {aviso && (
        <div className="aviso-carrito shadow" role="status">
          {aviso}
        </div>
      )}
    </div>
  );
}
