import{a as e,i as t,n,r,t as i}from"./lit-DQKkt9tB.js";var a=e`
  :host {
    --_fill: var(--pl-color-muted-3);
    --_text: var(--pl-color-foreground);

    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-inline-size: calc(var(--pl-leading-normal) + var(--pl-space-1));
    block-size: calc(var(--pl-leading-normal) + var(--pl-space-1));
    padding-inline: var(--pl-space-1);
    border: 1px solid transparent;
    border-radius: var(--pl-radius-full);
    background: var(--_fill);
    color: var(--_text);
    font: var(--pl-weight-semibold) var(--pl-text-xs) / 1 var(--pl-font-sans);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    vertical-align: middle;
  }

  :host(:state(text)) {
    padding-inline: var(--pl-space-2);
  }

  /* The label sets its own color, so a container that colors slotted content
     (a sidebar item's detail slot) cannot take the text off its fill. */
  [part="label"] {
    color: var(--_text);
  }

  :host([hidden]) {
    display: none;
  }

  :host([variant="accent"]) {
    --_fill: var(--pl-color-accent);
    --_text: var(--pl-color-accent-foreground);
  }

  :host([variant="destructive"]) {
    --_fill: var(--pl-color-destructive);
    --_text: var(--pl-color-destructive-foreground);
  }

  :host([variant="success"]) {
    --_fill: var(--pl-color-success);
    --_text: var(--pl-color-success-foreground);
  }

  :host([variant="warning"]) {
    --_fill: var(--pl-color-warning);
    --_text: var(--pl-color-warning-foreground);
  }

  /* A status pill: the neutral fill, and the tone's mark color on a dot. */
  :host([dot]) {
    --_fill: var(--pl-color-muted-3);
    --_text: var(--pl-color-foreground);
    --_dot: var(--pl-color-neutral-mark);

    gap: var(--pl-space-1);
    padding-inline: var(--pl-space-2);
  }

  :host([dot][variant="accent"]) {
    --_dot: var(--pl-color-accent-mark);
  }

  :host([dot][variant="success"]) {
    --_dot: var(--pl-color-success-mark);
  }

  :host([dot][variant="warning"]) {
    --_dot: var(--pl-color-warning-mark);
  }

  :host([dot][variant="destructive"]) {
    --_dot: var(--pl-color-destructive-mark);
  }

  /*
   * Soft and outline. Each variant names its tint (the solid fill), its edge
   * (the tone's mark) and its ink (the tone's text color). The text is that ink
   * mixed toward the foreground, which keeps 4.5:1 on the light tint in light
   * and on the dark tint in dark. A dot badge keeps its neutral fill and edge.
   */
  :host {
    --_tint: var(--pl-color-foreground);
    --_edge: var(--pl-color-neutral-mark);
    --_ink: var(--pl-color-foreground);
  }

  :host([variant="accent"]) {
    --_tint: var(--pl-color-accent);
    --_edge: var(--pl-color-accent-mark);
    --_ink: var(--pl-color-accent-text);
  }

  :host([variant="success"]) {
    --_tint: var(--pl-color-success);
    --_edge: var(--pl-color-success-mark);
    --_ink: var(--pl-color-success-text);
  }

  :host([variant="warning"]) {
    --_tint: var(--pl-color-warning);
    --_edge: var(--pl-color-warning-mark);
    --_ink: var(--pl-color-warning-text);
  }

  :host([variant="destructive"]) {
    --_tint: var(--pl-color-destructive);
    --_edge: var(--pl-color-destructive-mark);
    --_ink: var(--pl-color-destructive-text);
  }

  :host([dot]) {
    --_edge: var(--pl-color-neutral-mark);
  }

  :host([appearance="soft"]:not([dot])) {
    --_fill: color-mix(in srgb, var(--_tint) 12%, transparent);
    --_text: color-mix(in srgb, var(--_ink) 50%, var(--pl-color-foreground));
  }

  :host([appearance="outline"]) {
    --_fill: transparent;

    border-color: var(--_edge);
  }

  :host([appearance="outline"]:not([dot])) {
    --_text: color-mix(in srgb, var(--_ink) 50%, var(--pl-color-foreground));
  }

  [part="dot"] {
    flex: none;
    inline-size: calc(var(--pl-spacing) * 1.5);
    block-size: calc(var(--pl-spacing) * 1.5);
    border-radius: var(--pl-radius-full);
    background: var(--_dot);
  }

  @media (forced-colors: active) {
    :host {
      --_text: ButtonText;

      border-color: ButtonText;
      background: ButtonFace;
      color: ButtonText;
    }

    [part="dot"] {
      background: ButtonText;
    }
  }
`,o=class extends i{static styles=a;static properties={variant:{reflect:!0},appearance:{reflect:!0},dot:{type:Boolean,reflect:!0}};#e=this.attachInternals();#t=new MutationObserver(()=>this.#n());constructor(){super(),this.variant=`neutral`,this.appearance=`solid`,this.dot=!1}#n(){/\p{L}/u.test(this.textContent??``)?this.#e.states.add(`text`):this.#e.states.delete(`text`)}connectedCallback(){super.connectedCallback(),this.#t.observe(this,{subtree:!0,characterData:!0,childList:!0}),this.#n()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect()}render(){return r`${this.dot?r`<span part="dot" aria-hidden="true"></span>`:n}<span part="label"><slot></slot></span>`}};customElements.define(`pl-badge`,o);var s=e`
  :host {
    display: flex;
    flex-direction: column;
    gap: var(--pl-space-4);
    box-sizing: border-box;
    background: var(--pl-color-surface-content);
    backdrop-filter: none;
    border: 1px solid var(--pl-color-frame);
    border-radius: var(--pl-radius-control);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    overflow: clip;
    padding: var(--pl-space-4);
  }

  [hidden] {
    display: none !important;
  }

  [part="header"] {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "title actions"
      "description actions";
    column-gap: var(--pl-space-3);
  }

  [part="content"] {
    overflow-wrap: anywhere;
  }

  [part="footer"] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--pl-gap-controls);
  }

  /* Slots are display: contents by default, which ignores grid-area. */
  slot[name="title"],
  slot[name="description"] {
    display: block;
  }

  slot[name="title"] {
    grid-area: title;
    font-weight: var(--pl-weight-bold);
    font-size: var(--pl-text-base);
    line-height: var(--pl-leading-body);
  }

  slot[name="description"] {
    grid-area: description;
    color: var(--pl-color-muted-foreground);
  }

  slot[name="actions"] {
    grid-area: actions;
    display: flex;
    align-items: start;
    gap: var(--pl-gap-controls);
  }

  ::slotted([slot="title"]),
  ::slotted([slot="description"]) {
    display: block;
    margin: 0;
    font: inherit;
    overflow-wrap: anywhere;
  }

  @media (forced-colors: active) {
    :host {
      border-color: CanvasText;
    }
  }
`,c=class extends i{static styles=s;#e=()=>{for(let e of this.renderRoot.querySelectorAll(`[part]`))e.toggleAttribute(`hidden`,![...e.querySelectorAll(`slot`)].some(e=>e.assignedNodes({flatten:!0}).some(e=>e.nodeType===1||e.textContent?.trim())))};render(){return r`<div part="header">
        <slot name="title" @slotchange=${this.#e}></slot>
        <slot name="description" @slotchange=${this.#e}></slot>
        <slot name="actions" @slotchange=${this.#e}></slot>
      </div>
      <div part="content"><slot @slotchange=${this.#e}></slot></div>
      <div part="footer">
        <slot name="footer" @slotchange=${this.#e}></slot>
      </div>`}firstUpdated(){this.#e()}};customElements.define(`pl-card`,c);function l(e,...t){for(let n of t)e.dispatchEvent(new Event(n,{bubbles:!0,composed:n===`input`}))}function u(e){let t=e.target;t.parentElement?.toggleAttribute(`hidden`,t.assignedElements({flatten:!0}).length===0)}var d=t`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /><path d="M12 8v4" /><path d="M12 16h.01" /></svg>`;t`<svg data-pl-back viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5.5-6 6.5 6 6.5" /></svg>`;var f=t`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`;t`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /><path d="M8.5 12.5l2.5 2.5l4.5 -5" /></svg>`,t`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 4.2l-7.4 12.8a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7 -3l-7.4 -12.8a2 2 0 0 0 -3.4 0" /><path d="M12 9v4" /><path d="M12 16.5h.01" /></svg>`;export{l as i,d as n,u as r,f as t};