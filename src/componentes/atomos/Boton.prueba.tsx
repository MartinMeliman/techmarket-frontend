import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Boton from "./Boton";

/* =========================================================
   PRUEBAS DEL ÁTOMO Boton
   Cubren tres de las cuatro categorías que pide la pauta:
   renderizado, propiedades y eventos.
   ========================================================= */

describe("Boton", () => {
  /* --- Renderizado --- */
  it("muestra en pantalla el texto que recibe", () => {
    render(<Boton texto="Agregar al carro" />);
    expect(
      screen.getByRole("button", { name: "Agregar al carro" }),
    ).toBeInTheDocument();
  });

  /* --- Propiedades --- */
  it("usa la variante primaria cuando no se le indica ninguna", () => {
    render(<Boton texto="Guardar" />);
    expect(screen.getByRole("button")).toHaveClass("btn-primary");
  });

  it("aplica la clase de Bootstrap que corresponde a cada variante", () => {
    render(<Boton texto="Cancelar" variante="secundario" />);
    expect(screen.getByRole("button")).toHaveClass("btn-outline-primary");
  });

  it("ocupa todo el ancho cuando se le pide", () => {
    render(<Boton texto="Entrar" anchoCompleto />);
    expect(screen.getByRole("button")).toHaveClass("w-100");
  });

  it("queda deshabilitado cuando la propiedad lo indica", () => {
    render(<Boton texto="Sin stock" deshabilitado />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  /* --- Eventos --- */
  it("llama a onClick una sola vez cuando se pulsa", async () => {
    const alPulsar = vi.fn();
    render(<Boton texto="Comprar" onClick={alPulsar} />);

    await userEvent.click(screen.getByRole("button"));

    expect(alPulsar).toHaveBeenCalledTimes(1);
  });

  it("no llama a onClick si el botón está deshabilitado", async () => {
    const alPulsar = vi.fn();
    render(<Boton texto="Comprar" onClick={alPulsar} deshabilitado />);

    await userEvent.click(screen.getByRole("button"));

    expect(alPulsar).not.toHaveBeenCalled();
  });
});
