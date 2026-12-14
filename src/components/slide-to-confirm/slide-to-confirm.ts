import { html, LitElement, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import "../button/button.ts";
import type { PlButton } from "../button/button.ts";
import {
  reachedConfirmation,
  slideProgress,
} from "./slide-to-confirm-model.ts";
import { slideToConfirmStyles } from "./slide-to-confirm.css.ts";

type ConfirmationSource = "drag" | "button";

type Drag = {
  id: number;
  start: number;
  travel: number;
  rtl: boolean;
  thumb: HTMLElement;
};

/**
 * Confirms an action when the thumb is dragged at least 90% toward the
 * inline end and released. A separate button opens a keyboard- and
 * pointer-operable Confirm/Cancel step without a drag. Destructive mode
 * requires that explicit final confirmation after a completed drag as well.
 * Releasing early or interrupting the drag resets it. Escape dismisses the
 * confirmation step and returns focus to the non-drag button.
 *
 * @attr {string} label - The visible instruction and accessible group name. Defaults to "Slide to confirm".
 * @attr {string} alternative-label - The text of the non-drag button. Defaults to "Confirm without dragging".
 * @attr {string} confirm-label - The text of the final confirmation button. Defaults to "Confirm".
 * @attr {string} cancel-label - The text of the button that dismisses confirmation. Defaults to "Cancel".
 * @attr {boolean} destructive - Requires the final confirmation after a drag and marks the confirm button as destructive.
 * @attr {boolean} disabled - Disables both ways to confirm.
 * @csspart track - The drag track.
 * @csspart thumb - The draggable thumb.
 * @csspart actions - The wrapper of the non-drag actions.
 * @csspart alternative - The button that starts confirmation without dragging.
 * @csspart confirm - The final confirmation button.
 * @csspart cancel - The button that dismisses confirmation.
 * @fires {CustomEvent<{ source: "drag" | "button" }>} pl-confirm - The user confirmed the action. The source identifies the route that started confirmation.
 */
export class PlSlideToConfirm extends LitElement {
  static override styles = slideToConfirmStyles;
  static override properties = {
    label: { useDefault: true },
    alternativeLabel: { attribute: "alternative-label", useDefault: true },
    confirmLabel: { attribute: "confirm-label", useDefault: true },
    cancelLabel: { attribute: "cancel-label", useDefault: true },
    destructive: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare label: string;
  declare alternativeLabel: string;
  declare confirmLabel: string;
  declare cancelLabel: string;
  declare destructive: boolean;
  declare disabled: boolean;

  #drag: Drag | undefined;
  #progress = 0;
  #pending: ConfirmationSource | undefined;

  constructor() {
    super();
    this.label = "Slide to confirm";
    this.alternativeLabel = "Confirm without dragging";
    this.confirmLabel = "Confirm";
    this.cancelLabel = "Cancel";
    this.destructive = false;
    this.disabled = false;
  }

  protected override willUpdate() {
    if (!this.disabled) return;
    this.#pending = undefined;
    this.#resetDrag();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#pending = undefined;
    this.#resetDrag();
    this.requestUpdate();
  }

  #resetDrag() {
    const drag = this.#drag;
    this.#drag = undefined;
    this.#progress = 0;
    if (drag?.thumb.hasPointerCapture(drag.id))
      drag.thumb.releasePointerCapture(drag.id);
  }

  #start = (event: PointerEvent) => {
    if (
      this.disabled ||
      this.#pending ||
      this.#drag ||
      event.button !== 0 ||
      !event.isPrimary
    )
      return;
    const thumb = event.currentTarget as HTMLElement;
    const track = thumb.parentElement!;
    const travel =
      track.getBoundingClientRect().width - thumb.getBoundingClientRect().width;
    if (travel <= 0) return;
    thumb.setPointerCapture(event.pointerId);
    this.#drag = {
      id: event.pointerId,
      start: event.clientX,
      travel,
      rtl: getComputedStyle(track).direction === "rtl",
      thumb,
    };
  };

  #move = (event: PointerEvent) => {
    const drag = this.#drag;
    if (drag?.id !== event.pointerId) return;
    this.#progress = slideProgress(
      event.clientX - drag.start,
      drag.travel,
      drag.rtl,
    );
    this.requestUpdate();
  };

  #release = (event: PointerEvent) => {
    const drag = this.#drag;
    if (drag?.id !== event.pointerId) return;
    const progress = slideProgress(
      event.clientX - drag.start,
      drag.travel,
      drag.rtl,
    );
    this.#resetDrag();
    this.requestUpdate();
    if (this.disabled || !reachedConfirmation(progress)) return;
    if (this.destructive) this.#prepare("drag");
    else this.#confirm("drag");
  };

  #cancelDrag = (event: PointerEvent) => {
    if (this.#drag?.id !== event.pointerId) return;
    this.#resetDrag();
    this.requestUpdate();
  };

  async #focus(part: "alternative" | "cancel") {
    await this.updateComplete;
    const button = this.renderRoot.querySelector<PlButton>(`[part="${part}"]`);
    await button?.updateComplete;
    if (this.isConnected && !this.disabled) button?.focus();
  }

  #prepare(source: ConfirmationSource) {
    if (this.disabled || this.#pending) return;
    this.#resetDrag();
    this.#pending = source;
    this.requestUpdate();
    void this.#focus("cancel");
  }

  #confirm(source: ConfirmationSource) {
    if (this.disabled) return;
    const restoreFocus = this.#pending !== undefined;
    this.#pending = undefined;
    this.requestUpdate();
    this.dispatchEvent(
      new CustomEvent("pl-confirm", {
        detail: { source },
        bubbles: true,
        composed: true,
      }),
    );
    if (restoreFocus) void this.#focus("alternative");
  }

  #alternative = (event: Event) => {
    event.stopPropagation();
    this.#prepare("button");
  };

  #commit = (event: Event) => {
    event.stopPropagation();
    if (this.#pending) this.#confirm(this.#pending);
  };

  #cancel = (event: Event) => {
    event.stopPropagation();
    this.#pending = undefined;
    this.requestUpdate();
    void this.#focus("alternative");
  };

  #onKeydown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !this.#pending) return;
    event.preventDefault();
    this.#cancel(event);
  };

  override render() {
    const label = this.label || "Slide to confirm";
    return html`
      <div role="group" aria-label=${label} @keydown=${this.#onKeydown}>
        <div
          part="track"
          aria-hidden="true"
          style=${styleMap({ "--_progress": this.#progress })}
        >
          <span>${label}</span>
          <div
            part="thumb"
            @pointerdown=${this.#start}
            @pointermove=${this.#move}
            @pointerup=${this.#release}
            @pointercancel=${this.#cancelDrag}
            @lostpointercapture=${this.#cancelDrag}
          >
            <span>→</span>
          </div>
        </div>
        <div part="actions">
          <pl-button
            part="alternative"
            ?disabled=${this.disabled || Boolean(this.#pending)}
            @pl-press=${this.#alternative}
            >${this.alternativeLabel || "Confirm without dragging"}</pl-button
          >
          ${
            this.#pending
              ? html`
                  <div class="confirmation">
                    <pl-button part="cancel" @pl-press=${this.#cancel}
                      >${this.cancelLabel || "Cancel"}</pl-button
                    >
                    <pl-button
                      part="confirm"
                      ?destructive=${this.destructive}
                      @pl-press=${this.#commit}
                      >${this.confirmLabel || "Confirm"}</pl-button
                    >
                  </div>
                `
              : nothing
          }
        </div>
      </div>
    `;
  }
}

customElements.define("pl-slide-to-confirm", PlSlideToConfirm);

declare global {
  interface HTMLElementTagNameMap {
    "pl-slide-to-confirm": PlSlideToConfirm;
  }
}
