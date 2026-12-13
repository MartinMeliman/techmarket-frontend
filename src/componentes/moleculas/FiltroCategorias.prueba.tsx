import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FiltroCategorias from "./FiltroCategorias";

/* =========================================================
   PRUEBAS DE LA MOLÉCULA FiltroCategorias
   Eventos y propiedades: el filtro no filtra por sí mismo,
   solo avisa al padre qué categoría se eligió.
   ========================================================= */

describe("FiltroCategorias", () => {
  it("dibuja un botón por cada opción, incluida «Todas»", () => {
    render(<FiltroCategorias seleccionada="todas" onSeleccionar={() => {}} />);
    expect(screen.getByRole("button", { name: "Todas" })).toBeInTheDocument();
    expect(screen.getAllByRole("button").length).toBeGreaterThan(1);
  });

  it("marca como pulsada solo la categoría seleccionada", () => {
    render(<FiltroCategorias seleccionada="todas" onSeleccionar={() => {}} />);
    expect(screen.getByRole("button", { name: "Todas" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("avisa al padre con el valor de la categoría pulsada", async () => {
    const alSeleccionar = vi.fn();
    render(
      <FiltroCategorias seleccionada="todas" onSeleccionar={alSeleccionar} />,
    );

    const botones = screen.getAllByRole("button");
    await userEvent.click(botones[1]);

    expect(alSeleccionar).toHaveBeenCalledTimes(1);
    expect(alSeleccionar.mock.calls[0][0]).not.toBe("todas");
  });
});
