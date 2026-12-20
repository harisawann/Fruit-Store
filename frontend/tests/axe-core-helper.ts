import axeCore from "axe-core";

/** Runs axe-core on a DOM node. Colour-contrast is covered by tests/contrast.test.ts because jsdom has no layout. */
export async function axe(node: Element) {
  return axeCore.run(node, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
}
