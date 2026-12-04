import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { DatosLogin, ErroresLogin } from "../../types/Producto";
import { usarAuth } from "../../contexto/usarAuth";
import { ErrorApi } from "../../servicios/api";
import CampoFormulario from "../moleculas/CampoFormulario";
import Boton from "../atomos/Boton";

/* =========================================================
   ORGANISMO: FormularioLogin

   Desde la EP3 ya no simula el acceso: llama de verdad a
   POST /api/auth/login. Si las credenciales son correctas, el
   backend devuelve un token JWT que el contexto guarda en el
   navegador, y el usuario queda con la sesión iniciada.
   ========================================================= */

const DATOS_VACIOS: DatosLogin = { correo: "", password: "" };

function FormularioLogin() {
  const [datos, setDatos] = useState<DatosLogin>(DATOS_VACIOS);
  const [errores, setErrores] = useState<ErroresLogin>({});
  const [errorServidor, setErrorServidor] = useState("");
  const [enviando, setEnviando] = useState(false);

  const { iniciarSesion } = usarAuth();
  const navegar = useNavigate();
  const ubicacion = useLocation();

  // Si el usuario llegó acá desde una ruta protegida, se vuelve a ella.
  const destino = (ubicacion.state as { desde?: string } | null)?.desde ?? "/";

  function actualizar(campo: keyof DatosLogin, valor: string) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
  }

  /** Validación en el navegador, antes de molestar al servidor. */
  function validar(d: DatosLogin): ErroresLogin {
    const e: ErroresLogin = {};

    const correo = d.correo.trim();
    if (correo === "") e.correo = "Ingresa tu correo electrónico.";
    else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(correo))
      e.correo = "Ese correo no es válido. Usa el formato nombre@dominio.cl";

    if (d.password === "") e.password = "Ingresa tu contraseña.";
    else if (d.password.length < 8)
      e.password = "La contraseña tiene al menos 8 caracteres.";

    return e;
  }

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorServidor("");

    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setEnviando(true);

    try {
      await iniciarSesion(datos.correo.trim(), datos.password);
      // replace evita que el botón Atrás devuelva al formulario de login.
      navegar(destino, { replace: true });
    } catch (error) {
      if (error instanceof ErrorApi) {
        setErrorServidor(error.message);
      } else {
        setErrorServidor("Ocurrió un error inesperado. Inténtalo de nuevo.");
      }
    } finally {
      // Pase lo que pase, el botón vuelve a quedar utilizable.
      setEnviando(false);
    }
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body p-4 p-md-5">
        <h1 className="h3">Ingresa a tu cuenta</h1>
        <p className="text-secondary mb-4">
          Necesitas una cuenta para comprar o seguir tus pedidos.
        </p>

        {errorServidor && (
          <div className="alert alert-danger" role="alert">
            {errorServidor}
          </div>
        )}

        <form onSubmit={enviar} noValidate>
          <CampoFormulario
            etiqueta="Correo electrónico"
            tipo="email"
            nombre="correo-login"
            valor={datos.correo}
            alCambiar={(v) => actualizar("correo", v)}
            marcador="tucorreo@ejemplo.com"
            autocompletar="email"
            error={errores.correo}
          />

          <CampoFormulario
            etiqueta="Contraseña"
            tipo="password"
            nombre="password-login"
            valor={datos.password}
            alCambiar={(v) => actualizar("password", v)}
            marcador="Tu contraseña"
            autocompletar="current-password"
            error={errores.password}
          />

          <Boton
            texto={enviando ? "Ingresando…" : "Ingresar"}
            tipo="submit"
            variante="primario"
            anchoCompleto
            deshabilitado={enviando}
          />

          <p className="text-center small text-secondary mt-3 mb-0">
            ¿No tienes cuenta? <Link to="/registro">Crea una en un minuto</Link>.
          </p>
        </form>

        <hr className="my-4" />

        <p className="small text-secondary mb-1 fw-semibold">
          Cuentas de prueba
        </p>
        <p className="small text-secondary mb-0">
          admin@techmarket.cl / admin1234 &nbsp;·&nbsp;
          cliente@techmarket.cl / cliente1234
        </p>
      </div>
    </div>
  );
}

export default FormularioLogin;
