import"./shared-DKXCsAgB.js";/* empty css                    *//* empty css               */import{a as e,i as t,n,r,t as i}from"./lit-DQKkt9tB.js";import{t as a}from"./roving-focus-C4M9zVeS.js";import"./site-navigation-tZ296wn-.js";var o=e`
  :host {
    display: block;
    border-block: 1px solid var(--pl-color-border);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-base) / var(--pl-leading-body)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  @media (forced-colors: active) {
    :host {
      border-color: CanvasText;
    }
  }
`,s=e`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  :host(:not(:last-child)) {
    border-block-end: 1px solid var(--pl-color-border);
  }

  .heading {
    margin: 0;
  }

  /* The button spans the row. The ring sits inside it so nothing clips it. */
  .trigger {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: var(--pl-gap-icon);
    inline-size: 100%;
    min-block-size: max(var(--pl-size-lg), var(--pl-size-hit-min));
    margin: 0;
    padding: var(--pl-space-1) var(--pl-pad-panel);
    border: 0;
    background-color: transparent;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: var(--pl-cursor-interactive);
    transition: background-color var(--pl-duration-fast) var(--pl-ease-out);
  }

  @media (hover: hover) {
    .trigger:hover:not(:disabled) {
      background-color: var(--pl-color-muted-3);
    }
  }

  .trigger:active:not(:disabled) {
    background-color: var(--pl-color-muted-pressed);
  }

  .trigger:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  .trigger:disabled {
    cursor: var(--pl-cursor-disabled);
    color: var(--pl-color-disabled-foreground);
  }

  .label {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  /* Points inline-end when closed, mirrored in RTL, and turns down when open. */
  .chevron {
    flex: none;
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
    color: var(--pl-color-muted-foreground);
    transition: transform var(--pl-duration) var(--pl-ease-out);
  }

  :host([open]) .chevron {
    transform: rotate(90deg);
  }

  :host(:dir(rtl)) .chevron {
    transform: scaleX(-1);
  }

  :host(:dir(rtl)[open]) .chevron {
    transform: scaleX(-1) rotate(90deg);
  }

  /* The panel grows from zero height. Visibility follows the transition;
     inert removes interaction as soon as the panel starts closing. */
  .panel {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition:
      grid-template-rows var(--pl-duration) var(--pl-ease-out),
      visibility var(--pl-duration);
  }

  :host([open]) .panel {
    grid-template-rows: 1fr;
    /* The return to zero keeps its monotone ease so a closing panel never rebounds. */
    transition-timing-function:
      var(--pl-material-settle, var(--pl-ease-out)), ease;
    visibility: visible;
  }

  .inner {
    min-block-size: 0;
    overflow: hidden;
  }

  /* The content lines up with the button text, past the arrow. */
  .content {
    padding-block: 0 var(--pl-pad-panel);
    padding-inline: calc(
        var(--pl-pad-panel) + var(--pl-icon-md) + var(--pl-gap-icon)
      )
      var(--pl-pad-panel);
  }

  @media (prefers-reduced-motion: reduce) {
    .chevron,
    .panel {
      transition: none;
    }
  }

  /* System colors replace ours; the ring keeps a solid style, and nothing fades. */
  @media (forced-colors: active) {
    .trigger,
    .chevron,
    .panel {
      transition: none;
    }

    :host(:not(:last-child)) {
      border-color: CanvasText;
    }

    .trigger:focus-visible {
      outline-color: Highlight;
    }

    .trigger:disabled {
      color: GrayText;
    }
  }
`,c=t`<svg class="chevron" part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.25 5.75 5.5 5.5q.75.75 0 1.5l-5.5 5.5" /></svg>`,l=6,u=class extends i{static shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0};static styles=s;static properties={heading:{type:String},value:{type:String,reflect:!0},open:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};constructor(){super(),this.heading=``,this.value=``,this.open=!1,this.disabled=!1}#e=``;#t=0;#n=e=>{this.#e=e.target.assignedNodes({flatten:!0}).map(e=>e.textContent??``).join(``).replace(/\s+/g,` `).trim(),this.requestUpdate()};#r=()=>{if(this.disabled)return;let e=!this.open;this.dispatchEvent(new CustomEvent(`pl-before-toggle`,{detail:{value:this.value,open:e},bubbles:!0,composed:!0,cancelable:!0}))&&(this.open=e,this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{value:this.value,open:this.open},bubbles:!0,composed:!0})))};disconnectedCallback(){super.disconnectedCallback(),this.#t++}willUpdate(e){e.get(`open`)!==!0||this.open||this.renderRoot.querySelector(`#panel:focus-within`)&&this.renderRoot.querySelector(`#trigger`)?.focus({preventScroll:!0})}updated(e){if(!e.has(`open`)||e.get(`open`)===this.open)return;let t=++this.#t;this.open?this.closest(`pl-accordion`)?.closeOthers(this):e.get(`open`)===!0&&this.#i(t)}async#i(e){let t=this.value,n=this.renderRoot.querySelector(`#panel`).getAnimations().filter(e=>{let t=e.transitionProperty;return t===`grid-template-rows`||t===`visibility`});await Promise.allSettled(n.map(e=>e.finished)),!this.open&&e===this.#t&&this.isConnected&&this.dispatchEvent(new CustomEvent(`pl-after-close`,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.closest(`pl-accordion`),t=Math.min(6,Math.max(1,Math.round(e?.level??3)||3)),i=(e?.items.length??0)<=l;return r`
      <div class="heading" part="heading" role="heading" aria-level=${t}>
        <button
          id="trigger"
          class="trigger"
          part="trigger"
          type="button"
          aria-expanded=${this.open?`true`:`false`}
          aria-controls="panel"
          ?disabled=${this.disabled}
          @click=${this.#r}
        >
          ${c}
          <span class="label" part="label"
            >${this.heading}<slot
              name="heading"
              @slotchange=${this.#n}
            ></slot
          ></span>
        </button>
      </div>
      <div
        id="panel"
        class="panel"
        part="panel"
        ?inert=${!this.open}
        role=${i?`region`:n}
        aria-label=${i?`${this.heading} ${this.#e}`.trim():n}
      >
        <div class="inner">
          <div class="content" part="content"><slot></slot></div>
        </div>
      </div>
    `}},d=class extends i{static styles=o;static properties={multiple:{type:Boolean,reflect:!0},level:{type:Number,reflect:!0}};#e=new a(this,{items:()=>this.items.filter(e=>!e.disabled),orientation:`vertical`,wrap:!0,tabStops:`all`,ignore:e=>{let t=e.composedPath()[0],n=t instanceof Element?t.getRootNode():null;return!(t instanceof HTMLButtonElement&&n instanceof ShadowRoot&&n.host.parentElement===this)}});constructor(){super(),this.multiple=!1,this.level=3}get items(){return[...this.querySelectorAll(`:scope > pl-accordion-item`)]}closeOthers(e){if(!this.multiple)for(let t of this.items)t!==e&&(t.open=!1)}#t=()=>{let[e]=this.items.filter(e=>e.open);e&&this.closeOthers(e);for(let e of this.items)e.requestUpdate()};updated(e){(e.has(`level`)||e.has(`multiple`))&&this.#t()}render(){return r`<slot @slotchange=${this.#t}></slot>`}};customElements.define(`pl-accordion-item`,u),customElements.define(`pl-accordion`,d);