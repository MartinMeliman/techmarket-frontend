import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { DatosRegistro, ErroresRegistro } from "../../types/Producto";
import { usarAuth } from "../../contexto/usarAuth";
import { ErrorApi } from "../../servicios/api";
import CampoFormulario from "../moleculas/CampoFormulario";
import Boton from "../atomos/Boton";

/* =========================================================
   ORGANISMO: FormularioRegistro

   Desde la EP3 la cuenta se crea de verdad en la base de datos
   mediante POST /api/auth/registro. El backend cifra la contraseña
   con BCrypt y devuelve el token, así que el usuario queda con la
   sesión iniciada sin tener que escribir sus datos otra vez.
   ========================================================= */

const DATOS_VACIOS: DatosRegistro = {
  nombre: "",
  correo: "",
  telefono: "",
  password: "",
  password2: "",
  terminos: false,
};

function FormularioRegistro() {
  const [datos, setDatos] = useState<DatosRegistro>(DATOS_VACIOS);
  const [errores, setErrores] = useState<ErroresRegistro>({});
  const [errorServidor, setErrorServidor] = useState("");
  const [enviando, setEnviando] = useState(false);

  const { registrar } = usarAuth();
  const navegar = useNavigate();

  function actualizar(campo: keyof DatosRegistro, valor: string | boolean) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
  }

  /** Revisa todos los campos y devuelve los errores encontrados. */
  function validar(d: DatosRegistro): ErroresRegistro {
    const e: ErroresRegistro = {};

    const nombre = d.nombre.trim();
    if (nombre === "") e.nombre = "Escribe tu nombre completo.";
    else if (nombre.length < 3)
      e.nombre = "El nombre debe tener al menos 3 caracteres.";
    else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombre))
      e.nombre = "El nombre solo puede contener letras y espacios.";
    else if (!nombre.includes(" "))
      e.nombre = "Incluye al menos un apellido. Ejemplo: Camila Rojas.";

    const correo = d.correo.trim();
    if (correo === "") e.correo = "Necesitamos un correo para crear tu cuenta.";
    else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(correo))
      e.correo = "Ese correo no es válido. Usa el formato nombre@dominio.cl";

    const digitos = d.telefono.replace(/[^0-9]/g, "");
    if (d.telefono.trim() === "") e.telefono = "Ingresa un teléfono de contacto.";
    else if (!/^[0-9+\s]+$/.test(d.telefono))
      e.telefono = "El teléfono solo admite números, espacios y el signo +.";
    else if (digitos.length < 8)
      e.telefono = "Faltan dígitos. Un celular chileno tiene 9 números.";
    else if (digitos.length > 12)
      e.telefono = "El número es demasiado largo. Revisa que no esté repetido.";

    if (d.password === "") e.password = "Crea una contraseña para tu cuenta.";
    else if (d.password.length < 8) e.password = "Usa al menos 8 caracteres.";
    else if (!/[A-Za-z]/.test(d.password)) e.password = "Agrega al menos una letra.";
    else if (!/[0-9]/.test(d.password)) e.password = "Agrega al menos un número.";

    if (d.password2 === "") e.password2 = "Repite la contraseña para confirmarla.";
    else if (d.password2 !== d.password) e.password2 = "Las contraseñas no coinciden.";

    if (!d.terminos) e.terminos = "Debes aceptar los términos para continuar.";

    return e;
  }

  /** Mide la seguridad de la contraseña mientras se escribe. */
  function seguridad(valor: string): { texto: string; clase: string } | null {
    if (valor === "") return null;

    let puntos = 0;
    if (valor.length >= 8) puntos++;
    if (valor.length >= 12) puntos++;
    if (/[A-Z]/.test(valor)) puntos++;
    if (/[0-9]/.test(valor)) puntos++;
    if (/[^A-Za-z0-9]/.test(valor)) puntos++;

    if (puntos <= 2)
      return { texto: "Seguridad baja. Súmale mayúsculas y un símbolo.", clase: "text-danger" };
    if (puntos <= 4)
      return { texto: "Seguridad media. Con 12 caracteres queda mejor.", clase: "text-warning-emphasis" };
    return { texto: "Seguridad alta.", clase: "text-success" };
  }

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorServidor("");

    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setEnviando(true);

    try {
      await registrar(datos.nombre.trim(), datos.correo.trim(), datos.password);
      navegar("/", { replace: true });
    } catch (error) {
      if (error instanceof ErrorApi) {
        // El backend rechaza un correo ya registrado con un 400.
        setErrorServidor(error.message);
      } else {
        setErrorServidor("Ocurrió un error inesperado. Inténtalo de nuevo.");
      }
    } finally {
      setEnviando(false);
    }
  }

  const pista = seguridad(datos.password);

  return (
    <div className="card shadow-sm">
      <div className="card-body p-4 p-md-5">
        <h1 className="h3">Crear una cuenta nueva</h1>
        <p className="text-secondary mb-4">
          Completa tus datos para empezar a comprar en TechMarket.
        </p>

        {errorServidor && (
          <div className="alert alert-danger" role="alert">
            {errorServidor}
          </div>
        )}

        {Object.keys(errores).length > 0 && (
          <div className="alert alert-danger" role="alert">
            Revisa los campos marcados en rojo antes de continuar.
          </div>
        )}

        <form onSubmit={enviar} noValidate>
          <CampoFormulario
            etiqueta="Nombre completo"
            tipo="text"
            nombre="nombre"
            valor={datos.nombre}
            alCambiar={(v) => actualizar("nombre", v)}
            marcador="Ej: Camila Rojas Soto"
            autocompletar="name"
            error={errores.nombre}
          />

          <CampoFormulario
            etiqueta="Correo electrónico"
            tipo="email"
            nombre="correo"
            valor={datos.correo}
            alCambiar={(v) => actualizar("correo", v)}
            marcador="tucorreo@ejemplo.com"
            autocompletar="email"
            error={errores.correo}
          />

          <CampoFormulario
            etiqueta="Teléfono de contacto"
            tipo="tel"
            nombre="telefono"
            valor={datos.telefono}
            alCambiar={(v) => actualizar("telefono", v)}
            marcador="+56 9 1234 5678"
            autocompletar="tel"
            error={errores.telefono}
          />

          <div className="row">
            <div className="col-12 col-md-6">
              <CampoFormulario
                etiqueta="Contraseña"
                tipo="password"
                nombre="password"
                valor={datos.password}
                alCambiar={(v) => actualizar("password", v)}
                marcador="Mínimo 8 caracteres"
                autocompletar="new-password"
                error={errores.password}
              />
              {pista && !errores.password && (
                <p className={`small mt-n2 mb-3 ${pista.clase}`}>{pista.texto}</p>
              )}
            </div>

            <div className="col-12 col-md-6">
              <CampoFormulario
                etiqueta="Confirmar contraseña"
                tipo="password"
                nombre="password2"
                valor={datos.password2}
                alCambiar={(v) => actualizar("password2", v)}
                marcador="Repite tu contraseña"
                autocompletar="new-password"
                error={errores.password2}
              />
            </div>
          </div>

          <div className="form-check mb-3">
            <input
              className={
                errores.terminos ? "form-check-input is-invalid" : "form-check-input"
              }
              type="checkbox"
              id="terminos"
              checked={datos.terminos}
              onChange={(e) => actualizar("terminos", e.target.checked)}
            />
            <label className="form-check-label small" htmlFor="terminos">
              He leído y acepto los términos y condiciones y la política de privacidad.
            </label>
            {errores.terminos && (
              <div className="invalid-feedback d-block" role="alert">
                {errores.terminos}
              </div>
            )}
          </div>

          <Boton
            texto={enviando ? "Creando la cuenta…" : "Crear mi cuenta"}
            tipo="submit"
            variante="acento"
            anchoCompleto
            deshabilitado={enviando}
          />

          <p className="text-center small text-secondary mt-3 mb-0">
            ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión aquí</Link>.
          </p>
        </form>
      </div>
    </div>
  );
}

export default FormularioRegistro;
