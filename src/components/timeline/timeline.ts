import { html, LitElement, nothing } from "lit";
import { eventStyles, timelineStyles } from "./timeline.css.ts";

const setConnector = Symbol("setConnector");

/**
 * One event in a `pl-timeline`. Supply a machine-readable datetime and,
 * optionally, a display label already formatted for the reader.
 *
 * @attr {string} datetime - The datetime attribute of the event's native time element, such as `2026-04-03T09:30:00Z`.
 * @attr {string} time - The visible time label. Defaults to the datetime text.
 * @attr {string} heading - A short title for the event.
 * @slot - Event details, including links or other controls.
 * @csspart marker - The decorative dot and connector at inline start.
 * @csspart body - The wrapper for the time, heading and details.
 * @csspart time - The visible timestamp.
 * @csspart heading - The title of the event.
 * @csspart content - The wrapper for the details slot.
 */
export class PlTimelineEvent extends LitElement {
  static override styles = eventStyles;
  static override properties = { datetime: {}, time: {}, heading: {} };

  declare datetime: string;
  declare time: string;
  declare heading: string;
  readonly #internals = this.attachInternals();

  constructor() {
    super();
    this.datetime = "";
    this.time = "";
    this.heading = "";
  }

  override connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("role")) this.setAttribute("role", "listitem");
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this[setConnector](false);
  }

  /** @private */
  [setConnector](connects: boolean) {
    if (connects) this.#internals.states.add("connector");
    else this.#internals.states.delete("connector");
  }

  override render() {
    return html`
      <span part="marker" aria-hidden="true"></span>
      <div part="body">
        ${
          this.datetime
            ? html`<time part="time" datetime=${this.datetime}
                >${this.time || this.datetime}</time
              >`
            : this.time
              ? html`<span part="time">${this.time}</span>`
              : nothing
        }
        ${this.heading ? html`<div part="heading">${this.heading}</div>` : nothing}
        <div part="content"><slot></slot></div>
      </div>
    `;
  }
}

/**
 * A chronological list of `pl-timeline-event` children. Events are shown in
 * the supplied order, and the marker rail follows the logical start edge.
 *
 * @attr {string} label - An accessible name for the timeline.
 * @slot - Direct `pl-timeline-event` children in the order to read them.
 * @csspart list - The ordered list of events.
 */
export class PlTimeline extends LitElement {
  static override styles = timelineStyles;
  static override properties = { label: {} };

  declare label: string;
  readonly #visibility = new MutationObserver((records) => {
    if (records.some(({ target }) => target.parentNode === this))
      this.#syncRail();
  });

  constructor() {
    super();
    this.label = "";
  }

  override connectedCallback() {
    super.connectedCallback();
    this.#visibility.observe(this, {
      attributes: true,
      attributeFilter: ["hidden"],
      subtree: true,
    });
    this.#syncRail();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#visibility.disconnect();
  }

  #syncRail = () => {
    let hasNext = false;
    for (const child of Array.from(this.children).reverse()) {
      if (!(child instanceof PlTimelineEvent)) continue;
      const visible = !child.hidden && !child.slot;
      child[setConnector](visible && hasNext);
      hasNext ||= visible;
    }
  };

  override render() {
    return html`
      <ol part="list" role="list" aria-label=${this.label || nothing}>
        <slot @slotchange=${this.#syncRail}></slot>
      </ol>
    `;
  }
}

customElements.define("pl-timeline", PlTimeline);
customElements.define("pl-timeline-event", PlTimelineEvent);

declare global {
  interface HTMLElementTagNameMap {
    "pl-timeline": PlTimeline;
    "pl-timeline-event": PlTimelineEvent;
  }
}
