import { css } from "lit";
import { NativeTemporalPicker } from "./native-temporal-picker.ts";

/**
 * A field for a local time of day. The browser provides the editing and picker
 * interface, including its locale and keyboard conventions. The field value
 * uses 24-hour time even when the browser displays a 12-hour clock.
 * It participates in forms and a reset restores the starting value.
 *
 * @attr {string} value - The starting time, `HH:mm` with optional seconds and fractional seconds. The `value` property holds the current time, or an empty string.
 * @attr {string} label - The accessible name when there is no slotted label. A native `<label for>` can also name the field.
 * @attr {string} name - The name used in form submission.
 * @attr {string} min - The earliest allowed time. A minimum later than the maximum accepts a range that crosses midnight.
 * @attr {string} max - The latest allowed time.
 * @attr {string} step - The increment in seconds. Defaults to 60. Use `any` to accept any valid time.
 * @attr {boolean} required - The form is invalid while the field is empty.
 * @attr {boolean} readonly - The time can be read but cannot be edited.
 * @attr {boolean} disabled - No focus, no editing, and no form value.
 * @attr {string} size - `sm`, `md` (default), `lg` or `xl`.
 * @slot - The visible label.
 * @csspart label - The visible label.
 * @csspart field - The shell around the native input.
 * @csspart control - The native time input.
 * @csspart message - The validation message.
 * @fires {CustomEvent<{ value: string }>} pl-input - The time changed through the native control. `detail.value` holds it.
 * @fires {CustomEvent<{ value: string }>} pl-change - The native control committed an edit. `detail.value` holds the new time.
 * @fires input - The native input event after `pl-input`.
 * @fires change - A native-style change event after `pl-change`.
 */
export class PlTimePicker extends NativeTemporalPicker {
  protected override readonly inputType = "time";
  static override styles = [
    ...NativeTemporalPicker.styles,
    css`
      :host {
        inline-size: calc(var(--pl-spacing) * 56);
      }
    `,
  ];
}

customElements.define("pl-time-picker", PlTimePicker);

declare global {
  interface HTMLElementTagNameMap {
    "pl-time-picker": PlTimePicker;
  }
}
