import FormularioContacto from "../componentes/organismos/FormularioContacto";

/* =========================================================
   PÁGINA: Contacto
   Combina el organismo del formulario con los datos de la
   tienda y las preguntas frecuentes.
   ========================================================= */

const PREGUNTAS = [
  {
    pregunta: "¿Cuánto demora el despacho?",
    respuesta:
      "Entre 48 y 72 horas hábiles en la Región Metropolitana, y hasta 5 días hábiles en regiones.",
  },
  {
    pregunta: "¿Puedo retirar en tienda?",
    respuesta:
      "Sí, sin costo en Av. Providencia 1234. Te avisamos por correo cuando el pedido esté listo.",
  },
  {
    pregunta: "¿Qué garantía tienen los productos?",
    respuesta:
      "Todos incluyen 12 meses de garantía del fabricante, más 10 días de cambio directo por falla.",
  },
];

export default function Contacto() {
  return (
    <div className="container py-5">
      <h1 className="h2">Contacto</h1>
      <p className="text-secondary">
        Respondemos en horario hábil, de lunes a viernes entre 9:00 y 18:00.
      </p>

      <hr className="mb-4" />

      {/* La separacion g-5 solo desde pantallas grandes: en telefono
          su margen negativo supera el relleno del contenedor y
          provoca desplazamiento horizontal. */}
      <div className="row g-4 g-lg-5">
        <div className="col-12 col-lg-7">
          <FormularioContacto />
        </div>

        <div className="col-12 col-lg-5">
          <h2 className="h5 mb-3">Otros canales</h2>
          <ul className="list-unstyled small text-secondary mb-4">
            <li className="mb-2">
              <strong className="d-block text-body">Tienda</strong>
              Av. Providencia 1234, Santiago
            </li>
            <li className="mb-2">
              <strong className="d-block text-body">Teléfono</strong>
              +56 2 2345 6789
            </li>
            <li>
              <strong className="d-block text-body">Correo</strong>
              contacto@techmarket.cl
            </li>
          </ul>

          <h2 className="h5 mb-3">Preguntas frecuentes</h2>
          <div className="accordion" id="faq">
            {PREGUNTAS.map((item, indice) => (
              <div className="accordion-item" key={item.pregunta}>
                <h3 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#faq-${indice}`}
                  >
                    {item.pregunta}
                  </button>
                </h3>
                <div id={`faq-${indice}`} className="accordion-collapse collapse" data-bs-parent="#faq">
                  <div className="accordion-body small text-secondary">{item.respuesta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
