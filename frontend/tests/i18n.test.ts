import { describe, expect, it } from "vitest";
import { format, isLocale, localePath, negotiateLocale, switchLocalePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

function keys(obj: unknown, prefix = ""): string[] {
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
    typeof v === "object" && v !== null ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}
function strings(obj: unknown): string[] {
  return Object.values(obj as Record<string, unknown>).flatMap((v) => (typeof v === "object" && v !== null ? strings(v) : [String(v)]));
}

describe("dictionaries", () => {
  const en = getDictionary("en");
  const ur = getDictionary("ur");
  it("have identical keys", () => expect(keys(ur).sort()).toEqual(keys(en).sort()));
  it("have no empty strings", () => {
    expect(strings(en).every((s) => s.trim().length > 0)).toBe(true);
    expect(strings(ur).every((s) => s.trim().length > 0)).toBe(true);
  });
  it("keep the same {placeholders} in both languages", () => {
    const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    const e = strings(en), u = strings(ur);
    e.forEach((s, i) => expect(ph(u[i])).toBe(ph(s)));
  });
  it("contain Urdu script in Urdu strings", () => expect(ur.nav.home).toMatch(/[\u0600-\u06FF]/));
});

describe("locale helpers", () => {
  it("recognises locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("ur")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
  it("prefers the cookie, then Accept-Language, then English", () => {
    expect(negotiateLocale("ur", "en-US")).toBe("ur");
    expect(negotiateLocale(undefined, "ur-PK,ur;q=0.9,en;q=0.8")).toBe("ur");
    expect(negotiateLocale(undefined, "en-US,en;q=0.9")).toBe("en");
    expect(negotiateLocale("zz", null)).toBe("en");
  });
  it("switches the locale in a path", () => {
    expect(switchLocalePath("/en/shop", "ur")).toBe("/ur/shop");
    expect(switchLocalePath("/ur", "en")).toBe("/en");
    expect(switchLocalePath("/shop", "ur")).toBe("/ur/shop");
  });
  it("builds locale paths", () => {
    expect(localePath("ur", "/")).toBe("/ur");
    expect(localePath("en", "/cart")).toBe("/en/cart");
  });
  it("fills placeholders", () => expect(format("{count} items", { count: 3 })).toBe("3 items"));
});
