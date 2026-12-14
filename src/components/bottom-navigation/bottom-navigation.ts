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

  override render() {
    return html`<nav part="navigation" aria-label=${this.label || nothing}>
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
