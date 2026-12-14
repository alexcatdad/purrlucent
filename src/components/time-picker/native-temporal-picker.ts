import { LitElement, css, html, nothing } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { AriaWatch, forwardAria } from "../../behaviors/aria-forward.ts";
import {
  fieldMessage,
  syncFieldMessage,
} from "../../behaviors/field-message.ts";
import { labelText } from "../../behaviors/labels.ts";
import { LensController } from "../../behaviors/lens.ts";
import { fireNative } from "../../behaviors/native-events.ts";
import { fieldStyles } from "../input/input.css.ts";

/** @internal The form bridge for both native temporal input types. */
export abstract class NativeTemporalPicker extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = [
    fieldStyles,
    css`
      :host {
        max-inline-size: 100%;
      }

      [part="control"] {
        appearance: auto;
      }
    `,
  ];
  static override properties = {
    value: { noAccessor: true },
    label: {},
    size: { reflect: true },
    name: { reflect: true },
    min: {},
    max: {},
    step: {},
    required: { type: Boolean, reflect: true },
    readonly: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare label: string | undefined;
  declare size: "sm" | "md" | "lg" | "xl";
  declare name: string;
  declare min: string | undefined;
  declare max: string | undefined;
  declare step: string | number | undefined;
  declare required: boolean;
  declare readonly: boolean;
  declare disabled: boolean;
  protected abstract readonly inputType: "time" | "datetime-local";

  readonly #internals = this.attachInternals();
  readonly #labelWatch = new MutationObserver(() => this.requestUpdate());
  readonly #ariaWatch = new AriaWatch(this, () => this.#sync());
  #initialValue = "";
  #touched = false;
  #custom = "";

  constructor() {
    super();
    new LensController(this, "[part=field]");
    this.addEventListener("invalid", this.#markTouched);
    this.addEventListener("focusin", () => this.requestUpdate());
    this.size = "md";
    this.name = "";
    this.required = false;
    this.readonly = false;
    this.disabled = false;
  }

  get #input() {
    return this.renderRoot?.querySelector<HTMLInputElement>("#control");
  }

  get value() {
    return this.#input?.value ?? this.#initialValue;
  }

  set value(value: string) {
    const next = value ?? "";
    const input = this.#input;
    if (input) {
      input.value = next;
      this.#sync();
    } else {
      this.#initialValue = next;
    }
    this.requestUpdate();
  }

  get form() {
    return this.#internals.form;
  }

  get labels() {
    return this.#internals.labels;
  }

  get validity() {
    return this.#internals.validity;
  }

  get validationMessage() {
    return this.#internals.validationMessage;
  }

  get willValidate() {
    return this.#internals.willValidate;
  }

  checkValidity() {
    return this.#internals.checkValidity();
  }

  reportValidity() {
    return this.#internals.reportValidity();
  }

  setCustomValidity(message: string) {
    this.#custom = message;
    this.#sync();
  }

  override connectedCallback() {
    super.connectedCallback();
    this.#labelWatch.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    this.#ariaWatch.observe();
    this.requestUpdate();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#labelWatch.disconnect();
    this.#ariaWatch.disconnect();
  }

  formResetCallback() {
    this.#touched = false;
    this.value = this.getAttribute("value") ?? "";
  }

  formDisabledCallback() {
    // Attribute reflection may call this while Lit is updating.
    queueMicrotask(() => this.requestUpdate());
  }

  formStateRestoreCallback(state: string) {
    this.value = state;
  }

  protected override firstUpdated() {
    this.#input!.value = this.#initialValue;
  }

  protected override updated() {
    const states = this.#internals.states;
    if (this.#hasSlottedLabel) states.add("labelled");
    else states.delete("labelled");
    this.#sync();
  }

  get #hasSlottedLabel() {
    return !!this.textContent?.trim();
  }

  #sync() {
    const input = this.#input;
    if (!input) return;
    input.setCustomValidity(this.#custom);
    this.#internals.setFormValue(input.value);
    if (input.willValidate)
      this.#internals.setValidity(
        input.validity,
        input.validationMessage,
        input,
      );
    else this.#internals.setValidity({});

    const invalid =
      input.willValidate && this.#touched && !input.validity.valid;
    if (invalid) {
      this.#internals.states.add("user-invalid");
      input.setAttribute("aria-invalid", "true");
    } else {
      this.#internals.states.delete("user-invalid");
      input.removeAttribute("aria-invalid");
    }
    forwardAria(this, input);
    syncFieldMessage(this.renderRoot as ShadowRoot, input, invalid);
  }

  #markTouched = () => {
    this.#touched = true;
    this.#sync();
  };

  #emit(name: "pl-input" | "pl-change") {
    this.dispatchEvent(
      new CustomEvent(name, {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #onInput = () => {
    this.#sync();
    this.#emit("pl-input");
  };

  #onChange = (event: Event) => {
    event.stopPropagation();
    this.#markTouched();
    this.#emit("pl-change");
    fireNative(this, "change");
  };

  override render() {
    return html`
      <label part="label" for="control"><slot></slot></label>
      <div part="field">
        <input
          id="control"
          part="control"
          type=${this.inputType}
          aria-label=${
            this.#hasSlottedLabel
              ? nothing
              : ifDefined(this.label || labelText(this.labels))
          }
          value=${this.getAttribute("value") ?? ""}
          min=${ifDefined(this.min)}
          max=${ifDefined(this.max)}
          step=${ifDefined(this.step)}
          ?required=${this.required}
          ?readonly=${this.readonly}
          ?disabled=${this.disabled || this.matches(":disabled")}
          @input=${this.#onInput}
          @change=${this.#onChange}
          @blur=${this.#markTouched}
        />
      </div>
      ${fieldMessage}
    `;
  }
}
