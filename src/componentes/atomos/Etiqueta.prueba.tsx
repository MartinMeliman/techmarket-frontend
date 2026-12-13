import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Etiqueta from "./Etiqueta";

/* =========================================================
   PRUEBAS DEL ÁTOMO Etiqueta
   Renderizado condicional: el mismo componente se dibuja
   distinto según el estado que recibe.
   ========================================================= */

describe("Etiqueta", () => {
  it("muestra «Disponible» en verde cuando hay stock", () => {
    render(<Etiqueta estado="DISPONIBLE" />);
    const insignia = screen.getByText("Disponible");
    expect(insignia).toBeInTheDocument();
    expect(insignia).toHaveClass("text-bg-success");
  });

  it("muestra «Últimas unidades» en amarillo cuando queda poco", () => {
    render(<Etiqueta estado="ULTIMAS_UNIDADES" />);
    expect(screen.getByText("Últimas unidades")).toHaveClass("text-bg-warning");
  });

  it("muestra «Sin stock» en gris cuando está agotado", () => {
    render(<Etiqueta estado="AGOTADO" />);
    expect(screen.getByText("Sin stock")).toHaveClass("text-bg-secondary");
  });
});
