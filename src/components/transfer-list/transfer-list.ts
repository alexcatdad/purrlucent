import { html, LitElement } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { fireNative } from "../../behaviors/native-events.ts";
import "../button/button.ts";
import {
  partitionOptions,
  transferOptions,
  type TransferOption,
  type TransferSide,
} from "./transfer-list-model.ts";
import { transferListStyles } from "./transfer-list.css.ts";

export type { TransferOption } from "./transfer-list-model.ts";

const sides = ["available", "selected"] as const;

/**
 * Moves options between two lists. Use standard multi-select keys to select
 * rows, then activate the button for the destination. After a move the
 * destination list gets focus and highlights the moved rows. Both lists
 * follow the original order of `options`. Disabled options stay where the
 * application placed them.
 *
 * @attr {TransferOption[]} options - An array of unique values, their labels, and optional disabled states. In HTML, pass a JSON array.
 * @attr {string[]} value - The values in the Selected column. In HTML, pass a JSON array.
 * @attr {string} label - The visible name of the group. Defaults to "Transfer items".
 * @attr {string} available-label - The name of the source list. Defaults to "Available".
 * @attr {string} selected-label - The name of the destination list. Defaults to "Selected".
 * @attr {string} add-label - The label of the button that moves rows to Selected.
 * @attr {string} remove-label - The label of the button that moves rows to Available.
 * @attr {boolean} disabled - Disables both lists and both move buttons.
 * @csspart group - The native fieldset.
 * @csspart legend - The group label.
 * @csspart available - The Available listbox.
 * @csspart selected - The Selected listbox.
 * @csspart actions - The wrapper of the move buttons.
 * @csspart add - The button that moves rows to Selected.
 * @csspart remove - The button that moves rows to Available.
 * @fires {CustomEvent<{ value: string[], moved: string[], from: "available" | "selected" }>} pl-change - A user moved rows. Detail includes the new value and the IDs and origin of the rows moved.
 * @fires input - After pl-change.
 * @fires change - After input.
 */
export class PlTransferList extends LitElement {
  static override styles = transferListStyles;
  static override properties = {
    options: { type: Array, useDefault: true },
    value: { type: Array, useDefault: true },
    label: { useDefault: true },
    availableLabel: { attribute: "available-label", useDefault: true },
    selectedLabel: { attribute: "selected-label", useDefault: true },
    addLabel: { attribute: "add-label", useDefault: true },
    removeLabel: { attribute: "remove-label", useDefault: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare options: readonly TransferOption[];
  declare value: readonly string[];
  declare label: string;
  declare availableLabel: string;
  declare selectedLabel: string;
  declare addLabel: string;
  declare removeLabel: string;
  declare disabled: boolean;

  #lists = partitionOptions([], []);
  #marked: Record<TransferSide, Set<string>> = {
    available: new Set(),
    selected: new Set(),
  };

  constructor() {
    super();
    this.options = [];
    this.value = [];
    this.label = "Transfer items";
    this.availableLabel = "Available";
    this.selectedLabel = "Selected";
    this.addLabel = "Move to selected";
    this.removeLabel = "Move to available";
    this.disabled = false;
  }

  protected override willUpdate() {
    this.#lists = partitionOptions(this.#options, this.#value);
    for (const side of sides) {
      this.#marked[side] = new Set(
        this.#lists[side]
          .filter(
            (option) =>
              !option.disabled && this.#marked[side].has(option.value),
          )
          .map((option) => option.value),
      );
    }
  }

  get #options() {
    return Array.isArray(this.options) ? this.options : [];
  }

  get #value() {
    return Array.isArray(this.value) ? this.value : [];
  }

  #onSelection = (event: Event) => {
    event.stopPropagation();
    const list = event.currentTarget as HTMLSelectElement;
    if (this.disabled) return;
    this.#marked[list.id as TransferSide] = new Set(
      Array.from(list.selectedOptions)
        .filter((option) => !option.disabled)
        .map((option) => option.value),
    );
    this.requestUpdate();
  };

  #stopInput = (event: Event) => event.stopPropagation();

  #move = async (event: Event, from: TransferSide) => {
    event.stopPropagation();
    if (this.disabled) return;
    const move = transferOptions(
      this.#options,
      this.#value,
      this.#marked[from],
      from,
    );
    if (!move) return;

    const to = from === "available" ? "selected" : "available";
    this.#marked[from].clear();
    this.#marked[to] = new Set(move.moved);
    this.value = move.value;
    this.dispatchEvent(
      new CustomEvent("pl-change", {
        detail: { value: [...move.value], moved: move.moved, from },
        bubbles: true,
        composed: true,
      }),
    );
    fireNative(this, "input", "change");

    await this.updateComplete;
    if (this.isConnected && !this.disabled)
      this.renderRoot.querySelector<HTMLSelectElement>(`#${to}`)?.focus();
  };

  #renderList(side: TransferSide, label: string) {
    return html`
      <div class="column">
        <label for=${side}>${label}</label>
        <select
          id=${side}
          part=${side}
          multiple
          size="6"
          ?disabled=${this.disabled}
          @input=${this.#stopInput}
          @change=${this.#onSelection}
        >
          ${repeat(
            this.#lists[side],
            (option) => option.value,
            (option) => html`
              <option
                value=${option.value}
                ?disabled=${option.disabled}
                .selected=${this.#marked[side].has(option.value)}
              >
                ${option.label}
              </option>
            `,
          )}
        </select>
      </div>
    `;
  }

  override render() {
    return html`
      <fieldset part="group" ?disabled=${this.disabled}>
        <legend part="legend">${this.label || "Transfer items"}</legend>
        <div class="layout">
          ${this.#renderList("available", this.availableLabel || "Available")}
          <div part="actions">
            <pl-button
              part="add"
              ?disabled=${this.disabled || !this.#marked.available.size}
              @pl-press=${(event: Event) => this.#move(event, "available")}
              >${this.addLabel || "Move to selected"}</pl-button
            >
            <pl-button
              part="remove"
              ?disabled=${this.disabled || !this.#marked.selected.size}
              @pl-press=${(event: Event) => this.#move(event, "selected")}
              >${this.removeLabel || "Move to available"}</pl-button
            >
          </div>
          ${this.#renderList("selected", this.selectedLabel || "Selected")}
        </div>
      </fieldset>
    `;
  }
}

customElements.define("pl-transfer-list", PlTransferList);

declare global {
  interface HTMLElementTagNameMap {
    "pl-transfer-list": PlTransferList;
  }
}
