import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";

import Investment from "./investment";
import { PRE_REGISTER_URL, WHATSAPP_URL } from "~/app/_constants/trip";

describe("Investment", () => {
  it("shows the list price per person", () => {
    render(<Investment />);

    expect(screen.getByText("642")).toBeInTheDocument();
    expect(screen.getByText(/Por persona/)).toBeInTheDocument();
  });

  it("marks the Team Pioneras promo as sold out", () => {
    render(<Investment />);

    const pioneras = screen.getByText(/Team Pioneras/).closest("li");
    expect(pioneras).not.toBeNull();
    expect(within(pioneras!).getByText("Agotado")).toBeInTheDocument();
    expect(within(pioneras!).getByText("577 USD").tagName).toBe("S");
  });

  it("lists what is and isn't included", () => {
    render(<Investment />);

    expect(
      screen.getByRole("heading", { name: "Incluye" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "No incluye" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Vuelos o pasajes.")).toBeInTheDocument();
    expect(screen.getByText("Seguro de viaje.")).toBeInTheDocument();
  });

  it("states the deposit and payment conditions", () => {
    render(<Investment />);

    expect(screen.getByText(/seña del 25%/)).toBeInTheDocument();
    expect(screen.getByText(/no es reembolsable/)).toBeInTheDocument();
    expect(screen.getByText(/dólar blue/)).toBeInTheDocument();
  });

  it("links to the pre-registration form and to WhatsApp in a new tab", () => {
    render(<Investment />);

    const preRegister = screen.getByRole("link", {
      name: /Quiero preinscribirme/,
    });
    expect(preRegister).toHaveAttribute("href", PRE_REGISTER_URL);
    expect(preRegister).toHaveAttribute("target", "_blank");
    expect(preRegister).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByRole("link", { name: /Consultanos/ })).toHaveAttribute(
      "href",
      WHATSAPP_URL,
    );
  });
});
