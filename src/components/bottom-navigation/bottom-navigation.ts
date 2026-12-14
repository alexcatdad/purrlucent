import { LitElement, html, nothing } from "lit";
import { LensController } from "../../behaviors/lens.ts";
import { bottomNavigationStyles } from "./bottom-navigation.css.ts";

/**
 * A bar of links to the main destinations in a view. Give every link a visible
 * label and mark the current destination with aria-current="page". Keep the
 * bar in the page layout so it does not cover the main content.
 *
 * @attr {string} label - The name of this navigation landmark.
 * @slot - Native anchors, with visible text and optional decorative icons.
 * @csspart navigation - The navigation landmark and bar.
 */
export class PlBottomNavigation extends LitElement {
  static override styles = bottomNavigationStyles;
  static override properties = { label: {} };

  declare label: string;

  constructor() {
    super();
    this.label = "";
    new LensController(this, () =>
      this.renderRoot.querySelector<HTMLElement>('[part="navigation"]'),
    );
  }

  // Chromium can leave a partially visible link clipped after Tab. Move
  // only this bar, using physical edges so the same delta works in RTL.
  #revealLink(event: FocusEvent) {
    const bar = event.currentTarget as HTMLElement;
    const link = event.target;
    if (
      !(link instanceof HTMLAnchorElement) ||
      bar.scrollWidth <= bar.clientWidth
    )
      return;
    const bounds = bar.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.left < bounds.left) bar.scrollBy(item.left - bounds.left, 0);
    else if (item.right > bounds.right)
      bar.scrollBy(item.right - bounds.right, 0);
  }

  override render() {
    return html`<nav
      @focusin=${this.#revealLink}
      part="navigation"
      aria-label=${this.label || nothing}
    >
      <slot></slot>
    </nav>`;
  }
}

customElements.define("pl-bottom-navigation", PlBottomNavigation);

declare global {
  interface HTMLElementTagNameMap {
    "pl-bottom-navigation": PlBottomNavigation;
  }
}
