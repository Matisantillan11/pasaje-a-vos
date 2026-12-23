import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import Hero from "./hero";
import { PRE_REGISTER_URL, TRIP, WHATSAPP_URL } from "~/app/_constants/trip";

describe("Hero", () => {
  it("is the page's only h1", () => {
    render(<Hero />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Un viaje para volver a vos.",
      }),
    ).toBeInTheDocument();
  });

  it("shows the trip dates and place", () => {
    render(<Hero />);

    expect(screen.getByText(TRIP.dates)).toBeInTheDocument();
    expect(screen.getByText(/Los Gigantes, Córdoba/)).toBeInTheDocument();
  });

  it("offers pre-registration as the primary action and WhatsApp as the secondary", () => {
    render(<Hero />);

    expect(
      screen.getByRole("link", { name: /Quiero preinscribirme/ }),
    ).toHaveAttribute("href", PRE_REGISTER_URL);
    expect(
      screen.getByRole("link", { name: /Escribinos por WhatsApp/ }),
    ).toHaveAttribute("href", WHATSAPP_URL);
  });

  it("describes every photo for screen readers", () => {
    render(<Hero />);

    const photos = screen
      .getAllByRole("img")
      .filter((img) => img.getAttribute("alt"));
    expect(photos.length).toBeGreaterThanOrEqual(3);
  });
});
