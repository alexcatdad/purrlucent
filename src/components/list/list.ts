import { html, LitElement, nothing } from "lit";
import "../item/item.ts";
import { groupStyles, listStyles } from "./list.css.ts";

/** Supplies list semantics for bare pl-item rows while they belong to the list. */
class RowRoles {
  static readonly #owners = new WeakMap<Element, RowRoles>();
  #rows = new Set<Element>();

  sync = (event: Event) => {
    const rows = new Set(
      (event.target as HTMLSlotElement)
        .assignedElements()
        .filter((child) => child.localName === "pl-item"),
    );
    for (const row of this.#rows) {
      if (rows.has(row) || RowRoles.#owners.get(row) !== this) continue;
      if (row.getAttribute("role") === "listitem") row.removeAttribute("role");
      RowRoles.#owners.delete(row);
    }
    for (const row of rows) {
      const current = row.getAttribute("role");
      if (
        current !== null &&
        !(current === "listitem" && RowRoles.#owners.has(row))
      )
        continue;
      if (current === null) row.setAttribute("role", "listitem");
      RowRoles.#owners.set(row, this);
    }
    this.#rows = rows;
  };
}

/**
 * A group within a `pl-list`. Its heading also names the nested list.
 * Give each group a short heading and set its level to fit the page outline.
 *
 * @attr {string} heading - A visible heading and accessible name for the group.
 * @attr {number} level - Heading level, 1 through 6. Defaults to 3.
 * @slot - The group's `pl-item` rows.
 * @csspart heading - The group's heading.
 * @csspart list - The list of rows in this group.
 */
export class PlListGroup extends LitElement {
  static override styles = groupStyles;
  static override properties = {
    heading: {},
    level: { type: Number, useDefault: true },
  };

  declare heading: string;
  declare level: number;
  readonly #rows = new RowRoles();

  constructor() {
    super();
    this.heading = "";
    this.level = 3;
  }

  override connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("role")) this.setAttribute("role", "listitem");
  }

  override render() {
    const level = Number.isFinite(this.level)
      ? Math.min(6, Math.max(1, Math.round(this.level)))
      : 3;
    return html`
      ${
        this.heading
          ? html`<div
              id="heading"
              part="heading"
              role="heading"
              aria-level=${level}
            >
              ${this.heading}
            </div>`
          : nothing
      }
      <ul
        part="list"
        role="list"
        aria-labelledby=${this.heading ? "heading" : nothing}
      >
        <slot @slotchange=${this.#rows.sync}></slot>
      </ul>
    `;
  }
}

/**
 * A list of `pl-item` rows, optionally grouped with `pl-list-group`.
 * Row links and controls keep their normal Tab order and behavior.
 *
 * @attr {string} label - An accessible name for the list.
 * @slot - Direct `pl-item` rows or `pl-list-group` groups.
 * @csspart list - The outer list.
 */
export class PlList extends LitElement {
  static override styles = listStyles;
  static override properties = { label: {} };

  declare label: string;
  readonly #rows = new RowRoles();

  constructor() {
    super();
    this.label = "";
  }

  override render() {
    return html`
      <ul part="list" role="list" aria-label=${this.label || nothing}>
        <slot @slotchange=${this.#rows.sync}></slot>
      </ul>
    `;
  }
}

customElements.define("pl-list", PlList);
customElements.define("pl-list-group", PlListGroup);

declare global {
  interface HTMLElementTagNameMap {
    "pl-list": PlList;
    "pl-list-group": PlListGroup;
  }
}
