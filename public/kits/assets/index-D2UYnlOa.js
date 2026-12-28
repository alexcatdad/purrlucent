import"./shared-DKXCsAgB.js";/* empty css                    */import{i as e,r as t,t as n}from"./glyphs-Bnld9CRv.js";import{a as r,n as i,r as a,t as o}from"./button-CT1nzldX.js";import{a as s,n as c,r as l,t as u}from"./lit-DQKkt9tB.js";import{r as ee}from"./locale-JMj2T1bN.js";import{t as d}from"./roving-focus-C4M9zVeS.js";var f=s`
  :host {
    display: contents;
  }

  dialog {
    --_material: var(--pl-material-sheet);
    --_filter: var(--pl-material-sheet-filter);
    --_elevation: var(--pl-elevation-sheet);
    --_width: var(--pl-dialog-width, calc(var(--pl-spacing) * 97.5));
    --_icon: calc(var(--pl-spacing) * 16);

    box-sizing: border-box;
    inline-size: var(--_width);
    max-inline-size: calc(100vw - var(--pl-space-8));
    max-block-size: calc(100dvh - var(--pl-space-8));
    margin: auto;
    border: 0;
    border-radius: var(--pl-radius-panel);
    padding: 0;
    background: var(--_material);
    backdrop-filter: var(--pl-lens,) var(--_filter);
    box-shadow: var(--pl-material-edge), var(--_elevation);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    transition:
      opacity var(--pl-duration-slow) var(--pl-ease-out),
      scale var(--pl-duration-slow) var(--pl-ease-out);
  }

  :host([variant="alert"]) dialog {
    --_material: var(--pl-material-panel);
    --_filter: var(--pl-material-panel-filter);
    --_elevation: var(--pl-elevation-panel);
    --_width: var(--pl-dialog-width, calc(var(--pl-spacing) * 90));
    --_icon: calc(var(--pl-spacing) * 18);
  }

  dialog[open] {
    display: flex;
    flex-direction: column;
  }

  /* A manual popover: in the top layer, so it centers itself above the page. */
  :host([nonmodal]) dialog {
    position: fixed;
    inset: 0;
    block-size: fit-content;
  }

  /* While the close plays, the dialog and its scrim take no presses. */
  dialog:not([open]),
  dialog:not([open])::backdrop {
    pointer-events: none;
  }

  dialog:not([open]) {
    opacity: 0;
    scale: 0.96;
  }

  /* Keyed to the host, not :modal, so the scrim stays while the close plays. */
  :host(:not([nonmodal])) dialog::backdrop {
    background: var(--pl-color-scrim);
    transition: opacity var(--pl-duration-slow) var(--pl-ease-out);
  }

  dialog:not([open])::backdrop {
    opacity: 0;
  }

  @supports (overlay: auto) and (transition-behavior: allow-discrete) {
    dialog {
      transition:
        opacity var(--pl-duration-slow) var(--pl-ease-out),
        scale var(--pl-duration-slow) var(--pl-ease-out),
        display var(--pl-duration-slow) allow-discrete,
        overlay var(--pl-duration-slow) allow-discrete;
    }

    :host(:not([nonmodal])) dialog::backdrop {
      transition:
        opacity var(--pl-duration-slow) var(--pl-ease-out),
        display var(--pl-duration-slow) allow-discrete,
        overlay var(--pl-duration-slow) allow-discrete;
    }
  }

  @starting-style {
    dialog[open] {
      opacity: 0;
      scale: 0.96;
    }

    dialog[open]::backdrop {
      opacity: 0;
    }
  }

  [part="surface"] {
    display: flex;
    flex: 1;
    flex-direction: column;
    box-sizing: border-box;
    min-block-size: 0;
    padding: var(--pl-pad-panel);
  }

  :host([variant="alert"]) [part="surface"] {
    padding-block-start: var(--pl-space-5);
  }

  [part="header"] {
    display: flex;
    align-items: center;
    gap: var(--pl-space-4);
  }

  :host([variant="alert"]) [part="header"] {
    flex-direction: column;
    align-items: stretch;
    gap: var(--pl-space-3);
    padding-inline: var(--pl-space-1-5);
  }

  :host([variant="alert"][closable]) [part="header"] {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
  }

  :host([variant="alert"][closable]) [part="close"] {
    grid-column: 2;
    grid-row: 1;
  }

  :host([variant="alert"][closable]) [part="text"] {
    grid-column: 1;
  }

  ::slotted([slot="icon"]) {
    flex: none;
    box-sizing: border-box;
    inline-size: var(--_icon);
    block-size: var(--_icon);
    padding: calc(var(--_icon) / 4);
    border-radius: var(--pl-radius-control);
    background: linear-gradient(
      color-mix(in srgb, var(--pl-color-accent), var(--pl-color-paper) 25%),
      var(--pl-color-accent)
    );
    color: var(--pl-color-accent-foreground);
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  [part="text"] {
    flex: 1;
    min-inline-size: 0;
  }

  /* A sheet's title is a step above its body text, so the header reads as one. */
  [part="title"] {
    font-weight: var(--pl-weight-bold);
    font-size: var(--pl-text-lg);
    line-height: var(--pl-leading-body);
  }

  :host([variant="alert"]) [part="title"] {
    font-size: var(--pl-text-sm);
  }

  ::slotted([slot="title"]) {
    margin: 0;
    font: inherit;
    overflow-wrap: anywhere;
  }

  /* The gap sits on the dialog's own wrapper: a page reset (Tailwind's
     preflight) outranks a margin set on the slotted element. */
  [part="description"] {
    margin-block-start: var(--pl-space-1-5);
    font-weight: var(--pl-weight-regular);
    font-size: var(--pl-text-xs);
  }

  [part="description"][hidden] {
    display: none;
  }

  ::slotted([slot="description"]) {
    margin: 0;
  }

  /* The scroll box clips, so it bleeds past the content by a focus ring. */
  [part="body"] {
    --_bleed: var(--pl-space-1);

    flex: 1 1 auto;
    min-block-size: 0;
    margin: calc(var(--pl-space-5) - var(--_bleed)) calc(-1 * var(--_bleed))
      calc(-1 * var(--_bleed));
    padding: var(--_bleed);
    overflow-y: auto;
    overscroll-behavior: contain;
    overflow-wrap: anywhere;
  }

  :host([variant="alert"]) [part="body"] {
    margin: var(--pl-space-3) 0 0;
    padding: 0 var(--pl-space-1-5);
  }

  [part="body"]:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  [part="actions"] {
    display: flex;
    flex: none;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--pl-gap-controls);
    margin-block-start: var(--pl-space-5);
  }

  /* The destructive action and the status text sit apart, at the leading edge. */
  ::slotted([destructive]),
  ::slotted([slot="actions-start"]) {
    margin-inline-end: auto;
  }

  /* A button there keeps its own size and colors. */
  ::slotted([slot="actions-start"]:not(pl-button)) {
    min-inline-size: 0;
    color: var(--pl-color-muted-foreground);
  }

  [part="close"] {
    display: grid;
    flex: none;
    place-items: center;
    align-self: flex-start;
    inline-size: var(--pl-size-hit-min);
    block-size: var(--pl-size-hit-min);
    margin: calc((var(--pl-size-hit-min) - var(--pl-icon-md)) / -2);
    padding: 0;
    border: 0;
    border-radius: var(--pl-radius-full);
    background: none;
    color: var(--pl-color-muted-foreground);
    cursor: var(--pl-cursor-interactive);
    transition: color var(--pl-duration-fast) var(--pl-ease-out);
  }

  @media (hover: hover) {
    [part="close"]:hover {
      color: var(--pl-color-foreground);
    }
  }

  [part="close"]:active {
    color: var(--pl-color-foreground);
  }

  [part="close"]:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  [part="close"] svg {
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }

  :host([variant="alert"]) [part="actions"] {
    align-items: stretch;
    flex-wrap: nowrap;
    margin-block-start: var(--pl-space-3);
  }

  :host([variant="alert"]) ::slotted([slot="actions"]) {
    flex: 1 1 0;
    margin: 0;
  }

  :host([variant="alert"]) [part="actions"][data-stacked] {
    flex-direction: column;
    align-items: stretch;
    gap: var(--pl-space-1-5);
  }

  :host([variant="alert"]) [part="actions"][data-stacked] ::slotted(*) {
    flex: none;
  }

  @media (forced-colors: active) {
    dialog {
      border: 1px solid CanvasText;
      background: Canvas;
      color: CanvasText;
    }

    [part="body"]:focus-visible,
    [part="close"]:focus-visible {
      outline-color: Highlight;
    }
  }
`,p=0,m=``,h=``,g=new Set,te=()=>{if(p++===0){let e=document.documentElement;m=e.style.overflow,h=e.style.scrollbarGutter,window.innerWidth-e.clientWidth>0&&(e.style.scrollbarGutter=`stable`),e.style.overflow=`hidden`}},ne=()=>{if(--p===0){let e=document.documentElement;e.style.overflow=m,e.style.scrollbarGutter=h}},re=class extends u{static styles=f;static properties={open:{type:Boolean,reflect:!0},variant:{reflect:!0},label:{},description:{},dismissible:{type:Boolean,reflect:!0},closable:{type:Boolean,reflect:!0},closeLabel:{attribute:`close-label`},nonmodal:{type:Boolean,reflect:!0},_scrolls:{state:!0},_actions:{state:!0}};#e=``;#t=!1;#n=!1;#r=`programmatic`;#i=null;#a=new ResizeObserver(()=>this.#f());constructor(){super(),new i(this,()=>this.renderRoot.querySelector(`dialog`)),this.open=!1,this.variant=`sheet`,this.label=``,this.description=``,this.dismissible=!1,this.closable=!1,this.closeLabel=``,this.nonmodal=!1,this._scrolls=!1,this._actions=0,this.addEventListener(`click`,this.#b),this.addEventListener(`keydown`,this.#x)}get returnValue(){return this.#e}get#o(){return this.shadowRoot?.querySelector(`dialog`)}get#s(){return this.shadowRoot.querySelector(`[part=body]`)}show(){this.open=!0}close(e=``){this.#c(e,`programmatic`)}#c(e,t){this.#r=t,this.#o?.close(e),this.open=!1,g.delete(this)}#l(){let e=this.#p(`cancel`);e?e.matches(`:disabled`)||e.click():this.#u()}#u(){this.#h(`pl-cancel`,void 0,!0)&&this.#c(``,`user`)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.open&&(this.#o.close(),this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.#d()}#d(){this.#t&&ne(),this.#t=!1,g.delete(this)}firstUpdated(){this.#a.observe(this.#s)}updated(){let e=this.#o;this.open&&!e.open?(e.returnValue=``,this.nonmodal?(this.#i=document.activeElement,e.show(),e.matches(`:popover-open`)||e.showPopover()):(e.showModal(),this.#t||te(),this.#t=!0),this.#f(),this.#m()):!this.open&&e.open&&(g.delete(this),this.#r=`programmatic`,e.close())}#f(){let e=this.#s;this._scrolls=e.scrollHeight-e.clientHeight>1}#p(e){let t=this.querySelector(`:scope > [slot=actions][${e}]`);return e==="default"&&t?.hasAttribute(`destructive`)?null:t}async#m(){this.querySelector(`:scope > [slot=actions][default][destructive]`)&&console.warn(`pl-dialog: a destructive button cannot be the default.`),this.variant===`alert`&&this.querySelectorAll(`:scope > [slot=actions]`).length>3&&console.warn(`pl-dialog: an alert takes at most three buttons.`),this.variant===`sheet`&&!this.nonmodal&&(g.size&&console.warn(`pl-dialog: show one sheet at a time; close the open sheet first.`),g.add(this));let e=this.querySelector(`[autofocus]`)??this.#p(`default`)??this.#p(`cancel`)??this.shadowRoot.querySelector(`slot[name=actions]`).assignedElements()[0];await e?.updateComplete,e?.focus()}#h(e,t,n=!1){return this.dispatchEvent(new CustomEvent(e,{detail:t,cancelable:n,bubbles:!0,composed:!0}))}#g=e=>{this.#h(`pl-cancel`,void 0,e.cancelable)?this.#r=`user`:e.preventDefault()};#_=()=>{if(this.#o.open)return;let e=document.activeElement,t=this.getRootNode().activeElement,n=!e||e===document.body||!!t&&(t===this||this.contains(t));this.#o.matches(`:popover-open`)&&this.#o.hidePopover(),this.open=!1,this.#d(),this.#e=this.#o.returnValue;let r=this.#r;this.#r=`programmatic`,this.nonmodal&&n&&this.#i?.focus?.(),this.#i=null,this.#h(`pl-close`,{returnValue:this.#e,reason:r})};#v=e=>{this.#n=e.target===this.#o};#y=e=>{e.target===this.#o&&this.#n&&this.dismissible&&!this.nonmodal&&(this.variant===`alert`?this.#l():this.#u())};#b=e=>{let t=e.target.closest?.(`[data-close]`);t?.closest(`pl-drawer, pl-dialog`)===this&&!t.matches(`:disabled`)&&this.#c(t.getAttribute(`data-close`)??``,`user`)};#x=e=>{if(e.defaultPrevented||e.isComposing)return;let t=e.composedPath().find(e=>e instanceof HTMLDialogElement);if(t&&t!==this.#o)return;let n,r=e.key===`Escape`||e.metaKey&&e.key===`.`;e.key===`Enter`?n=e.composedPath().some(e=>e instanceof Element&&e.matches(`textarea, [contenteditable]:not([contenteditable=false]), pl-button`))?null:this.#p(`default`):r&&(n=this.#p(`cancel`)),n?(e.preventDefault(),n.matches(`:disabled`)||n.click()):r&&this.nonmodal&&this.open&&(e.preventDefault(),this.#u())};get#S(){return this.variant===`alert`?[...this.childNodes].some(e=>e instanceof Element?!e.hasAttribute(`slot`):!!e.textContent?.trim()):!!this.querySelector(`:scope > [slot=description]`)}render(){let e=this.variant===`alert`,r=!!this.querySelector(`:scope > [slot=title]`),i=!this.#S&&!!this.description;return l`<dialog
      part="dialog"
      popover=${this.nonmodal?`manual`:c}
      role=${e?`alertdialog`:c}
      aria-labelledby=${r?`title`:c}
      aria-label=${!r&&this.label?this.label:c}
      aria-describedby=${i?`summary`:`description`}
      @cancel=${this.#g}
      @close=${this.#_}
      @pointerdown=${this.#v}
      @click=${this.#y}
    >
      <div part="surface">
        <div part="header">
          <slot name="icon"></slot>
          <div part="text">
            <div id="title" part="title">
              <slot
                name="title"
                @slotchange=${()=>this.requestUpdate()}
              ></slot>
            </div>
            ${e?c:l`<div id="description" part="description" hidden>
                    <slot
                      name="description"
                      @slotchange=${e=>{t(e),this.requestUpdate()}}
                    ></slot>
                  </div>`}
          </div>
          ${this.closable?l`<button
                  part="close"
                  type="button"
                  aria-label=${this.closeLabel||ee(this).close}
                  @click=${()=>this.#l()}
                >
                  ${n}
                </button>`:c}
        </div>
        <div
          part="body"
          id=${e?`description`:c}
          tabindex=${this._scrolls?0:c}
        >
          <slot
            @slotchange=${()=>{this.#f(),this.requestUpdate()}}
          ></slot>
        </div>
        ${i?l`<span id="summary" hidden>${this.description}</span>`:c}
        <div part="actions" ?data-stacked=${e&&this._actions!==2}>
          ${e?c:l`<slot name="actions-start"></slot>`}
          <slot
            name="actions"
            @slotchange=${e=>this._actions=e.target.assignedElements().length}
          ></slot>
        </div>
      </div>
    </dialog>`}};customElements.define(`pl-dialog`,re);var ie=s`
  pl-table {
    --_row: var(--pl-size-md);
    --_pad-y: var(--pl-pad-cell-y);
  }

  /* An explicit density wins over the page's. */
  pl-table[density="regular"] {
    --_row: calc(var(--pl-spacing) * 8);
    --_pad-y: var(--pl-space-2);
  }

  pl-table[density="compact"] {
    --_row: calc(var(--pl-spacing) * 6);
    --_pad-y: var(--pl-space-1);
  }

  @media (pointer: coarse) {
    pl-table[density="regular"],
    pl-table[density="compact"] {
      --_row: var(--pl-touch-min);
    }
  }

  pl-table > table {
    inline-size: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font: inherit;
    text-align: start;
  }

  pl-table caption {
    caption-side: block-start;
    padding: var(--pl-space-3) var(--pl-pad-panel);
    color: var(--pl-color-foreground);
    font-weight: var(--pl-weight-semibold);
    text-align: start;
  }

  pl-table :is(th, td) {
    padding: var(--_pad-y) var(--pl-pad-panel);
    border-block-end: 1px solid var(--pl-color-border);
    text-align: start;
    vertical-align: middle;
    overflow-wrap: break-word;
  }

  pl-table tbody > tr > :is(th, td) {
    box-sizing: border-box;
    block-size: var(--_row);
  }

  /* A header cell is a small, semibold label in the secondary colour. */
  pl-table th {
    color: var(--pl-color-muted-foreground);
    font-weight: var(--pl-table-header-weight);
  }

  pl-table thead th {
    font-size: var(--pl-text-xs);
  }

  /* The hairline between the header and the body. */
  pl-table thead > tr:last-child > th {
    border-block-end: 1px solid var(--pl-color-border);
  }

  pl-table :is(td, th):is([align="end"], [data-numeric]) {
    text-align: end;
    font-variant-numeric: tabular-nums;
  }

  pl-table > table > :last-child > tr:last-child > :is(th, td) {
    border-block-end: 0;
  }

  /*
   * Interactive rows: a row marked data-interactive, or one holding a stretched
   * link (a[data-stretched], whose hit area covers the row), tints on hover,
   * rings on keyboard focus and shows a pointer.
   */
  pl-table tr:is([data-interactive], :has(a[data-stretched])) {
    position: relative;
    cursor: var(--pl-cursor-interactive);
  }

  /* A plain link in a cell takes the accent and defaults to an underline. */
  pl-table a:not([data-stretched]) {
    color: var(--pl-color-accent-text);
    font-weight: var(--pl-table-link-weight);
    text-decoration: var(--pl-table-link-decoration, underline);
    text-underline-offset: 0.2em;
  }

  @media (hover: hover) {
    pl-table a:not([data-stretched]):hover {
      text-decoration-thickness: 0.125em;
    }
  }

  pl-table a[data-stretched]::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  /* The row carries the ring instead of the link. */
  pl-table a[data-stretched]:focus-visible {
    outline: none;
  }

  @media (hover: hover) {
    pl-table
      tr:is([data-interactive], :has(a[data-stretched])):not(
        [data-selected],
        [aria-selected="true"]
      ):hover
      > :is(th, td) {
      background: var(--pl-color-muted-3);
    }
  }

  pl-table
    tr:is([data-interactive], :has(a[data-stretched])):is(
      :focus-visible,
      :has(:focus-visible)
    ) {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  /* A sortable heading holds a button; the cell keeps its th role. The glyph
     follows aria-sort and is a mask, so it takes the text color. */
  pl-table th[aria-sort] > button {
    display: inline-flex;
    align-items: center;
    gap: var(--pl-gap-icon);
    min-block-size: var(--pl-size-hit-min);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--pl-radius-control);
    background: none;
    color: inherit;
    font: inherit;
    text-align: inherit;
    cursor: var(--pl-cursor-interactive);
    transition: color var(--pl-duration-fast) var(--pl-ease-out);
  }

  pl-table th[aria-sort="ascending"] > button,
  pl-table th[aria-sort="descending"] > button {
    color: var(--pl-color-foreground);
  }

  @media (hover: hover) {
    pl-table th[aria-sort] > button:hover {
      color: var(--pl-color-foreground);
    }
  }

  pl-table th[aria-sort] > button:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  pl-table th[aria-sort] > button::after {
    content: "";
    flex: none;
    inline-size: var(--pl-icon-sm);
    block-size: var(--pl-icon-sm);
    background: currentColor;
    mask: var(--_sort-glyph) center / 100% 100% no-repeat;
    --_sort-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='gray' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 9l4-4l4 4M16 15l-4 4l-4-4'/%3E%3C/svg%3E");
  }

  pl-table th[aria-sort="ascending"] > button::after {
    --_sort-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='gray' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 15l6-6l6 6'/%3E%3C/svg%3E");
  }

  pl-table th[aria-sort="descending"] > button::after {
    --_sort-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='gray' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6l6-6'/%3E%3C/svg%3E");
  }

  /* Keep the stripe below hover and selection. */
  pl-table[striped]
    > :where(table)
    > :where(tbody)
    > :where(tr:nth-child(even))
    > :is(th, td) {
    background: var(--pl-table-stripe-background, var(--pl-color-muted-1));
  }

  pl-table tr:is([data-selected], [aria-selected="true"]) > :is(th, td) {
    background: color-mix(in srgb, var(--pl-color-selected) 16%, transparent);
  }

  pl-table[sticky-header] thead th {
    position: sticky;
    inset-block-start: 0;
    z-index: 1;
    background: var(--pl-color-surface-content);
  }

  /* The header floats over rows, so it keeps its own edge while it sticks. */
  pl-table[sticky-header] thead tr:last-child > th {
    border-block-end: 1px solid var(--pl-color-border);
  }

  @media (forced-colors: active) {
    pl-table :is(th, td) {
      border-block-end-color: CanvasText;
    }

    pl-table th {
      color: CanvasText;
    }

    pl-table a:not([data-stretched]) {
      color: LinkText;
    }

    pl-table[sticky-header] thead th {
      background: Canvas;
    }

    pl-table th[aria-sort] > button::after {
      forced-color-adjust: none;
      background: ButtonText;
    }

    pl-table
      tr:is([data-interactive], :has(a[data-stretched])):is(
        :focus-visible,
        :has(:focus-visible)
      ) {
      outline-color: Highlight;
    }

    pl-table tr:is([data-selected], [aria-selected="true"]) > :is(th, td) {
      border-block-end-color: Highlight;
    }
  }
`,ae=s`
  :host {
    display: block;
    box-sizing: border-box;
    max-inline-size: 100%;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  [part="scroller"] {
    position: relative;
    overflow: auto;
    max-block-size: inherit;
    border: 1px solid var(--pl-color-frame);
    background: var(--pl-color-surface-content);
    border-radius: var(--pl-radius-panel);
  }

  [part="scroller"]:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  @media (forced-colors: active) {
    [part="scroller"] {
      border-color: CanvasText;
    }

    [part="scroller"]:focus-visible {
      outline-color: Highlight;
    }
  }
`;function oe(e){let t=ie.styleSheet;t&&(e instanceof Document||e instanceof ShadowRoot)&&(e.adoptedStyleSheets.includes(t)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,t]))}var _=class extends u{static styles=ae;static properties={label:{},striped:{type:Boolean,reflect:!0},density:{reflect:!0},stickyHeader:{type:Boolean,reflect:!0,attribute:`sticky-header`},_scrollable:{state:!0},_caption:{state:!0}};#e=new ResizeObserver(()=>this.#i());#t=new MutationObserver(()=>this.#i());constructor(){super(),this.striped=!1,this.stickyHeader=!1,this._scrollable=!1,this._caption=``}get#n(){return this.renderRoot?.querySelector(`[part=scroller]`)}connectedCallback(){super.connectedCallback(),oe(this.getRootNode()),this.#t.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.hasUpdated&&this.#r()}disconnectedCallback(){super.disconnectedCallback(),this.#e.disconnect(),this.#t.disconnect()}firstUpdated(){this.#r()}#r(){this.#e.disconnect();let e=this.#n;e&&this.#e.observe(e);for(let e of this.querySelectorAll(`:scope > table`))this.#e.observe(e);this.#i()}#i(){let e=this.#n;e&&(this._scrollable=e.scrollWidth>e.clientWidth||e.scrollHeight>e.clientHeight,this._caption=this.querySelector(`:scope > table > caption`)?.textContent?.trim()??``)}render(){let e=this.label||this._caption,t=this._scrollable&&e;return l`<div
      part="scroller"
      role=${r(t?`region`:void 0)}
      aria-label=${r(t?e:void 0)}
      tabindex=${r(this._scrollable?0:void 0)}
    >
      <slot @slotchange=${()=>this.#r()}></slot>
    </div>`}};customElements.define(`pl-table`,_);var v=(e,t=!0)=>{let n=e.scrollWidth-e.clientWidth,r=Math.abs(e.scrollLeft),i=t&&n>1?[r>1&&`start`,r<n-1&&`end`].filter(Boolean).join(` `):``;i?e.setAttribute(`data-scrollable`,i):e.removeAttribute(`data-scrollable`)},y=class{#e;#t;#n=new Set;constructor(e,t){this.#e=e,this.#t=t}get selected(){return this.#n}select(e){this.#r(this.#t.mode===`single`?new Set([e]):new Set([...this.#n,e]))}toggle(e){if(!this.#n.has(e))return this.select(e);let t=new Set(this.#n);t.delete(e),this.#r(t)}#r(e){e.size===this.#n.size&&[...e].every(e=>this.#n.has(e))||this.#t.required&&e.size===0||(this.#n=e,this.#e.requestUpdate(),this.#e.dispatchEvent(new CustomEvent(`pl-change`,{detail:{selected:[...e]},bubbles:!0,composed:!0})))}};function b(e,t){return e.some(e=>e.value===t)?t:(e.find(e=>e.selected)??e.find(e=>!e.disabled)??e[0])?.value}var x=s`
  :host {
    --_size: var(--pl-size-md);
    --_pad: var(--pl-pad-control);
    --_sep: calc(var(--pl-spacing) * 3.5);
    --_min: calc(var(--pl-spacing) * 7.5);

    display: inline-grid;
    grid-auto-columns: 1fr;
    grid-auto-flow: column;
    max-inline-size: 100%;
    overflow: clip;
    border-radius: var(--pl-radius-control);
    background-color: var(--pl-material-control);
    backdrop-filter: var(--pl-lens,) var(--pl-material-control-filter);
    box-shadow: var(--pl-material-edge);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([size="lg"]) {
    --_size: var(--pl-size-lg);
    --_sep: calc(var(--pl-spacing) * 4.5);
    --_min: calc(var(--pl-spacing) * 8.5);
  }

  :host([size="xl"]) {
    --_size: var(--pl-size-xl);
    --_pad: var(--pl-pad-control-xl);
    --_sep: calc(var(--pl-spacing) * 5);
    --_min: calc(var(--pl-spacing) * 9.5);
  }

  /* Items as wide as their text, on one line; a track wider than its room
     scrolls sideways, and a focused item scrolls into view. max-content, not
     auto: an auto track shrinks to the item's own minimum size and lets the
     text spill instead of scrolling. A thin themed scrollbar stays, so a
     pointer without a wheel or trackpad can still scroll it by dragging. */
  :host([fit-content]) {
    grid-auto-columns: max-content;
    overflow: auto hidden;
    overscroll-behavior-inline: contain;
    scrollbar-width: thin;
    scrollbar-color: var(--pl-color-thumb) var(--pl-color-track);
  }

  :host([fit-content]) ::slotted(*) {
    white-space: nowrap;
  }

  /* An edge with more items past it fades out, so a cut item reads as more to
     scroll to. The group sets data-scrollable to the edges that can scroll. */
  :host([fit-content]) {
    --_fade: calc(var(--pl-spacing) * 6);
    --_fade-dir: to right;
    --_fade-start: 0px;
    --_fade-end: 0px;

    mask-image: linear-gradient(
      var(--_fade-dir),
      transparent,
      Canvas var(--_fade-start),
      Canvas calc(100% - var(--_fade-end)),
      transparent
    );
  }

  :host([fit-content]:dir(rtl)) {
    --_fade-dir: to left;
  }

  :host([data-scrollable~="start"]) {
    --_fade-start: var(--_fade);
  }

  :host([data-scrollable~="end"]) {
    --_fade-end: var(--_fade);
  }

  /* Increased contrast outlines the track instead of lighting its edge. */
  @media (prefers-contrast: more) {
    :host {
      box-shadow: var(--pl-boundary);
    }

    :host([fit-content]) {
      scrollbar-color: var(--pl-color-input-border) var(--pl-color-track);
    }
  }

  /* Forced colors drop the track's shadow and fill: outline it instead. */
  @media (forced-colors: active) {
    :host {
      outline: 1px solid CanvasText;
      mask-image: none;
      scrollbar-color: auto;
    }
  }
`,se=s`
  :host {
    --pl-face-hover: var(--pl-color-muted-3);
    --pl-face-pressed: var(--pl-color-muted-pressed);

    gap: var(--pl-gap-icon);
    min-block-size: var(--_size);
    min-inline-size: max(var(--_min), var(--pl-size-hit-min));
    padding: var(--pl-space-1) var(--_pad);
    cursor: var(--pl-cursor-interactive);
    overflow-wrap: anywhere;
    text-align: center;
    user-select: none;
  }

  [part="label"] {
    display: inline-flex;
    align-items: center;
    gap: var(--pl-gap-icon);
  }

  ::slotted(svg) {
    flex: none;
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
  }

  :host(:first-child) {
    border-start-start-radius: var(--pl-radius-control);
    border-end-start-radius: var(--pl-radius-control);
  }

  :host(:last-child) {
    border-start-end-radius: var(--pl-radius-control);
    border-end-end-radius: var(--pl-radius-control);
  }

  :host::before {
    transition-duration: var(--pl-duration);
  }

  /* A separator at the leading edge of every item but the first. */
  :host(:not(:first-child))::after {
    content: "";
    position: absolute;
    inset-block: calc((100% - var(--_sep)) / 2);
    inset-inline-start: -0.5px;
    inline-size: 1px;
    background-color: var(--pl-color-border);
    transition: opacity var(--pl-duration) var(--pl-ease-out);
  }

  /* No separator on either side of the selected item; the group marks the
     item after it. */
  :host([selected]) {
    --pl-face: color-mix(
      in srgb,
      var(--pl-color-selected) 97%,
      var(--pl-color-shade)
    );
    --pl-face-hover: var(--pl-face);
    --pl-face-pressed: color-mix(
      in srgb,
      var(--pl-color-selected) 85%,
      var(--pl-color-shade)
    );

    color: var(--pl-color-selected-foreground);
  }

  :host([selected])::after,
  :host([data-after-selected])::after {
    opacity: 0;
  }

  :host([selected]:state(disabled)) {
    --pl-face: color-mix(in srgb, var(--pl-color-selected) 45%, transparent);

    color: color-mix(
      in srgb,
      var(--pl-color-selected-foreground) 50%,
      transparent
    );
  }

  /* The ring sits inside the item: the track clips anything outside. */
  :host(:focus-visible) {
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  :host([selected]:focus-visible) {
    outline-color: var(--pl-color-selected-foreground);
  }

  /* System colors replace ours: the selected item paints Highlight. */
  @media (forced-colors: active) {
    :host([selected]:not(:state(disabled))) {
      --pl-face: Highlight;
      --pl-face-hover: Highlight;
      --pl-face-pressed: Highlight;

      forced-color-adjust: none;
      background-color: Highlight;
      color: HighlightText;
      outline-color: HighlightText;
    }

    /* Disabled, selected: GrayText fill, the reverse of unselected GrayText text. */
    :host([selected]:state(disabled)) {
      --pl-face: GrayText;

      forced-color-adjust: none;
      background-color: GrayText;
      color: Canvas;
    }

    :host(:not(:first-child))::after {
      forced-color-adjust: none;
      background-color: CanvasText;
    }
  }
`,S=class extends u{static styles=[a,se];static properties={value:{type:String,reflect:!0},selected:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};pressable=new o(this,{disabled:()=>this.#e,enter:!1});constructor(){super(),this.value=``,this.selected=!1,this.disabled=!1}get#e(){let e=this.closest(`pl-toggle-group`);return this.disabled||(e?.disabled??!1)||(e?.matches(`:disabled`)??!1)}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`radio`)}updated(e){let t=this.#e;this.setAttribute(`aria-checked`,String(this.selected)),t?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`),t&&this.removeAttribute(`tabindex`),t?this.pressable.internals.states.add(`disabled`):this.pressable.internals.states.delete(`disabled`),e.has(`disabled`)&&this.closest(`pl-toggle-group`)?.requestUpdate()}render(){return l`<span part="label"><slot></slot></span>`}},C=class extends u{static formAssociated=!0;static styles=[x];static properties={value:{type:String,reflect:!0},name:{reflect:!0},label:{type:String},size:{reflect:!0},fitContent:{type:Boolean,reflect:!0,attribute:`fit-content`},disabled:{type:Boolean,reflect:!0}};#e=this.attachInternals();#t=new y(this,{mode:`single`,required:!0});#n=new d(this,{items:()=>this.#l,orientation:`horizontal`,wrap:!0});#r=[];#i=!1;#a;#o=new Set;constructor(){super(),new i(this),this.value=``,this.name=``,this.label=``,this.size=`md`,this.fitContent=!1,this.disabled=!1,this.addEventListener(`pl-change`,e=>{this.#i&&e.stopImmediatePropagation()}),this.addEventListener(`pl-press`,e=>{!this.#c&&e.target instanceof S&&this.#s(e.target.value)})}#s(t){t!==this.value&&(this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{selected:[t]},bubbles:!0,composed:!0,cancelable:!0}))?(this.value=t,e(this,`input`,`change`)):this.requestUpdate())}get#c(){return this.disabled||this.matches(`:disabled`)}get#l(){return this.#c?[]:this.#r.filter(e=>!e.disabled)}#u(e,t){t===null?this.#o.delete(e)&&this.removeAttribute(e):(this.setAttribute(e,t),this.#o.add(e))}formResetCallback(){this.#a!==void 0&&(this.value=this.#a)}formStateRestoreCallback(e){this.value=e}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`radiogroup`),this.addEventListener(`keydown`,this.#p),this.addEventListener(`scroll`,this.#f,{passive:!0}),this.#d.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this.#p),this.removeEventListener(`scroll`,this.#f),this.#d.disconnect()}#d=new ResizeObserver(()=>this.#f());#f=()=>v(this,this.fitContent);#p=e=>{if(this.#c)return;let t=this.#l,n={ArrowDown:1,ArrowUp:-1}[e.key];if(n&&!(e.altKey||e.ctrlKey||e.metaKey)){let r=t.indexOf(e.target);if(r<0)return;e.preventDefault(),t[(r+n+t.length)%t.length].focus()}else if(!e.defaultPrevented)return;let r=t.find(e=>e.matches(`:focus`));r&&this.#s(r.value)};#m=e=>{this.#r=e.target.assignedElements().filter(e=>e instanceof S),this.requestUpdate()};willUpdate(){let e=b(this.#r,this.value);e!==void 0&&(this.value=e,this.#a??=e,this.#t.selected.has(e)||(this.#i=!0,this.#t.select(e),this.#i=!1))}updated(){let e=this.#c;this.#r.forEach((e,t)=>{e.selected=e.value===this.value,e.toggleAttribute(`data-after-selected`,this.#r[t-1]?.value===this.value),e.requestUpdate()});let t=this.#l;this.#n.activate(Math.max(0,t.findIndex(e=>e.selected))),this.#u(`aria-disabled`,e?`true`:null),this.#u(`aria-label`,this.label||null),this.#e.setFormValue(e?null:this.value||null),this.#f()}render(){return l`<slot @slotchange=${this.#m}></slot>`}};customElements.define(`pl-toggle-group-item`,S),customElements.define(`pl-toggle-group`,C);var w={name:`Solo`,description:`For independent projects and personal work.`,rate:{monthly:0,yearly:0},projects:`3`,members:1,history:`30 days`,roles:!1},T={name:`Team`,description:`For small teams working across multiple projects.`,rate:{monthly:24,yearly:240},projects:`Unlimited`,members:10,history:`1 year`,roles:!1},E=[w,T,{name:`Scale`,description:`For larger teams that need more control over access.`,rate:{monthly:48,yearly:480},projects:`Unlimited`,members:30,history:`Unlimited`,roles:!0}],D=[[`Active projects`,e=>e.projects],[`Members`,e=>String(e.members)],[`Activity history`,e=>e.history],[`Custom roles`,e=>e.roles?`Yes`:`No`]],O=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0}),k={monthly:`Monthly`,yearly:`Yearly`},A={monthly:`month`,yearly:`year`},j=document.querySelector(`pl-toggle-group`),M=document.querySelector(`#rate-note`),N=document.querySelector(`#plans`),P=document.querySelector(`#compare-columns`),F=document.querySelector(`#compare-rows`),I=document.querySelector(`#plan-template`),L=document.querySelector(`#current-plan`),R=document.querySelector(`#current-rate`),z=document.querySelector(`#billing-title`),B=document.querySelector(`#change-note`),V=document.querySelector(`#undo`),H=document.querySelector(`pl-dialog`),U=document.querySelector(`#confirm-title`),W=document.querySelector(`#confirm-description`),G=`monthly`,K={plan:T,period:`monthly`},q,J,Y;function X({plan:e,period:t}){return`${e.name} · ${e===w?`Free`:k[t]}`}function Z({plan:e,period:t}){return e===w?`Free`:`${O.format(e.rate[t])} per ${A[t]}`}var ce=E.map(e=>{let t=I.content.firstElementChild.cloneNode(!0),n=t.querySelector(`pl-button`);t.querySelector(`h2`).textContent=e.name,t.querySelector(`.plan-description`).textContent=e.description;let r=t.querySelector(`.plan-features`),i=[`${e.projects} active projects`,e.members===1?`1 member`:`Up to ${e.members} members`,e.history===`Unlimited`?`Unlimited activity history`:`${e.history} of activity history`];for(let e of i){let t=document.createElement(`li`);t.textContent=e,r.append(t)}n.addEventListener(`pl-press`,()=>{J={plan:e,period:e===w?`monthly`:G},Y=n,U.textContent=`Switch to ${e.name}?`,W.textContent=e===w?`Solo has no subscription charge.`:`${k[J.period]} billing · ${Z(J)}`,H.show()}),N.append(t);let a=document.createElement(`th`);return a.scope=`col`,a.textContent=e.name,P.append(a),{plan:e,card:t,button:n,badge:t.querySelector(`pl-badge`),price:t.querySelector(`.plan-price span`),cycleLabel:t.querySelector(`.plan-price small`)}});for(let[e,t]of D){let n=F.insertRow(),r=document.createElement(`th`);r.scope=`row`,r.textContent=e,n.append(r);for(let e of E)n.insertCell().textContent=t(e)}function Q(){M.textContent=`Billed ${G} in US dollars.`;for(let{plan:e,card:t,button:n,badge:r,price:i,cycleLabel:a}of ce){let o=e===K.plan,s=o&&(K.period===G||e===w),c=`Switch ${e.name} to ${G}`;t.toggleAttribute(`data-current`,o),r.hidden=!o,i.textContent=O.format(e.rate[G]),a.textContent=e===w?`Free`:`per ${A[G]}`,n.disabled=s,n.variant=e===T?`primary`:`secondary`,n.textContent=s?`${e.name} is your current plan`:o?c:`Choose ${e.name}`}}function $(){L.textContent=X(K),R.textContent=Z(K),V.hidden=!q}j.addEventListener(`change`,()=>{G=j.value===`yearly`?`yearly`:`monthly`,Q()}),H.addEventListener(`pl-close`,e=>{let{returnValue:t}=e.detail;t===`confirm`&&J?(q=K,K=J,Q(),$(),z.focus(),B.textContent=`Plan changed to ${X(K)}.`):Y?.focus(),J=void 0,Y=void 0}),V.addEventListener(`pl-press`,()=>{q&&(K=q,q=void 0,z.focus(),Q(),$(),B.textContent=`Plan change undone. Your plan is ${X(K)}.`)}),Q(),$();