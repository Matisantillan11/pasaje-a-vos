import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import TripDays from "./trip-days";
import { TRIP_DAYS } from "~/app/_constants/trip";

describe("TripDays", () => {
  it("renders a tab for each of the five days, with day 1 selected", () => {
    render(<TripDays />);

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(TRIP_DAYS.length);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("tabpanel", { name: /Día 1\s*Llegar/ }),
    ).toBeVisible();
  });

  it("keeps every day's program in the document for search engines", () => {
    const { container } = render(<TripDays />);

    for (const day of TRIP_DAYS) {
      expect(container).toHaveTextContent(day.schedule[0]);
    }
  });

  it("shows the clicked day and hides the others", async () => {
    const user = userEvent.setup();
    render(<TripDays />);

    await user.click(screen.getByRole("tab", { name: /Expandir/ }));

    expect(screen.getByRole("tab", { name: /Expandir/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      screen.getByRole("heading", { name: "Día 3 · Expandir" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("heading", { name: "Día 1 · Llegar" }),
    ).not.toBeInTheDocument();
  });

  it("moves between days with the arrow, Home and End keys", async () => {
    const user = userEvent.setup();
    render(<TripDays />);
    const tabs = screen.getAllByRole("tab");

    await user.click(tabs[0]);
    await user.keyboard("{ArrowRight}");
    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(tabs[4]).toHaveFocus();

    await user.keyboard("{Home}");
    expect(tabs[0]).toHaveFocus();

    await user.keyboard("{End}");
    expect(tabs[4]).toHaveAttribute("aria-selected", "true");
  });

  it("keeps only the selected tab in the tab order", () => {
    render(<TripDays />);
    const tabs = screen.getAllByRole("tab");

    expect(tabs[0]).toHaveAttribute("tabindex", "0");
    for (const tab of tabs.slice(1)) {
      expect(tab).toHaveAttribute("tabindex", "-1");
    }
  });
});
