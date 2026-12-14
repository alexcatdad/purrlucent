import { LitElement, html, nothing } from "lit";
import { styles } from "./icon.css.ts";
import {
  backGlyph,
  closeGlyph,
  errorGlyph,
  successGlyph,
  warningGlyph,
} from "../../behaviors/glyphs.ts";
const glyphs = {
  back: backGlyph,
  close: closeGlyph,
  error: errorGlyph,
  success: successGlyph,
  warning: warningGlyph,
};
/**
 * Sizes an inline SVG to match nearby controls. Decorative by default.
 * Give a standalone icon a label. With adjacent text, keep the icon decorative.
 * @attr {string} name - Built-in glyph, one of back, close, error, success or warning. Omit for slotted artwork.
 * @attr {string} size - sm, md (default) or lg.
 * @attr {string} label - Accessible name when the icon carries meaning.
 * @slot - A non-interactive SVG with a viewBox.
 */
export class PlIcon extends LitElement {
  static override styles = styles;

  static override properties = {
    name: { reflect: true },
    size: { reflect: true },
    label: {},
  };
  declare name: keyof typeof glyphs | undefined;
  declare size: "sm" | "md" | "lg";
  declare label: string;
  constructor() {
    super();
    this.label = "";
    this.size = "md";
  }
  override render() {
    const label = this.label?.trim();
    return html`<span
      role=${label ? "img" : nothing}
      aria-label=${label || nothing}
      aria-hidden=${label ? nothing : "true"}
      >${this.name && Object.hasOwn(glyphs, this.name) ? glyphs[this.name] : html`<span aria-hidden="true"><slot></slot></span>`}</span
    >`;
  }
}
customElements.define("pl-icon", PlIcon);
declare global {
  interface HTMLElementTagNameMap {
    "pl-icon": PlIcon;
  }
}
