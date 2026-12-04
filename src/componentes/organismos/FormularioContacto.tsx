import { useState } from "react";
import { enviarConsulta } from "../../servicios/contactoServicio";
import { ErrorApi } from "../../servicios/api";
import CampoFormulario from "../moleculas/CampoFormulario";
import Boton from "../atomos/Boton";

/* =========================================================
   ORGANISMO: FormularioContacto

   Desde la EP3 la consulta se guarda de verdad en la tabla
   contacto de MySQL, mediante POST /api/contactos.

   Es el mismo patrón que se vio en clase: una función async
   dentro de un try, con un estado que desactiva el botón
   mientras la petición está en curso.
   ========================================================= */

function FormularioContacto() {
  // Estados para guardar los datos del formulario
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Estados para el resultado del envío
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    // Validación en el navegador antes de llamar al servidor.
    if (nombre.trim() === "" || correo.trim() === "" || mensaje.trim() === "") {
      setError("Completa tu nombre, tu correo y el mensaje.");
      setEnviado(false);
      return;
    }

    if (mensaje.trim().length < 10) {
      setError("El mensaje debe tener al menos 10 caracteres.");
      setEnviado(false);
      return;
    }

    setError("");
    setEnviando(true);

    try {
      await enviarConsulta({
        nombreCompleto: nombre.trim(),
        correo: correo.trim(),
        mensaje: mensaje.trim(),
      });

      setEnviado(true);
      setNombre("");
      setCorreo("");
      setMensaje("");
    } catch (e) {
      setEnviado(false);
      setError(
        e instanceof ErrorApi
          ? e.message
          : "No se pudo enviar la consulta. Inténtalo de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body p-4">
        <h2 className="h5 mb-3">Escríbenos</h2>

        {enviado && (
          <div className="alert alert-success" role="status">
            Mensaje enviado y registrado. Te respondemos a tu correo dentro de
            24 horas hábiles.
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={enviar} noValidate>
          <CampoFormulario
            etiqueta="Nombre"
            tipo="text"
            nombre="nombre-contacto"
            valor={nombre}
            alCambiar={setNombre}
            marcador="Tu nombre"
            autocompletar="name"
          />

          <CampoFormulario
            etiqueta="Correo electrónico"
            tipo="email"
            nombre="correo-contacto"
            valor={correo}
            alCambiar={setCorreo}
            marcador="tucorreo@ejemplo.com"
            autocompletar="email"
          />

          <div className="mb-3">
            <label htmlFor="mensaje" className="form-label fw-semibold">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              className="form-control"
              rows={5}
              value={mensaje}
              placeholder="Escribe tu consulta aquí"
              onChange={(e) => setMensaje(e.target.value)}
            />
          </div>

          <Boton
            texto={enviando ? "Enviando…" : "Enviar mensaje"}
            tipo="submit"
            variante="primario"
            deshabilitado={enviando}
          />
        </form>
      </div>
    </div>
  );
}

export default FormularioContacto;
