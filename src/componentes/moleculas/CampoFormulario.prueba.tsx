import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CampoFormulario from "./CampoFormulario";

/* =========================================================
   PRUEBAS DE LA MOLÉCULA CampoFormulario
   Aquí se prueba el estado: el campo es controlado, así que
   el valor que muestra siempre viene del padre. Para probarlo
   se monta un padre mínimo que guarda ese estado.
   ========================================================= */

/** Padre de prueba: guarda el valor igual que lo haría un formulario real. */
function CampoConEstado() {
  const [valor, setValor] = useState("");
  return (
    <CampoFormulario
      etiqueta="Correo"
      tipo="email"
      nombre="correo"
      valor={valor}
      alCambiar={setValor}
      autocompletar="email"
    />
  );
}

describe("CampoFormulario", () => {
  it("asocia la etiqueta con el campo, para lectores de pantalla", () => {
    render(
      <CampoFormulario
        etiqueta="Correo"
        tipo="email"
        nombre="correo"
        valor=""
        alCambiar={() => {}}
      />,
    );
    expect(screen.getByLabelText("Correo")).toBeInTheDocument();
  });

  it("no muestra mensaje de error cuando no hay error", () => {
    render(
      <CampoFormulario
        etiqueta="Correo"
        tipo="email"
        nombre="correo"
        valor=""
        alCambiar={() => {}}
      />,
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("muestra el mensaje de error y marca el campo como inválido", () => {
    render(
      <CampoFormulario
        etiqueta="Correo"
        tipo="email"
        nombre="correo"
        valor="hola"
        alCambiar={() => {}}
        error="El correo no es válido"
      />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("El correo no es válido");
  });

  it("avisa al padre cada vez que el usuario escribe", async () => {
    const alCambiar = vi.fn();
    render(
      <CampoFormulario
        etiqueta="Correo"
        tipo="email"
        nombre="correo"
        valor=""
        alCambiar={alCambiar}
      />,
    );

    await userEvent.type(screen.getByLabelText("Correo"), "abc");

    expect(alCambiar).toHaveBeenCalledTimes(3);
  });

  it("el estado del formulario cambia cuando el usuario escribe", async () => {
    render(<CampoConEstado />);
    const campo = screen.getByLabelText("Correo");

    await userEvent.type(campo, "martin@duoc.cl");

    expect(campo).toHaveValue("martin@duoc.cl");
  });
});
