import { LitElement, html } from "lit";
import { styles } from "./async-button.css.ts";
import "../button/button.ts";
/**
 * Runs an application-provided action once per activation. The button keeps focus while busy and can retry after failure. Assign a promise-returning function to the action property.
 * @property {(signal: AbortSignal) => Promise<unknown>} action - Called on activation with a signal aborted when the button disconnects.
 * @attr {boolean} disabled - Prevents activation.
 * @slot - Idle button label.
 * @slot pending - Progress label, replacing the idle label when supplied.
 * @slot success - Success label, replacing the idle label when supplied.
 * @slot error - Failure or retry label, replacing the idle label when supplied.
 * @fires {CustomEvent<unknown>} pl-success - The action resolved. Detail is the result.
 * @fires {CustomEvent<unknown>} pl-error - The action failed. Detail is the thrown error.
 */
export class PlAsyncButton extends LitElement {
  static override styles = styles;

  static override properties = {
    action: { attribute: false },
    disabled: { type: Boolean, reflect: true },
    _state: { state: true },
  };
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  declare action: ((signal: AbortSignal) => Promise<unknown>) | undefined;
  declare disabled: boolean;
  declare private _state: "idle" | "pending" | "success" | "error";
  #request?: AbortController;
  constructor() {
    super();
    this.disabled = false;
    this._state = "idle";
  }
  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#request?.abort();
    this._state = "idle";
  }
  async #run() {
    if (!this.action || this.disabled || this._state === "pending") return;
    const request = (this.#request = new AbortController());
    this._state = "pending";
    let detail: unknown;
    let state: "success" | "error";
    try {
      detail = await this.action(request.signal);
      state = "success";
    } catch (error) {
      detail = error;
      state = "error";
    }
    if (request.signal.aborted) return;
    this._state = state;
    const options = { detail, bubbles: true, composed: true };
    if (state === "success")
      this.dispatchEvent(new CustomEvent("pl-success", options));
    else this.dispatchEvent(new CustomEvent("pl-error", options));
  }
  override render() {
    const idle = html`<slot></slot>`;
    return html`<pl-button
      variant="primary"
      ?disabled=${this.disabled || !this.action}
      ?busy=${this._state === "pending"}
      @pl-press=${this.#run}
      ><span aria-live="polite"
        >${this._state === "idle" ? idle : html`<slot name=${this._state}>${idle}</slot>`}</span
      ></pl-button
    >`;
  }
}
customElements.define("pl-async-button", PlAsyncButton);
declare global {
  interface HTMLElementTagNameMap {
    "pl-async-button": PlAsyncButton;
  }
}
