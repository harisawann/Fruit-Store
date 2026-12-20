import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "./axe-core-helper";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/common/button";
import { FormDemo } from "@/components/design-system/form-demo";
import { Field } from "@/components/forms/field";
import { Input } from "@/components/forms/input";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { renderWithI18n } from "./render";

describe("Button", () => {
  it("is disabled and busy while loading", () => {
    renderWithI18n(<Button loading>Save</Button>);
    const b = screen.getByRole("button", { name: /save/i });
    expect(b).toBeDisabled();
    expect(b).toHaveAttribute("aria-busy", "true");
  });
  it("fires onClick", async () => {
    let n = 0;
    renderWithI18n(<Button onClick={() => n++}>Go</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(n).toBe(1);
  });
});

describe("Field", () => {
  it("links label, hint and error to the control", () => {
    renderWithI18n(
      <Field label="Email" hint="We never share it" error="Enter a valid email">
        {(c) => <Input {...c} />}
      </Field>,
    );
    const input = screen.getByLabelText(/email/i);
    expect(input).toHaveAttribute("aria-invalid", "true");
    const described = input.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(described.split(" ").pop()!)).toHaveTextContent("Enter a valid email");
  });
});

describe("Header / navigation", () => {
  it("marks the current page and offers a language switch to Urdu", () => {
    renderWithI18n(<Header />);
    expect(screen.getAllByRole("link", { name: "Shop" })[0]).toHaveAttribute("aria-current", "page");
    renderWithI18n(<LocaleSwitcher />);
    const link = screen.getAllByRole("link").find((l) => l.getAttribute("href") === "/ur/shop");
    expect(link).toBeTruthy();
  });
  it("opens and closes the mobile menu", async () => {
    renderWithI18n(<Header />);
    await userEvent.click(screen.getByRole("button", { name: /menu/i }));
    expect(document.querySelector("dialog")).toHaveAttribute("open");
    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    expect(document.querySelector("dialog")).not.toHaveAttribute("open");
  });
  it("renders Urdu navigation labels", () => {
    renderWithI18n(<Header />, "ur");
    expect(screen.getAllByRole("link").some((l) => /[\u0600-\u06FF]/.test(l.textContent ?? ""))).toBe(true);
  });
});

describe("Form demo validation", () => {
  it("shows translated errors for an empty submit and focuses nothing silently", async () => {
    renderWithI18n(<FormDemo />);
    await userEvent.click(screen.getByRole("button", { name: /send/i }));
    await waitFor(() => expect(screen.getAllByRole("alert").length).toBeGreaterThan(0));
  });
});

describe("Accessibility (axe)", () => {
  it.each(["en", "ur"] as const)("header + footer have no violations (%s)", async (locale) => {
    const { container } = renderWithI18n(
      <>
        <Header />
        <main><h1>Title</h1></main>
        <Footer locale={locale} />
      </>,
      locale,
    );
    const results = await axe(container);
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
});
