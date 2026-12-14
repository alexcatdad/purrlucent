import { LitElement, html, nothing, svg, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { localeOf } from "../../behaviors/locale.ts";
import { treeStyles } from "./tree.css.ts";
import {
  actionForKey,
  prefixMatch,
  survivingFocus,
  visibleItems,
  type PlTreeItem,
  type VisibleItem,
} from "./tree-model.ts";

export type { PlTreeItem } from "./tree-model.ts";

const chevron = svg`<svg part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9.25 5.75 5.5 5.5q.75.75 0 1.5l-5.5 5.5" /></svg>`;

/**
 * A single-selection tree view for hierarchical data. Each item has a unique
 * `value`, a text `label`, and optional `children`. Up and Down move through
 * visible rows. Home and End go to the ends, the forward arrow opens a branch
 * or enters it, and the back arrow closes a branch or moves to its parent.
 * Left and Right swap under RTL. Typing moves to a matching label. Enter and
 * Space select the focused item. The disclosure arrow changes expansion
 * without changing selection.
 *
 * @attr {string} label - The tree's accessible name.
 * @attr {string} selected - The selected item's value. Set the property to change it from code.
 * @prop {readonly PlTreeItem[]} items - The hierarchical items. Assign a new array when items change.
 * @prop {readonly string[]} expanded - The values of expanded branches. Assign a new array to expand or collapse them from code.
 * @csspart tree - The root list with the tree role.
 * @csspart item - A tree item, including its child group.
 * @csspart row - The visible row for an item.
 * @csspart disclosure - The disclosure hit area and its corresponding spacer on leaf rows.
 * @csspart chevron - The disclosure arrow for a branch.
 * @csspart label - The label of an item.
 * @csspart group - A branch's visible child group.
 * @fires {CustomEvent<{ value: string }>} pl-change - The user selected a different item. `detail.value` is its value.
 * @fires {CustomEvent<{ value: string, expanded: boolean }>} pl-toggle - The user expanded or collapsed a branch. `detail.value` is its value and `detail.expanded` its new state.
 */
export class PlTree extends LitElement {
  static override styles = treeStyles;
  static override properties = {
    label: {},
    selected: { reflect: true },
    items: { attribute: false },
    expanded: { attribute: false },
  };

  declare label: string;
  declare selected: string | undefined;
  declare items: readonly PlTreeItem[];
  declare expanded: readonly string[];

  #visible: VisibleItem[] = [];
  #open = new Set<string>();
  #active: string | undefined;
  #retainFocus = false;
  #typed = "";
  #typedAt = 0;

  constructor() {
    super();
    this.label = "";
    this.items = [];
    this.expanded = [];
  }

  override focus(options?: FocusOptions) {
    const target =
      this.#row(this.#active) ??
      this.renderRoot?.querySelector<HTMLElement>("[role=tree]");
    target?.focus(options);
  }

  #row(value: string | undefined) {
    if (value === undefined) return undefined;
    return this.renderRoot?.querySelector<HTMLElement>(
      `[data-value="${CSS.escape(value)}"]`,
    );
  }

  #moveFocus(value: string) {
    this.#active = value;
    this.#row(value)?.focus();
    this.requestUpdate();
  }

  #select(value: string) {
    if (value === this.selected) return;
    this.selected = value;
    this.dispatchEvent(
      new CustomEvent("pl-change", {
        detail: { value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #toggle(value: string, expanded: boolean) {
    const next = new Set(this.expanded);
    if (next.has(value) === expanded) return;
    if (expanded) next.add(value);
    else next.delete(value);
    this.expanded = [...next];
    this.dispatchEvent(
      new CustomEvent("pl-toggle", {
        detail: { value, expanded },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #onClick(event: MouseEvent, item: PlTreeItem) {
    this.#moveFocus(item.value);
    const target = event.target as Element;
    if (item.children?.length && target.closest('[part="disclosure"]')) {
      this.#toggle(item.value, !this.#open.has(item.value));
    } else {
      this.#select(item.value);
    }
  }

  #onFocusIn = (event: FocusEvent) => {
    const value = (event.target as HTMLElement).dataset.value;
    if (value === undefined || value === this.#active) return;
    this.#active = value;
    this.requestUpdate();
  };

  #onKeydown = (event: KeyboardEvent) => {
    if (
      event.defaultPrevented ||
      event.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const value = (event.target as HTMLElement).dataset.value;
    if (value === undefined) return;
    const action = actionForKey(
      event.key,
      value,
      this.#visible,
      this.#open,
      this.matches(":dir(rtl)"),
    );
    if (action) {
      event.preventDefault();
      this.#typed = "";
      if (action.type === "focus") this.#moveFocus(action.value);
      else if (action.type === "select") this.#select(action.value);
      else this.#toggle(action.value, action.type === "expand");
    } else if ([...event.key].length === 1) {
      event.preventDefault();
      this.#typeAhead(event, value);
    }
  };

  #typeAhead(event: KeyboardEvent, value: string) {
    if (event.timeStamp - this.#typedAt > 500) this.#typed = "";
    this.#typedAt = event.timeStamp;
    const locale = localeOf(this);
    const key = event.key.toLocaleLowerCase(locale);
    this.#typed = this.#typed === key ? key : this.#typed + key;
    const match = prefixMatch(this.#visible, value, this.#typed, locale);
    if (match !== undefined) this.#moveFocus(match);
  }

  protected override willUpdate(changed: PropertyValues<this>) {
    this.#retainFocus = !!this.shadowRoot?.activeElement;
    const before = this.#visible;
    this.#open = new Set(this.expanded);
    this.#visible = visibleItems(this.items, this.#open);
    const desired =
      !this.#retainFocus && changed.has("selected")
        ? this.selected
        : this.#active;
    this.#active =
      survivingFocus(desired, before, this.#visible) ??
      survivingFocus(this.selected, [], this.#visible) ??
      this.#visible[0]?.item.value;
  }

  protected override updated() {
    if (this.#retainFocus) this.focus();
  }

  #renderItems(
    items: readonly PlTreeItem[],
    level: number,
    path = "group",
  ): ReturnType<typeof repeat> {
    return repeat(
      items,
      (item) => item.value,
      (item, index) => {
        const branch = !!item.children?.length;
        const open = branch && this.#open.has(item.value);
        // Keep the child labels out of the parent row's accessible name.
        const groupId = `${path}-${index}`;
        return html`
          <li role="none">
            <div
              part="item"
              role="treeitem"
              data-value=${item.value}
              tabindex=${item.value === this.#active ? 0 : -1}
              aria-label=${item.label}
              aria-owns=${open ? groupId : nothing}
              aria-selected=${String(item.value === this.selected)}
              aria-expanded=${branch ? String(open) : nothing}
              aria-level=${level}
              aria-posinset=${index + 1}
              aria-setsize=${items.length}
            >
              <div
                part="row"
                @click=${(event: MouseEvent) => this.#onClick(event, item)}
              >
                <span part="disclosure" aria-hidden="true"
                  >${branch ? chevron : nothing}</span
                >
                <span part="label">${item.label}</span>
              </div>
            </div>
            ${
              open
                ? html`<ul id=${groupId} role="group" part="group">
                    ${this.#renderItems(item.children!, level + 1, groupId)}
                  </ul>`
                : nothing
            }
          </li>
        `;
      },
    );
  }

  override render() {
    return html`
      <ul
        part="tree"
        role="tree"
        aria-label=${this.label || nothing}
        tabindex=${this.#visible.length ? nothing : 0}
        @keydown=${this.#onKeydown}
        @focusin=${this.#onFocusIn}
      >
        ${this.#renderItems(this.items, 1)}
      </ul>
    `;
  }
}

customElements.define("pl-tree", PlTree);

declare global {
  interface HTMLElementTagNameMap {
    "pl-tree": PlTree;
  }
}
