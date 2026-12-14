import { LitElement, html, nothing } from "lit";
import { closeGlyph } from "../../behaviors/glyphs.ts";
import { messages } from "../../behaviors/locale.ts";
import { chipStyles } from "./chip.css.ts";

/**
 * A compact label for a tag or filter. A selectable chip is a toggle button
 * with a stable name and aria-pressed state. A removable chip has a separate
 * button so removing the chip does not toggle it.
 *
 * @attr {boolean} selectable - Makes the label a toggle button.
 * @attr {boolean} selected - The toggle's current state.
 * @attr {boolean} removable - Shows a remove button named for the chip.
 * @attr {boolean} disabled - Disables both actions.
 * @fires {CustomEvent<{selected: boolean}>} pl-change - A selection change with its proposed state. Cancel it to keep the current state.
 * @fires pl-remove - The remove button was activated. The app removes the chip and chooses where focus goes next.
 * @slot - The chip's label text. Keep it short and descriptive.
 * @csspart label - The label or toggle button.
 * @csspart remove - The remove button.
 */
export class PlChip extends LitElement {
  static override styles = chipStyles;
  static override properties = {
    selectable: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    removable: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare selectable: boolean;
  declare selected: boolean;
  declare removable: boolean;
  declare disabled: boolean;

  // A text edit in an assigned node does not fire slotchange.
  readonly #labelChanges = new MutationObserver(() => this.requestUpdate());

  constructor() {
    super();
    this.selectable = false;
    this.selected = false;
    this.removable = false;
    this.disabled = false;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.#labelChanges.observe(this, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    this.requestUpdate();
  }

  override disconnectedCallback() {
    this.#labelChanges.disconnect();
    super.disconnectedCallback();
  }

  #change() {
    if (this.disabled) return;
    const selected = !this.selected;
    const accepted = this.dispatchEvent(
      new CustomEvent("pl-change", {
        detail: { selected },
        bubbles: true,
        composed: true,
        cancelable: true,
      }),
    );
    if (accepted) this.selected = selected;
  }

  #remove() {
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent("pl-remove", { bubbles: true, composed: true }),
    );
  }

  override render() {
    const label = html`<slot></slot>`;
    return html`${
      this.selectable
        ? html`<button
            part="label"
            type="button"
            aria-pressed=${String(this.selected)}
            ?disabled=${this.disabled}
            @click=${this.#change}
          >
            ${label}
          </button>`
        : html`<span part="label">${label}</span>`
    }${
      this.removable
        ? html`<button
            part="remove"
            type="button"
            aria-label=${messages(this).removeOption.replace("{label}", () => this.textContent.trim())}
            ?disabled=${this.disabled}
            @click=${this.#remove}
          >
            ${closeGlyph}
          </button>`
        : nothing
    }`;
  }
}

customElements.define("pl-chip", PlChip);

declare global {
  interface HTMLElementTagNameMap {
    "pl-chip": PlChip;
  }
}
