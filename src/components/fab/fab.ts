import { LitElement, html, nothing, svg } from "lit";
import { fabStyles } from "./fab.css.ts";

const plus = svg`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" aria-hidden="true">
  <path d="M12 5v14M5 12h14" />
</svg>`;

/**
 * A floating button for the main action in a view. Place it where it can be
 * reached without covering content. The button exposes its label in either
 * size, and app code handles the action.
 *
 * @attr {string} label - The name of the action. Required for every button.
 * @attr {boolean} extended - Shows the label beside the icon.
 * @attr {boolean} disabled - Disables the action.
 * @slot icon - A decorative svg for the action. Defaults to a plus.
 * @csspart button - The native button.
 * @fires pl-press - The button was activated.
 */
export class PlFab extends LitElement {
  static override styles = fabStyles;
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override properties = {
    label: {},
    extended: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare label: string;
  declare extended: boolean;
  declare disabled: boolean;

  constructor() {
    super();
    this.label = "";
    this.extended = false;
    this.disabled = false;
  }

  #press() {
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent("pl-press", { bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`<button
      part="button"
      type="button"
      aria-label=${this.extended ? nothing : this.label || nothing}
      ?disabled=${this.disabled}
      @click=${this.#press}
    >
      <slot name="icon" aria-hidden="true">${plus}</slot>
      ${this.extended ? html`<span>${this.label}</span>` : nothing}
    </button>`;
  }
}

customElements.define("pl-fab", PlFab);

declare global {
  interface HTMLElementTagNameMap {
    "pl-fab": PlFab;
  }
}
