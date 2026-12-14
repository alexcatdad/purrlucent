import { css } from "lit";
import { NativeTemporalPicker } from "../time-picker/native-temporal-picker.ts";

/**
 * A field for a date and time together. The browser provides locale-aware
 * editing, keyboard navigation and a native picker where supported. The value
 * represents wall-clock time, with no time zone or UTC offset.
 * It participates in forms and a reset restores the starting value.
 *
 * @attr {string} value - The starting local date and time, `yyyy-mm-ddTHH:mm` with optional seconds and fractional seconds. The `value` property holds the current date and time, or an empty string.
 * @attr {string} label - The accessible name when there is no slotted label. A native `<label for>` can also name the field.
 * @attr {string} name - The name used in form submission.
 * @attr {string} min - The earliest allowed local date and time.
 * @attr {string} max - The latest allowed local date and time.
 * @attr {string} step - The increment in seconds. Defaults to 60. Use `any` to accept any valid date and time.
 * @attr {boolean} required - The form is invalid while the field is empty.
 * @attr {boolean} readonly - The date and time can be read but cannot be edited.
 * @attr {boolean} disabled - No focus, no editing, and no form value.
 * @attr {string} size - `sm`, `md` (default), `lg` or `xl`.
 * @slot - The visible label.
 * @csspart label - The visible label.
 * @csspart field - The shell around the native input.
 * @csspart control - The native date and time input.
 * @csspart message - The validation message.
 * @fires {CustomEvent<{ value: string }>} pl-input - The date and time changed through the native control. `detail.value` holds it.
 * @fires {CustomEvent<{ value: string }>} pl-change - The native control committed an edit. `detail.value` holds the new date and time.
 * @fires input - The native input event after `pl-input`.
 * @fires change - A native-style change event after `pl-change`.
 */
export class PlDateTimePicker extends NativeTemporalPicker {
  protected override readonly inputType = "datetime-local";
  static override styles = [
    ...NativeTemporalPicker.styles,
    css`
      :host {
        inline-size: calc(var(--pl-spacing) * 76);
      }
    `,
  ];
}

customElements.define("pl-date-time-picker", PlDateTimePicker);

declare global {
  interface HTMLElementTagNameMap {
    "pl-date-time-picker": PlDateTimePicker;
  }
}
