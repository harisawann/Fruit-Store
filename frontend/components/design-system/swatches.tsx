import { contrastRatio } from "@/utils/contrast";

interface Swatch {
  name: string;
  token: string;
  hex: string;
  note: string;
}

const brand: Swatch[] = [
  { name: "Brand yellow", token: "brand", hex: "#F2B705", note: "Exact. Important buttons, highlights, selected states" },
  { name: "Dark green", token: "forest", hex: "#123B32", note: "Exact. Headings, secondary buttons, footer" },
  { name: "Black", token: "ink", hex: "#000000", note: "Exact. Body text" },
  { name: "White", token: "paper", hex: "#FFFFFF", note: "Exact. Cards, inputs" },
  { name: "Light background", token: "canvas", hex: "#FAFAF7", note: "Exact. Page background" },
  { name: "Border", token: "line", hex: "#E5E7EB", note: "Exact. Dividers and card edges (decorative)" },
  { name: "Secondary text", token: "muted", hex: "#6B7280", note: "Exact. Captions; also form control borders" },
];

const derived: Swatch[] = [
  { name: "Yellow hover", token: "brand-hover", hex: "#D9A304", note: "Derived" },
  { name: "Yellow soft", token: "brand-soft", hex: "#FEF4CC", note: "Derived. Active nav item, icon discs" },
  { name: "Green hover", token: "forest-hover", hex: "#0C2A23", note: "Derived" },
  { name: "Green soft", token: "forest-soft", hex: "#E6EEEB", note: "Derived. Hover backgrounds" },
  { name: "Success", token: "success", hex: "#067647", note: "Derived. Fresh/available" },
  { name: "Danger", token: "danger", hex: "#B42318", note: "Derived. Errors" },
  { name: "Warning", token: "warning", hex: "#7A4F00", note: "Derived. Low stock, caution" },
];

function ratioAgainst(hex: string) {
  const onWhite = contrastRatio("#000000", hex) > contrastRatio("#FFFFFF", hex);
  return { text: onWhite ? "#000000" : "#FFFFFF", ratio: Math.max(contrastRatio("#000000", hex), contrastRatio("#FFFFFF", hex)) };
}

function Group({ title, items }: { title: string; items: Swatch[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-sans text-lg">{title}</h3>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => {
          const { text, ratio } = ratioAgainst(s.hex);
          return (
            <li key={s.token} className="overflow-hidden rounded-xl border border-line bg-paper">
              <div className="flex h-20 items-end p-3 text-sm font-semibold" style={{ backgroundColor: s.hex, color: text }}>
                {s.hex} · {ratio.toFixed(1)}:1
              </div>
              <div className="p-3 text-sm">
                <p className="font-semibold">{s.name}</p>
                <p className="text-muted">
                  <code>{s.token}</code>. {s.note}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Swatches() {
  return (
    <div className="space-y-8">
      <Group title="Brand and neutrals (exact values from the specification)" items={brand} />
      <Group title="Derived shades (contrast-tested)" items={derived} />
    </div>
  );
}
