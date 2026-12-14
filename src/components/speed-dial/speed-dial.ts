import { LitElement, html, svg, type PropertyValues } from "lit";
import { AnchoredController } from "../../behaviors/anchored.ts";
import { DismissController } from "../../behaviors/dismiss.ts";
import { messages } from "../../behaviors/locale.ts";
import { fabStyles } from "../fab/fab.css.ts";
import { speedDialStyles } from "./speed-dial.css.ts";

const more = svg`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" />
</svg>`;

/**
 * A floating button that reveals a small group of related actions. Place it
 * beside the content the actions affect. The trigger retains focus on open,
 * and Tab reaches the actions in order. Escape closes and returns focus.
 *
 * @attr {string} label - The trigger and group name. Defaults to the page language's text, in English "Show options".
 * @attr {boolean} open - The actions are shown.
 * @slot - The actions, as buttons or links.
 * @slot icon - A decorative svg for the trigger. Defaults to an ellipsis.
 * @csspart button - The native button.
 * @csspart actions - The action group.
 * @fires {CustomEvent<{ open: boolean }>} pl-toggle - The group opened or closed.
 */
export class PlSpeedDial extends LitElement {
  static override styles = [fabStyles, speedDialStyles];
  static override properties = {
    label: {},
    open: { type: Boolean, reflect: true },
  };

  declare label: string;
  declare open: boolean;

  readonly #anchored = new AnchoredController(this, {
    anchor: () => this.#button,
    panel: () =>
      this.renderRoot.querySelector<HTMLElement>('[part="actions"]')!,
    placement: () => "top-end",
  });

  get #button() {
    return this.renderRoot.querySelector<HTMLButtonElement>('[part="button"]')!;
  }

  constructor() {
    super();
    this.label = "";
    this.open = false;
    new DismissController(this, {
      enabled: () => this.open,
      onDismiss: (reason) => {
        if (reason === "outside") this.open = false;
      },
    });
    this.addEventListener("keydown", (event) => {
      if (!this.open || event.key !== "Escape" || event.defaultPrevented)
        return;
      event.preventDefault();
      event.stopPropagation();
      this.open = false;
      this.#button.focus();
    });
    this.addEventListener("focusout", (event) => {
      const next = event.relatedTarget;
      if (next instanceof Node && !this.contains(next)) this.open = false;
    });
  }

  override connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated && this.open) this.#anchored.show();
  }

  protected override updated(changed: PropertyValues<this>) {
    if (!changed.has("open")) return;
    if (this.open) {
      this.#anchored.show();
    } else {
      const { activeElement } = this.getRootNode() as Document | ShadowRoot;
      if (activeElement !== this && this.contains(activeElement))
        this.#button.focus();
      this.#anchored.hide();
    }
    if (changed.get("open") !== undefined) {
      this.dispatchEvent(
        new CustomEvent("pl-toggle", {
          detail: { open: this.open },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  #activate(event: MouseEvent) {
    const action = event
      .composedPath()
      .find(
        (el) =>
          el instanceof HTMLElement && el.matches("a[href], button, pl-button"),
      );
    if (
      action instanceof HTMLElement &&
      !action.matches(":disabled, [aria-disabled=true], [disabled], [busy]")
    ) {
      this.open = false;
    }
  }

  override render() {
    const label = this.label || messages(this).showOptions;
    return html`<button
        part="button"
        type="button"
        aria-label=${label}
        aria-expanded=${String(this.open)}
        aria-controls="actions"
        @click=${() => (this.open = !this.open)}
      >
        <slot name="icon" aria-hidden="true">${more}</slot>
      </button>
      <div
        part="actions"
        id="actions"
        role="group"
        aria-label=${label}
        popover="manual"
      >
        <slot @click=${this.#activate}></slot>
      </div>`;
  }
}

customElements.define("pl-speed-dial", PlSpeedDial);

declare global {
  interface HTMLElementTagNameMap {
    "pl-speed-dial": PlSpeedDial;
  }
}
