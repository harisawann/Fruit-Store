/** Primary navigation. Labels come from the dictionary (t.nav[key]). Paths are locale-less. */
export const navItems = [
  { key: "home", href: "/" },
  { key: "shop", href: "/shop" },
  { key: "about", href: "/about" },
  { key: "help", href: "/help" },
  { key: "contact", href: "/contact" },
] as const;

export type NavKey = (typeof navItems)[number]["key"];
