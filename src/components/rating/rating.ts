import { live } from "lit/directives/live.js";
import { LitElement, html } from "lit";
import { styles } from "./rating.css.ts";
import { fireNative } from "../../behaviors/native-events.ts";
import { localeOf } from "../../behaviors/locale.ts";
/**
 * A whole-star rating with one native radio button per choice. Choose a value with the arrow keys or a pointer. Give the group a visible label.
 * @attr {string} label - The group legend.
 * @attr {number} value - Selected rating. Zero means no selection and submits no value.
 * @attr {number} max - Number of stars from 1 to 10. Defaults to 5.
 * @attr {string} name - The form entry name.
 * @attr {boolean} disabled - Prevents changes and submission.
 * @fires {CustomEvent<{value: number}>} pl-change - A new value was selected.
 * @fires input - Follows pl-change.
 * @fires change - Follows input.
 */
export class PlRating extends LitElement {
  static override styles = styles;

  static formAssociated = true;
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override properties = {
    value: { type: Number },
    max: { type: Number },
    label: {},
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  declare value: number;
  declare max: number;
  declare label: string;
  declare name: string;
  declare disabled: boolean;
  readonly #internals = this.attachInternals();
  #off = false;
  constructor() {
    super();
    this.max = 5;
    this.value = 0;
    this.label = "";
    this.name = "";
    this.disabled = false;
  }
  get form() {
    return this.#internals.form;
  }
  formDisabledCallback(disabled: boolean) {
    this.#off = disabled;
    this.requestUpdate();
  }
  formResetCallback() {
    this.#restore(Number(this.getAttribute("value")));
  }
  formStateRestoreCallback(state: string) {
    this.#restore(Number(state));
  }
  #restore(value: number) {
    this.value = value;
    this.#normalizeAndSync();
  }
  protected override willUpdate() {
    this.#normalizeAndSync();
  }
  #normalizeAndSync() {
    this.max = Number.isFinite(this.max)
      ? Math.min(10, Math.max(1, Math.trunc(this.max)))
      : 5;
    this.value = Number.isFinite(this.value)
      ? Math.min(this.max, Math.max(0, Math.trunc(this.value)))
      : 0;
    this.#sync();
  }
  #sync() {
    this.#internals.setFormValue(this.value ? String(this.value) : null);
  }
  #change = (event: Event) => {
    event.stopPropagation();
    const radio = event.currentTarget as HTMLInputElement;
    if (!radio.checked || this.#off || this.disabled) return;
    this.value = Number(radio.value);
    this.#sync();
    this.dispatchEvent(
      new CustomEvent("pl-change", {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
    fireNative(this, "input", "change");
  };
  override render() {
    const format = new Intl.NumberFormat(localeOf(this));
    return html`<fieldset ?disabled=${this.disabled || this.#off}>
      <legend>${this.label}</legend>
      <div>
        ${Array.from(
          { length: this.max },
          (_, i) =>
            html`<label>
              <input
                type="radio"
                name="rating"
                value=${i + 1}
                .checked=${live(this.value === i + 1)}
                aria-label=${format.format(i + 1)}
                @input=${(event: Event) => event.stopPropagation()}
                @change=${this.#change}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                class=${i < this.value ? "filled" : ""}
              >
                <path
                  d="M12 2 15 8.5 22 9.5 17 14.5 18.2 22 12 18.3 5.8 22 7 14.5 2 9.5 9 8.5Z"
                />
              </svg>
            </label>`,
        )}
      </div>
    </fieldset>`;
  }
}
customElements.define("pl-rating", PlRating);
declare global {
  interface HTMLElementTagNameMap {
    "pl-rating": PlRating;
  }
}
