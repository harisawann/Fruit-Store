import { describe, expect, it } from "vitest";
import { contrastRatio } from "@/utils/contrast";

const c = { yellow: "#F2B705", green: "#123B32", white: "#FFFFFF", black: "#000000", canvas: "#FAFAF7", muted: "#6B7280",
  yellowSoft: "#FEF4CC", greenSoft: "#E6EEEB", success: "#067647", danger: "#B42318", warning: "#7A4F00", yellowHover: "#D9A304" };

const aa = 4.5; // WCAG AA, normal text
const ui = 3; // WCAG AA, UI components and large text

describe("palette contrast (WCAG AA)", () => {
  it.each([
    ["body text on white", c.black, c.white, aa],
    ["body text on canvas", c.black, c.canvas, aa],
    ["headings on canvas", c.green, c.canvas, aa],
    ["muted text on white", c.muted, c.white, aa],
    ["muted text on canvas", c.muted, c.canvas, aa],
    ["dark green text on yellow button", c.green, c.yellow, aa],
    ["dark green text on yellow hover", c.green, c.yellowHover, aa],
    ["white text on dark green", c.white, c.green, aa],
    ["dark green on active nav (yellow soft)", c.green, c.yellowSoft, aa],
    ["dark green on green soft", c.green, c.greenSoft, aa],
    ["success text on white", c.success, c.white, aa],
    ["danger text on white", c.danger, c.white, aa],
    ["warning text on white", c.warning, c.white, aa],
    ["warning text on yellow soft", c.warning, c.yellowSoft, aa],
    ["white text on danger button", c.white, c.danger, aa],
    ["form control border on white", c.muted, c.white, ui],
    ["focus ring (dark green) on white", c.green, c.white, ui],
    ["focus ring (dark green) on canvas", c.green, c.canvas, ui],
  ])("%s", (_name, fg, bg, min) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(min);
  });
});
