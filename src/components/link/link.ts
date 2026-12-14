import { LitElement, html, nothing } from "lit";
import { linkStyles } from "./link.css.ts";

/**
 * An inline text link with a native anchor. Give it text that describes its
 * destination. With no href the content is plain text.
 *
 * @attr {string} href - The destination, as on a native anchor.
 * @attr {string} target - Where to open the link, as on a native anchor.
 * @attr {string} rel - The link relationship.
 * @attr {string} download - As on a native anchor, an empty value requests a download with the default filename.
 * @slot - The link text.
 * @csspart link - The native anchor.
 */
export class PlLink extends LitElement {
  static override styles = linkStyles;
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  static override properties = {
    href: {},
    target: {},
    rel: {},
    download: {},
  };

  declare href: string | null;
  declare target: string | null;
  declare rel: string | null;
  declare download: string | null;

  constructor() {
    super();
    this.href = null;
    this.target = null;
    this.rel = null;
    this.download = null;
  }

  override render() {
    const linked = this.href != null;
    return html`<a
      part="link"
      href=${this.href ?? nothing}
      target=${linked ? (this.target ?? nothing) : nothing}
      rel=${linked ? (this.rel ?? nothing) : nothing}
      download=${linked ? (this.download ?? nothing) : nothing}
      ><slot></slot
    ></a>`;
  }
}

customElements.define("pl-link", PlLink);

declare global {
  interface HTMLElementTagNameMap {
    "pl-link": PlLink;
  }
}
