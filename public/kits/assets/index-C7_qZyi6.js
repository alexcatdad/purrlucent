import"./shared-DKXCsAgB.js";import{a as e,i as t,n,r,t as i}from"./lit-DQKkt9tB.js";import{i as a,n as o,r as s}from"./glyphs-Bnld9CRv.js";import{a as c,i as l,n as u,t as d}from"./button-CT1nzldX.js";import{i as f,r as p,t as m}from"./locale-JMj2T1bN.js";import{t as h}from"./roving-focus-C4M9zVeS.js";var g=e`
  :host {
    --_s: calc(var(--pl-spacing) * 8);

    display: inline-grid;
    place-items: center;
    inline-size: var(--_s);
    block-size: var(--_s);
    flex: none;
    overflow: hidden;
    vertical-align: middle;
    border-radius: var(--pl-radius-full);
    background-color: var(--pl-color-muted-1);
    color: var(--pl-color-foreground);
    font-family: var(--pl-font-sans);
    font-size: calc(var(--_s) * 0.4);
    font-weight: var(--pl-weight-semibold);
    line-height: 1;
    user-select: none;
  }

  :host([hidden]) {
    display: none;
  }

  :host([size="sm"]) {
    --_s: calc(var(--pl-spacing) * 6);
  }

  :host([size="lg"]) {
    --_s: calc(var(--pl-spacing) * 10);
  }

  :host([size="xl"]) {
    --_s: calc(var(--pl-spacing) * 12);
  }

  [part="initials"],
  [part="image"] {
    grid-area: 1 / 1;
  }

  [part="image"] {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }

  @media (forced-colors: active) {
    :host {
      border: 1px solid ButtonText;
      background: Canvas;
      color: CanvasText;
    }
  }
`;function _(e){let t=e.trim().split(/\s+/).filter(Boolean);return[t[0],t.length>1?t.at(-1):void 0].map(e=>e?Array.from(e)[0]:``).join(``).toLocaleUpperCase()}var v=class extends i{static styles=g;static properties={src:{},name:{},size:{reflect:!0},_status:{state:!0}};constructor(){super(),this.src=``,this.name=``,this.size=`md`,this._status=`loading`}willUpdate(e){e.has(`src`)&&(this._status=`loading`);let t=(this.name??``).trim();t?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,t)):this.getAttribute(`role`)===`img`&&(this.removeAttribute(`role`),this.removeAttribute(`aria-label`))}render(){let e=this.src&&this._status!==`error`;return r`${this._status===`loaded`&&e?``:r`<span part="initials" aria-hidden="true"
            >${_(this.name||``)}</span
          >`}${e?r`<img
            part="image"
            alt=""
            aria-hidden="true"
            src=${this.src}
            @load=${()=>this._status=`loaded`}
            @error=${()=>this._status=`error`}
          />`:``}`}};customElements.define(`pl-avatar`,v);var y=e=>{if(e===`select`){let e=document.createElement(`select`);return e.required=!0,e.append(new Option(``,``)),e}let t=document.createElement(`input`);return t.type=e,t.required=!0,t},b=new Map,x=(e,t,n)=>{let r=f(e);if(r)return r[n];let i=b.get(t);return i===void 0&&(i=y(t).validationMessage,b.set(t,i)),i||p(e)[n]},ee=e`
  :host {
    --_h: var(--pl-size-md);
    --_box: var(--pl-icon-md);
    --_gap: var(--pl-space-1);
    --_off: var(--pl-color-muted-1);
    --_tint: transparent;

    /* A label that wraps grows the row downwards: the box stays beside its first
       line, and the padding keeps a one-line row exactly the control height. */
    display: inline-flex;
    align-items: flex-start;
    gap: var(--_gap);
    box-sizing: border-box;
    min-block-size: var(--_h);
    padding-block: max(0px, calc((var(--_h) - 1lh) / 2));
    min-inline-size: var(--pl-size-hit-min);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    cursor: var(--pl-cursor-interactive);
  }

  :host([hidden]) {
    display: none;
  }

  :host([size="lg"]) {
    --_h: var(--pl-size-lg);
    --_box: var(--pl-icon-lg);
  }

  :host([size="xl"]) {
    --_h: var(--pl-size-xl);
    --_box: calc(var(--pl-spacing) * 6);
    --_gap: var(--pl-space-2);
  }

  [part="box"] {
    display: grid;
    flex: none;
    place-items: center;
    box-sizing: border-box;
    inline-size: var(--_box);
    block-size: var(--_box);
    /* Centered on the first line of the label. */
    margin-block-start: calc((1lh - var(--_box)) / 2);
    border-radius: var(--_r);
    background-color: var(--_off);
    backdrop-filter: var(--pl-lens,) var(--pl-material-control-filter);
    box-shadow: var(--_off-outline, 0 0 transparent), var(--pl-material-edge);
    color: var(--pl-color-selected-foreground);
    user-select: none;
    transition:
      background-color var(--pl-duration-fast) var(--pl-ease-out),
      opacity var(--pl-duration-fast) var(--pl-ease-out);
  }

  /* The empty box has a boundary over its translucent face. */
  :host(:not(:state(disabled), :state(checked), :state(indeterminate)))
    [part="box"] {
    --_off-outline: inset 0 0 0 1px var(--pl-color-input-border);
  }

  /* Increased contrast outlines the box instead of lighting its edge. */
  @media (prefers-contrast: more) {
    [part="box"] {
      box-shadow: var(--pl-boundary);
    }
  }

  svg {
    inline-size: 100%;
    block-size: 100%;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 3;
    transform: scale(0);
    transition: transform var(--pl-duration) var(--pl-ease-out);
  }

  .dot {
    fill: currentColor;
    stroke: none;
  }

  [part="label"] {
    overflow-wrap: anywhere;
  }

  /* No label text: the box alone, centered in its hit region. */
  :host(:not(:state(labelled))) {
    justify-content: center;
    gap: 0;
  }

  :host(:not(:state(labelled))) [part="label"] {
    display: none;
  }

  :host(:is(:state(checked), :state(indeterminate))) {
    --_off: var(--pl-color-selected);
  }

  :host(:is(:state(checked), :state(indeterminate))) [part="box"] {
    background-image: linear-gradient(var(--_tint) 0 0);
  }

  :host(:is(:state(checked), :state(indeterminate))) svg {
    transform: none;
  }

  .dash {
    display: none;
  }

  :host(:state(indeterminate)) .dash {
    display: inline;
  }

  :host(:state(indeterminate)) .check {
    display: none;
  }

  /* Hover and pressed darken a filled box and deepen an empty one. */
  @media (hover: hover) {
    :host(:hover:not(:state(disabled))) {
      --_tint: color-mix(in srgb, var(--pl-color-shade) 8%, transparent);
    }

    :host(
      :hover:not(:state(disabled), :state(checked), :state(indeterminate))
    ) {
      --_off: color-mix(in srgb, var(--pl-color-foreground) 15%, transparent);
    }
  }

  /* :not(:state(disabled)) matches the hover rules' specificity, so the later press wins. */
  :host(:state(pressed):not(:state(disabled))) {
    --_tint: color-mix(in srgb, var(--pl-color-shade) 16%, transparent);
  }

  :host(:state(pressed):not(:state(checked), :state(indeterminate))) {
    --_off: color-mix(in srgb, var(--pl-color-foreground) 19%, transparent);
  }

  :host(:state(disabled)) {
    cursor: var(--pl-cursor-disabled);
    color: var(--pl-color-disabled-foreground);
  }

  :host(:state(disabled)) [part="box"] {
    --_off: var(--pl-color-muted-3);
  }

  /* An empty disabled box keeps an outline, so it still reads against the page. */
  :host(:state(disabled):not(:is(:state(checked), :state(indeterminate))))
    [part="box"] {
    box-shadow: inset 0 0 0 1px var(--pl-color-disabled-foreground);
  }

  :host(:state(disabled):is(:state(checked), :state(indeterminate)))
    [part="box"] {
    --_off: var(--pl-color-selected);

    opacity: 0.45;
  }

  /* The ring follows the box, not the whole row. */
  :host(:focus-visible) {
    outline: none;
  }

  :host(:focus-visible) [part="box"] {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  @media (forced-colors: active) {
    [part="box"] {
      border: 1px solid ButtonText;
      background: Canvas;
      box-shadow: var(--pl-material-edge);
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host(:is(:state(checked), :state(indeterminate))) [part="box"] {
      background: Highlight;
    }

    svg {
      transition: none;
    }

    :host(:state(disabled)) {
      color: GrayText;
    }

    :host(:state(disabled)) [part="box"] {
      border-color: GrayText;
      opacity: 1;
    }

    :host(:state(disabled):is(:state(checked), :state(indeterminate)))
      [part="box"] {
      background: GrayText;
      color: Canvas;
    }

    :host(:focus-visible) [part="box"] {
      outline-color: Highlight;
    }
  }
`,S=e`
  :host {
    --_r: calc(var(--pl-radius-control-inner) / 2);
  }

  /* A field marks its control invalid; the message beside it says why. */
  :host([aria-invalid="true"]) [part="box"] {
    box-shadow: inset 0 0 0 1px var(--pl-color-destructive);
  }
`,C=class extends i{static formAssociated=!0;static styles=[ee,S];static properties={checked:{type:Boolean},indeterminate:{type:Boolean},name:{reflect:!0},value:{},size:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0}};type=`checkbox`;pressable=new d(this,{disabled:()=>this.matches(`:disabled`),enter:!1});#e=this.pressable.internals;constructor(){super(),new u(this,`[part=box]`),this.checked=!1,this.indeterminate=!1,this.name=``,this.value=`on`,this.size=`md`,this.required=!1,this.disabled=!1,this.readonly=!1,this.addEventListener(`pl-press`,()=>{this.readonly||(this.checked=!this.checked,this.indeterminate=!1,this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{checked:this.checked},bubbles:!0,composed:!0})),a(this,`input`,`change`))})}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`checkbox`)}formResetCallback(){this.checked=this.hasAttribute(`checked`),this.indeterminate=this.hasAttribute(`indeterminate`)}formStateRestoreCallback(e){this.checked=e===`true`,this.indeterminate=!1}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}#t(e,t){t?this.#e.states.add(e):this.#e.states.delete(e)}updated(){let e=this.matches(`:disabled`);e?this.removeAttribute(`tabindex`):this.tabIndex=0,this.setAttribute(`aria-checked`,this.indeterminate?`mixed`:String(this.checked)),e?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`),this.required?this.setAttribute(`aria-required`,`true`):this.removeAttribute(`aria-required`),this.readonly?this.setAttribute(`aria-readonly`,`true`):this.removeAttribute(`aria-readonly`),this.#t(`checked`,this.checked),this.#t(`indeterminate`,this.indeterminate),this.#t(`disabled`,e),this.#e.setFormValue(this.checked?this.value:null,String(this.checked)),this.#e.setValidity({valueMissing:this.required&&!this.checked},x(this,`checkbox`,`checkRequired`))}#n=e=>{this.#t(`labelled`,e.target.assignedNodes().some(e=>e.textContent?.trim()))};render(){return r`<span part="box"
        ><svg viewBox="0 0 24 24" aria-hidden="true">
          <path class="check" d="M5 12l5 5l10-10" />
          <path class="dash" d="M7 12h10" /></svg></span
      ><span part="label"
        ><slot @slotchange=${this.#n}></slot
      ></span>`}};customElements.define(`pl-checkbox`,C);var te=e`
  :host {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--pl-space-4);
    box-sizing: border-box;
    padding: var(--pl-space-8) var(--pl-space-4);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    text-align: center;
  }

  [part="text"] {
    max-inline-size: calc(var(--pl-spacing) * 80);
    overflow-wrap: anywhere;
  }

  [part="title"] {
    font-size: var(--pl-text-lg);
    line-height: var(--pl-leading-body);
    font-weight: var(--pl-weight-bold);
  }

  slot[name="description"] {
    display: block;
    color: var(--pl-color-muted-foreground);
  }

  ::slotted([slot="title"]),
  ::slotted([slot="description"]) {
    display: block;
    margin: 0;
    font: inherit;
  }

  /* Wrappers show only when something is slotted, so the gap stays even. */
  [hidden] {
    display: none !important;
  }

  [part="icon"] {
    display: contents;
  }

  ::slotted([slot="icon"]) {
    box-sizing: border-box;
    inline-size: calc(var(--pl-spacing) * 12);
    block-size: calc(var(--pl-spacing) * 12);
    padding: var(--pl-space-3);
    border-radius: var(--pl-radius-control);
    background: var(--pl-color-muted-1);
    color: var(--pl-color-muted-foreground);
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  [part="action"] {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--pl-gap-controls);
  }

  @media (forced-colors: active) {
    ::slotted([slot="icon"]) {
      background: none;
    }
  }
`,ne=class extends i{static styles=te;render(){return r`<div part="icon" hidden>
        <slot name="icon" @slotchange=${s}></slot>
      </div>
      <div part="text">
        <div part="title"><slot name="title"></slot></div>
        <slot name="description"></slot>
      </div>
      <div part="action" hidden>
        <slot name="action" @slotchange=${s}></slot>
      </div>`}};customElements.define(`pl-empty`,ne);var re=[`aria-required`,`aria-invalid`,`aria-describedby`,`aria-errormessage`],ie=e=>e?.textContent?.replace(/\s+/g,` `).trim()??``,ae=[`aria-describedby`,`aria-errormessage`];function oe(e,t){let n=e.getRootNode();return(e.getAttribute(t)??``).split(/\s+/).map(e=>e?n.getElementById?.(e):null).filter(e=>!!e)}var se=(e,t)=>oe(e,t).map(ie).filter(Boolean),ce=class{#e;#t;#n=!1;constructor(e,t){this.#e=e,this.#t=new MutationObserver(()=>{this.#r(),t()})}observe(){this.#n=!0,this.#r()}disconnect(){this.#n=!1,this.#t.disconnect()}#r(){if(!this.#n)return;let e=this.#e;this.#t.disconnect(),this.#t.observe(e,{attributeFilter:re});let t=ae.filter(t=>e.hasAttribute(t));if(t.length){for(let n of t)for(let t of oe(e,n))this.#t.observe(t,{childList:!0,subtree:!0,characterData:!0});this.#t.observe(e.getRootNode(),{attributeFilter:[`id`],childList:!0,subtree:!0})}}},w=new WeakMap;function le(e,t){e.getAttribute(`aria-required`)===`true`?t.setAttribute(`aria-required`,`true`):t.removeAttribute(`aria-required`);let n=e.getAttribute(`aria-invalid`),r=!!n&&n!==`false`;r&&t.setAttribute(`aria-invalid`,n===``?`true`:n);let i=[...se(e,`aria-describedby`),...r?se(e,`aria-errormessage`):[]].join(` `),a=w.get(t),o=t.getAttribute(`aria-description`);return i?(o===null||o===a)&&(t.setAttribute(`aria-description`,i),w.set(t,i)):a!==void 0&&o===a&&(t.removeAttribute(`aria-description`),w.delete(t)),r}var ue=r`<div part="message" id="message">
  ${o}<span></span>
</div>`;function de(e,t,n,r=t.validationMessage){e.querySelector(`[part=message] span`).textContent=n?r:``,n?t.setAttribute(`aria-describedby`,`message`):t.removeAttribute(`aria-describedby`)}var fe=e=>e instanceof Element?e.getAttribute(`aria-hidden`)===`true`?``:e.getAttribute(`aria-label`)??(e instanceof HTMLImageElement?e.alt:[...e.childNodes].map(fe).join(``)):e.nodeType===Node.TEXT_NODE?e.textContent??``:``,pe=e=>[...e].map(e=>fe(e).replace(/\s+/g,` `).trim()).filter(Boolean).join(` `)||void 0,me=[e`
  :host {
    --_h: var(--pl-size-md);
    --_pad: var(--pl-pad-control);
    --_edge: var(--pl-color-input-border);

    display: inline-grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--pl-gap-form);
    inline-size: calc(var(--pl-spacing) * 40);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  /* A dense field, the height of a small button; a coarse pointer raises it
     to the touch size. The text keeps its size. */
  :host([size="sm"]) {
    --_h: var(--pl-size-sm);
    --_pad: var(--pl-space-2);
  }

  :host([size="lg"]) {
    --_h: var(--pl-size-lg);
  }

  :host([size="xl"]) {
    --_h: var(--pl-size-xl);
    --_pad: var(--pl-pad-control-xl);
  }

  :host(:state(user-invalid)) {
    --_edge: var(--pl-color-destructive);
  }

  [part="label"] {
    overflow-wrap: anywhere;
  }

  :host(:not(:state(labelled))) [part="label"] {
    display: none;
  }

  /* The validation message: the icon and text say what the red edge only shows. */
  [part="message"] {
    display: flex;
    align-items: flex-start;
    justify-self: stretch;
    min-inline-size: 0;
    gap: var(--pl-gap-icon);
    color: var(--pl-color-destructive-text);
    font-size: var(--pl-text-xs);
    overflow-wrap: anywhere;
  }

  :host(:not(:state(user-invalid))) [part="message"] {
    display: none;
  }

  [part="message"] svg {
    flex: none;
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  [part="field"] {
    display: flex;
    align-items: center;
    gap: var(--pl-gap-icon);
    box-sizing: border-box;
    block-size: var(--_h);
    padding-inline: var(--_pad);
    border-radius: var(--pl-radius-control);
    background: var(--pl-material-field);
    backdrop-filter: var(--pl-lens,) var(--pl-material-control-filter);
    box-shadow:
      var(--pl-material-edge),
      0 0 0 1px var(--_edge);
    outline: var(--pl-ring-width) solid transparent;
    outline-offset: var(--pl-ring-offset);
    cursor: text;
    transition:
      background-color var(--pl-duration-fast) var(--pl-ease-out),
      box-shadow var(--pl-duration-fast) var(--pl-ease-out),
      outline-color var(--pl-duration-fast) var(--pl-ease-out);
  }

  [part="field"]:has([part="control"]:focus-visible) {
    outline-color: var(--pl-color-ring);
  }

  [part="control"] {
    flex: 1;
    min-inline-size: 0;
    block-size: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    color: inherit;
    font: inherit;
    font-size: var(--pl-text-field);
    caret-color: var(--pl-color-accent-text);
    appearance: none;
  }

  /* The UA paints its autofill colour on the input; cover it with the shell's. */
  [part="control"]:-webkit-autofill {
    -webkit-text-fill-color: var(--pl-color-foreground);
    box-shadow: inset 0 0 0 calc(var(--pl-spacing) * 1000) var(--pl-color-input);
  }

  [part="control"]::placeholder {
    color: var(--pl-color-muted-foreground);
    opacity: 1;
  }

  :host(:disabled) [part="field"] {
    background: var(--pl-color-muted-disabled);
    box-shadow: 0 0 0 1px var(--pl-color-border);
    color: var(--pl-color-disabled-foreground);
    cursor: var(--pl-cursor-disabled);
  }

  :host(:disabled) [part="control"] {
    -webkit-text-fill-color: var(--pl-color-disabled-foreground);
  }

  :host(:disabled) [part="control"]::placeholder {
    color: var(--pl-color-disabled-foreground);
    -webkit-text-fill-color: var(--pl-color-disabled-foreground);
  }

  /* Inside a pl-input-group the group draws the edge, fill and ring. */
  :host([data-grouped]) [part="field"] {
    background: none;
    backdrop-filter: none;
    box-shadow: none;
    outline-color: transparent;
  }

  @media (pointer: coarse) and (forced-colors: none) {
    :host(:disabled) [part="field"] {
      --_small-fill: var(--pl-color-muted-disabled);
      --_small-edge: 0 0 0 1px var(--pl-color-border);
    }

    :host([size="sm"]:not([data-grouped])) [part="field"] {
      position: relative;
      isolation: isolate;
      background: none;
      box-shadow: none;
      backdrop-filter: none;
    }

    :host([size="sm"]:not([data-grouped])) [part="field"]::before {
      content: "";
      position: absolute;
      inset: calc((var(--_h) - var(--pl-visual-sm)) / 2) 0;
      z-index: -1;
      border-radius: inherit;
      pointer-events: none;
      backdrop-filter: var(--pl-lens,) var(--pl-material-control-filter);
      background: var(--_small-fill, var(--pl-material-field));
      box-shadow: var(
        --_small-edge,
        var(--pl-material-edge),
        0 0 0 1px var(--_edge)
      );
    }
  }

  @media (forced-colors: active) {
    [part="field"] {
      border: 1px solid ButtonText;
      background: Field;
      box-shadow: none;
      forced-color-adjust: none;
      color: FieldText;
    }

    [part="control"]::placeholder {
      color: GrayText;
    }

    [part="field"]:has([part="control"]:focus-visible) {
      outline-color: Highlight;
    }

    :host(:state(user-invalid)) [part="field"] {
      border-style: dashed;
    }

    :host(:disabled) [part="field"] {
      border-color: GrayText;
      background: Field;
      color: GrayText;
    }

    :host(:disabled) [part="control"] {
      -webkit-text-fill-color: GrayText;
    }

    :host([data-grouped]) [part="field"] {
      border: 0;
      background: none;
      outline-color: transparent;
    }
  }
`,e`
    /* Room for about five characters beside the glyph and the clear button. */
    :host(:state(search)) {
      inline-size: max(
        calc(var(--pl-spacing) * 40),
        calc(
          var(--_pad) + var(--pl-icon-lg) + var(--pl-gap-icon) * 2 +
            var(--pl-size-hit-min) + var(--pl-spacing) * 12
        )
      );
    }

    :host(:state(clearable)) [part="field"] {
      padding-inline-end: 0;
    }

    [part="control"]::-webkit-search-decoration,
    [part="control"]::-webkit-search-cancel-button,
    [part="control"]::-webkit-search-results-button {
      appearance: none;
      display: none;
    }

    /* A value wider than the field ends in an ellipsis while it is not being edited. */
    [part="control"] {
      text-overflow: ellipsis;
    }

    /* With a web font the dots show as empty boxes until it loads. */
    [part="control"][type="password"] {
      font-family: system-ui, sans-serif;
      letter-spacing: 0.125em;
    }

    [part="glyph"] {
      flex: none;
      inline-size: var(--pl-icon-lg);
      block-size: auto;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    [part="clear"] {
      flex: none;
      display: grid;
      place-items: center;
      inline-size: var(--pl-size-hit-min);
      block-size: var(--pl-size-hit-min);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--pl-radius-full);
      background: none;
      color: var(--pl-color-muted-foreground);
      cursor: var(--pl-cursor-interactive);
      transition:
        color var(--pl-duration-fast) var(--pl-ease-out),
        opacity var(--pl-duration-slow) var(--pl-ease-out);

      @starting-style {
        opacity: 0;
      }
    }

    /* A small field's clear button is the field's height, as a small button's
       hit region is its own. */
    :host([size="sm"]) [part="clear"] {
      inline-size: var(--_h);
      block-size: var(--_h);
    }

    [part="clear"] svg {
      inline-size: var(--pl-icon-md);
      block-size: auto;
      fill: currentColor;
    }

    [part="clear"]:active {
      color: var(--pl-color-foreground);
    }

    [part="clear"]:focus-visible {
      outline: var(--pl-ring-width) solid var(--pl-color-ring);
      outline-offset: calc(var(--pl-ring-width) * -1);
    }

    @media (forced-colors: active) {
      [part="clear"] {
        color: ButtonText;
      }

      [part="clear"]:focus-visible {
        outline-color: Highlight;
      }
    }
  `],he=t`<svg part="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></svg>`,ge=t`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" /></svg>`,_e=class extends i{static formAssociated=!0;static shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0};static styles=me;static properties={type:{reflect:!0},value:{},label:{},size:{reflect:!0},name:{reflect:!0},placeholder:{},required:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},minlength:{},maxlength:{},min:{},max:{},step:{},pattern:{},autocomplete:{},inputmode:{},clearLabel:{attribute:`clear-label`},_labelled:{state:!0}};#e=this.attachInternals();#t=!1;#n=new MutationObserver(()=>this.#h());#r=new ce(this,()=>this.#s());constructor(){super(),new u(this,`[part=field]`),this.addEventListener(`invalid`,()=>{this.#t=!0,this.#s()}),this.addEventListener(`focusin`,()=>this.requestUpdate()),this.type=`text`,this.value=``,this.size=`md`,this.name=``,this.required=!1,this.readonly=!1,this.disabled=!1,this.clearLabel=``,this._labelled=!1}#i=``;get#a(){return this.renderRoot?.querySelector(`input`)}connectedCallback(){super.connectedCallback(),this.#n.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.#r.observe(),this.#h()}disconnectedCallback(){super.disconnectedCallback(),this.#n.disconnect(),this.#r.disconnect()}get form(){return this.#e.form}get labels(){return this.#e.labels}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){this.#i=e,this.#s()}formResetCallback(){this.#t=!1,this.value=this.getAttribute(`value`)??``,this.requestUpdate()}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}formStateRestoreCallback(e){this.value=e}updated(){this.#o(`search`,this.type===`search`),this.#o(`labelled`,this._labelled),this.#o(`clearable`,this.#c),this.#s()}#o(e,t){t?this.#e.states.add(e):this.#e.states.delete(e)}#s(){let e=this.#a;if(!e)return;e.setCustomValidity(this.#i);let t=this.#t&&!e.validity.valid;this.#e.setFormValue(e.value),this.#e.setValidity(e.validity,e.validationMessage,e),this.#o(`user-invalid`,t),t?e.setAttribute(`aria-invalid`,`true`):e.removeAttribute(`aria-invalid`),le(this,e),de(this.renderRoot,e,t)}get#c(){return this.type===`search`&&!!this.value&&!this.readonly&&!this.matches(`:disabled`)}#l(e){this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value},bubbles:!0,composed:!0}))}#u=e=>{this.value=e.target.value,this.#s(),this.#l(`pl-input`)};#d=()=>{this.#t=!0,this.#s(),this.#l(`pl-change`),a(this,`change`)};#f=()=>{this.#t=!0,this.#s()};#p(){let e=this.#a;e.value=``,this.value=``,e.focus(),this.#s(),this.#l(`pl-input`),a(this,`input`),this.#l(`pl-change`),a(this,`change`)}#m=e=>{e.isComposing||e.defaultPrevented||(e.key===`Enter`?l(this.#e.form,e):e.key===`Escape`&&this.#c&&(e.preventDefault(),this.#p()))};#h(){this._labelled=!!this.textContent?.trim()}render(){let e=this.type===`search`;return r`<label part="label" for="control"><slot></slot></label>
      <div part="field">
        ${e?he:n}
        <input
          id="control"
          part="control"
          type=${this.type}
          .value=${this.value}
          name=${c(this.name||void 0)}
          aria-label=${this._labelled?n:c(this.label||pe(this.labels))}
          placeholder=${c(this.placeholder)}
          ?required=${this.required}
          ?readonly=${this.readonly}
          ?disabled=${this.matches(`:disabled`)}
          minlength=${c(this.minlength)}
          maxlength=${c(this.maxlength)}
          min=${c(this.min)}
          max=${c(this.max)}
          step=${c(this.step)}
          pattern=${c(this.pattern)}
          autocomplete=${c(this.autocomplete)}
          inputmode=${c(this.inputmode)}
          @input=${this.#u}
          @change=${this.#d}
          @blur=${this.#f}
          @keydown=${this.#m}
        />
        ${this.#c?r`<button
                part="clear"
                type="button"
                aria-label=${this.clearLabel||p(this).clear}
                @mousedown=${e=>e.preventDefault()}
                @click=${()=>this.#p()}
              >
                ${ge}
              </button>`:n}
      </div>
      ${ue}`}};customElements.define(`pl-input`,_e);var ve=class{#e;#t;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}hostConnected(){document.addEventListener(`keydown`,this.#n),document.addEventListener(`pointerdown`,this.#r,!0)}hostDisconnected(){document.removeEventListener(`keydown`,this.#n),document.removeEventListener(`pointerdown`,this.#r,!0)}#n=e=>{e.key===`Escape`&&this.#t.enabled()&&this.#t.onDismiss(`escape`)};#r=e=>{!e.composedPath().includes(this.#e)&&this.#t.enabled()&&this.#t.onDismiss(`outside`)}};function ye(e,t,n){let r=t.toLowerCase(),i=r.length===1?n+1:Math.max(n,0);for(let t=0;t<e.length;t++){let n=(i+t)%e.length;if(e[n].toLowerCase().startsWith(r))return n}return-1}var T=8,E=(e,t,n)=>Math.max(T,Math.min(e,n-T-t));function D(e,t,n,r=e){t.style.position=`fixed`;let i=e.getBoundingClientRect(),{width:a,height:o}=t.getBoundingClientRect(),{clientWidth:s,clientHeight:c}=document.documentElement,l=getComputedStyle(e).direction===`rtl`,u=getComputedStyle(t),d=e=>parseFloat(u[`margin${e}`])||0,f=o+d(`Top`)+d(`Bottom`),p=a+d(`Left`)+d(`Right`),[m=``,h]=n.split(`-`),g=m===`start`||m===`end`,_=(e,t,n)=>e>=T&&e+t<=n-T,v=(e,t,n)=>n(e)||!n(t)?e:t;if(g){let e=m===`start`!==l,n=r.getBoundingClientRect(),a=n.left-p,u=n.right,[g,y]=e?[a,u]:[u,a],b=v(g,y,e=>_(e,p,s)),x=h===`start`?i.top-d(`Top`):h===`end`?i.bottom-o-d(`Top`):i.top+i.height/2-f/2;return t.style.left=`${E(b,p,s)}px`,t.style.top=`${E(x,f,c)}px`,b===a?`left`:`right`}let y=m===`bottom`,b=i.bottom,x=i.top-f,[ee,S]=y?[b,x]:[x,b],C=v(ee,S,e=>_(e,f,c)),te=h?h===`start`===l?i.right-a-d(`Left`):i.left-d(`Left`):i.left+i.width/2-p/2;return t.style.top=`${E(C,f,c)}px`,t.style.left=`${E(te,p,s)}px`,C===x?`top`:`bottom`}var be=class{#e;#t;#n;constructor(e,t,n){this.#n=e,this.#e=t,this.#t=n,e.addController(this)}reposition=()=>{this.#t().style.setProperty(`--_min-inline-size`,`${this.#e().offsetWidth}px`),D(this.#e(),this.#t(),`bottom-start`)};sync(e){let t=this.#t();return e&&!t.matches(`:popover-open`)?(t.showPopover(),this.reposition(),addEventListener(`resize`,this.reposition),addEventListener(`scroll`,this.reposition,!0),!0):(!e&&t.matches(`:popover-open`)&&(t.hidePopover(),this.hostDisconnected()),!1)}hostConnected(){this.#n.requestUpdate()}hostDisconnected(){removeEventListener(`resize`,this.reposition),removeEventListener(`scroll`,this.reposition,!0)}},xe=e`
  :host {
    --_size: var(--pl-size-md);
    --_pad: var(--pl-pad-control);
    --_glyph: var(--pl-icon-md);
    --_face: var(--pl-material-control-strong);
    --_face-pressed: var(--pl-material-control-strong-pressed);
    --_face-hover: color-mix(in srgb, var(--_face), var(--_face-pressed));

    display: inline-grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--pl-gap-form);
    inline-size: calc(var(--pl-spacing) * 40);
    vertical-align: middle;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  /* A dense picker, the height of a small button; a coarse pointer raises it
     to the touch size. The text keeps its size. */
  :host([size="sm"]) {
    --_size: var(--pl-size-sm);
    --_pad: var(--pl-space-2);
    --_glyph: var(--pl-icon-sm);
  }

  :host([size="lg"]) {
    --_size: var(--pl-size-lg);
  }

  :host([size="xl"]) {
    --_size: var(--pl-size-xl);
    --_pad: var(--pl-pad-control-xl);
  }

  [part="label"] {
    overflow-wrap: anywhere;
  }

  :host(:not(:state(labelled))) [part="label"] {
    display: none;
  }

  [part="trigger"] {
    user-select: none;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    inline-size: 100%;
    block-size: var(--_size);
    margin: 0;
    border: 0;
    border-radius: var(--pl-radius-control);
    padding: 0;
    padding-inline-start: var(--_pad);
    background: var(--_face);
    backdrop-filter: var(--pl-lens,) var(--pl-material-control-filter);
    box-shadow: var(--pl-material-edge);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    text-align: start;
    cursor: var(--pl-cursor-interactive);
    transition:
      background-color var(--pl-duration-fast) var(--pl-ease-out),
      color var(--pl-duration-fast) var(--pl-ease-out);
  }

  /* Increased contrast outlines the trigger instead of lighting its edge. */
  @media (prefers-contrast: more) {
    [part="trigger"] {
      --_small-edge: var(--pl-boundary);
      box-shadow: var(--pl-boundary);
    }
  }

  @media (hover: hover) {
    [part="trigger"]:hover {
      --_small-fill: var(--_face-hover);
      background: var(--_face-hover);
    }
  }

  [part="trigger"]:active,
  [part="trigger"][aria-expanded="true"] {
    --_small-fill: var(--_face-pressed);
    background: var(--_face-pressed);
  }

  [part="trigger"][aria-disabled="true"] {
    cursor: var(--pl-cursor-disabled);
    --_small-fill: var(--pl-color-secondary-disabled);
    background: var(--pl-color-secondary-disabled);
    color: var(--pl-color-disabled-foreground);
  }

  [part="trigger"]:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  [part="value"] {
    flex: 1;
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  [part="value"].placeholder {
    color: var(--pl-color-muted-foreground);
  }

  [part="trigger"][aria-disabled="true"] [part="value"].placeholder {
    color: inherit;
  }

  [part="glyph"] {
    flex: none;
    box-sizing: border-box;
    inline-size: var(--_size);
    block-size: var(--_size);
    padding: calc((var(--_size) - var(--_glyph)) / 2);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  @media (pointer: coarse) and (forced-colors: none) {
    :host([size="sm"]:not([data-grouped])) [part="trigger"] {
      position: relative;
      isolation: isolate;
      background: none;
      box-shadow: none;
      backdrop-filter: none;
    }

    :host([size="sm"]:not([data-grouped])) [part="trigger"]::before {
      content: "";
      position: absolute;
      inset: calc((var(--_size) - var(--pl-visual-sm)) / 2) 0;
      z-index: -1;
      border-radius: inherit;
      pointer-events: none;
      backdrop-filter: var(--pl-lens,) var(--pl-material-control-filter);
      background: var(--_small-fill, var(--_face));
      box-shadow: var(--_small-edge, var(--pl-material-edge));
    }
  }

  @media (forced-colors: active) {
    [part="trigger"] {
      border: 1px solid ButtonText;
      background: ButtonFace;
      color: ButtonText;
      forced-color-adjust: none;
    }

    [part="trigger"][aria-expanded="true"] {
      border-color: Highlight;
    }

    [part="trigger"][aria-disabled="true"] {
      border-color: GrayText;
      color: GrayText;
    }

    [part="trigger"]:focus-visible {
      outline-color: Highlight;
    }

    [part="value"].placeholder {
      color: GrayText;
    }
  }
`,Se=e`
  [part="listbox"] {
    box-sizing: border-box;
    overflow-y: auto;
    overscroll-behavior: contain;
    max-block-size: min(
      calc(var(--pl-size-row) * 8),
      calc(100dvh - var(--pl-space-4))
    );
    min-inline-size: var(--_min-inline-size);
    inline-size: max-content;
    max-inline-size: calc(100vw - var(--pl-space-4));
    inset: auto;
    margin: var(--pl-space-1) 0;
    border: 0;
    border-radius: var(--pl-radius-panel);
    padding: var(--pl-pad-surface);
    background: var(--pl-material-panel);
    backdrop-filter: var(--pl-lens,) var(--pl-material-panel-filter);
    box-shadow: var(--pl-material-edge), var(--pl-elevation-panel);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    transition: opacity var(--pl-duration) var(--pl-ease-out);
  }

  /* Entry only: nothing waits for an exit animation to end. */
  @starting-style {
    [part="listbox"]:popover-open {
      opacity: 0;
    }
  }

  @media (forced-colors: active) {
    [part="listbox"] {
      border: 1px solid CanvasText;
      background: Canvas;
      color: CanvasText;
      transition: none;
    }
  }
`,Ce=e`
  :host {
    --_label: calc(var(--pl-pad-item) + var(--pl-icon-sm) + var(--pl-gap-icon));

    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-block-size: var(--pl-size-row);
    border-radius: var(--pl-radius-row);
    padding-inline: var(--_label) var(--pl-pad-item);
    outline: none;
    white-space: nowrap;
    cursor: var(--pl-cursor-interactive);
    transition:
      background-color var(--pl-duration-fast) var(--pl-ease-out),
      color var(--pl-duration-fast) var(--pl-ease-out);
  }

  [part="check"] {
    position: absolute;
    inset-inline-start: var(--pl-pad-item);
    inset-block-start: calc(50% - var(--pl-icon-sm) / 2);
    inline-size: var(--pl-icon-sm);
    block-size: var(--pl-icon-sm);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0;
  }

  :host([aria-selected="true"]) [part="check"] {
    opacity: 1;
  }

  /* [data-active]: the option a combobox points at while focus stays in its field. */
  :host(:not([aria-disabled="true"]):focus),
  :host(:not([aria-disabled="true"])[data-active]) {
    background: var(--pl-color-selected);
    color: var(--pl-color-selected-foreground);
  }

  @media (hover: hover) {
    :host(:not([aria-disabled="true"]):hover) {
      background: var(--pl-color-selected);
      color: var(--pl-color-selected-foreground);
    }
  }

  /* Inset, so the popup does not clip it. */
  :host(:focus-visible) {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  :host([aria-disabled="true"]) {
    cursor: var(--pl-cursor-disabled);
    color: var(--pl-color-disabled-foreground);
  }

  /* The ring's own color matches the selection fill it sits on. */
  :host(:not([aria-disabled="true"]):focus-visible) {
    outline-color: var(--pl-color-selected-foreground);
  }

  @media (forced-colors: active) {
    :host(:not([aria-disabled="true"]):focus),
    :host(:not([aria-disabled="true"])[data-active]),
    :host(:not([aria-disabled="true"]):hover) {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host([aria-disabled="true"]) {
      color: GrayText;
    }

    :host(:focus-visible) {
      outline-color: HighlightText;
    }
  }
`,we=500,Te=class extends i{static styles=Ce;static properties={value:{reflect:!0},selected:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},action:{type:Boolean,reflect:!0},chosen:{state:!0}};#e;get value(){return this.#e??``}set value(e){this.#e=e}constructor(){super(),this.selected=!1,this.disabled=!1,this.action=!1,this.chosen=!1}get label(){return this.textContent?.trim()??``}get optionValue(){return this.#e??this.label}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`),this.tabIndex=-1}updated(){this.setAttribute(`aria-selected`,String(this.chosen)),this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return r`<svg part="check" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12l5 5l10 -10" /></svg
      ><slot></slot>`}},Ee=class extends i{static formAssociated=!0;static shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0};static styles=[xe,Se];static properties={value:{reflect:!0},name:{reflect:!0},label:{reflect:!0},placeholder:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},size:{reflect:!0},open:{type:Boolean,reflect:!0},_labelled:{state:!0}};#e=this.attachInternals();#t=``;#n;#r;#i;#a=new MutationObserver(()=>{this.#g(),this.requestUpdate()});#o=new be(this,()=>this.#l,()=>this.#u);constructor(){super(),new u(this,`[part=trigger]`),new u(this,()=>this.renderRoot.querySelector(`[part=listbox]`)),this.value=``,this.name=``,this.label=``,this.placeholder=``,this.required=!1,this.disabled=!1,this.size=`md`,this.open=!1,this._labelled=!1,new ve(this,{enabled:()=>this.open,onDismiss:e=>this.#d(e===`escape`)}),this.addEventListener(`keydown`,this.#m),this.addEventListener(`click`,this.#p),this.addEventListener(`focusin`,e=>{e.target.closest(`pl-option`)||this.requestUpdate()})}get#s(){return[...this.querySelectorAll(`pl-option`)]}get#c(){return this.#s.find(e=>e.optionValue===this.value)}get#l(){return this.shadowRoot.querySelector(`[part=trigger]`)}get#u(){return this.shadowRoot.querySelector(`[part=listbox]`)}formResetCallback(){this.value=this.#i??``}formStateRestoreCallback(e){this.value=e}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}#d(e){this.open=!1,e&&this.#l.focus()}#f(e){if(e.disabled)return;let t=e.optionValue!==this.value;this.value=e.optionValue,this.#d(!0),t&&(this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{value:this.value},bubbles:!0,composed:!0})),a(this,`input`,`change`))}#p=e=>{let t=e.target.closest(`pl-option`);t&&this.#f(t)};#m=e=>{if(this.matches(`:disabled`)||e.ctrlKey||e.metaKey)return;let{key:t}=e,n=this.#s.filter(e=>!e.disabled),r=this.getRootNode().activeElement,i=n.findIndex(e=>e===r),a=t=>{e.preventDefault(),this.open?t?.focus():(this.#r=t,this.open=!0)};if(t===`Tab`)this.open&&this.#d(!0);else if(t===`Escape`)this.open&&e.preventDefault();else if(t===`ArrowDown`||t===`ArrowUp`)a(this.open?n[i+(t===`ArrowDown`?1:-1)]:void 0);else if(t===`Home`||t===`End`)a(t===`Home`?n[0]:n.at(-1));else if(t===`Enter`||t===` `&&!this.#t)this.open?(e.preventDefault(),n[i]&&this.#f(n[i])):a(void 0);else if(t.length===1&&!e.altKey&&(t!==` `||this.#t)){this.#t+=t,clearTimeout(this.#n),this.#n=setTimeout(()=>this.#t=``,we);let e=ye(n.map(e=>e.label),this.#t,this.open?i:n.indexOf(this.#c));e>=0&&a(n[e])}};#h=()=>{this.#i===void 0&&(this.#i=this.value||this.#s.find(e=>e.selected)?.optionValue||``,this.value=this.#i),this.requestUpdate()};connectedCallback(){super.connectedCallback(),this.#a.observe(this,{subtree:!0,characterData:!0,childList:!0}),this.#g()}disconnectedCallback(){super.disconnectedCallback(),this.#a.disconnect()}willUpdate(){this.open&&this.matches(`:disabled`)&&(this.open=!1)}#g(){this._labelled=!!this.querySelector(`:scope > [slot=label]`)?.textContent?.trim()}updated(){this._labelled?this.#e.states.add(`labelled`):this.#e.states.delete(`labelled`);let e=this.#c;for(let t of this.#s)t.chosen=t===e;this.#e.setFormValue(e?this.value:null),this.#e.setValidity({valueMissing:this.required&&(!e||this.value===``)},x(this,`select`,`selectRequired`),this.#l),this.#o.sync(this.open)&&((this.#r??e??this.#s.find(e=>!e.disabled))?.focus(),this.#r=void 0)}render(){let e=this.#c,t=this.matches(`:disabled`),i=this._labelled?[...this.querySelectorAll(`:scope > [slot=label]`)].map(e=>e.textContent?.trim()).join(` `):this.label||pe(this.#e.labels);return r`<span
        part="label"
        @click=${()=>!t&&this.#l.focus()}
        ><slot name="label"></slot
      ></span>
      <div
        part="trigger"
        role="combobox"
        tabindex=${t?-1:0}
        aria-haspopup="listbox"
        aria-expanded=${this.open}
        aria-controls="list"
        aria-label=${c(i)}
        aria-required=${this.required?`true`:n}
        aria-disabled=${t?`true`:n}
        @click=${()=>!t&&(this.open=!this.open)}
      >
        <span part="value" class=${e?``:`placeholder`}
          >${e?.label??this.placeholder}</span
        >${r`<svg part="glyph" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 9l4 -4l4 4" />
          <path d="M16 15l-4 4l-4 -4" />
        </svg>`}
      </div>
      <div
        part="listbox"
        id="list"
        role="listbox"
        popover="manual"
        aria-label=${c(i)}
      >
        <slot @slotchange=${this.#h}></slot>
      </div>`}};customElements.define(`pl-option`,Te),customElements.define(`pl-select`,Ee);var De=e`
  [data-glass-entry]:popover-open {
    animation: var(--pl-material-entry-animation, none)
      var(--_entry-duration, var(--pl-duration)) var(--pl-ease-out);
  }

  [data-glass-entry="bottom"] {
    --_entry-y: calc(-1 * var(--pl-space-1));
  }

  [data-glass-entry="top"] {
    --_entry-y: var(--pl-space-1);
  }

  [data-glass-entry="right"] {
    --_entry-x: calc(-1 * var(--pl-space-1));
  }

  [data-glass-entry="left"] {
    --_entry-x: var(--pl-space-1);
  }

  @keyframes pl-glass-entry {
    from {
      translate: var(--_entry-x, 0) var(--_entry-y, 0);
    }

    to {
      translate: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-glass-entry]:popover-open {
      animation: none;
    }
  }
`,Oe=e`
  :host {
    display: inline-block;
  }

  :host([hidden]) {
    display: none;
  }

  /* A submenu has no box of its own; its parent row anchors it. */
  :host([slot="submenu"]) {
    display: contents;
  }

  [part="point"] {
    position: fixed;
    inline-size: 0;
    block-size: 0;
  }

  [part="menu"] {
    box-sizing: border-box;
    overflow-y: auto;
    overscroll-behavior: contain;
    max-block-size: calc(100dvh - var(--pl-space-4));
    min-inline-size: calc(var(--pl-spacing) * 61);
    inline-size: max-content;
    max-inline-size: calc(100vw - var(--pl-space-4));
    inset: auto;
    margin: var(--pl-space-1) 0;
    border: 0;
    border-radius: var(--pl-radius-panel);
    padding: var(--pl-pad-surface);
    background: var(--pl-material-panel);
    backdrop-filter: var(--pl-lens,) var(--pl-material-panel-filter);
    box-shadow: var(--pl-material-edge), var(--pl-elevation-panel);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    transition: opacity var(--pl-duration) var(--pl-ease-out);
  }

  /* A submenu sits inside its parent's popup, which is a backdrop root: a glass
     panel would blur nothing but the parent's own row text. The panel material
     stays on top of an opaque page color so the rows keep their contrast. */
  :host([slot="submenu"]) [part="menu"] {
    min-inline-size: 0;
    margin: 0;
    background:
      linear-gradient(var(--pl-material-panel) 0 0), var(--pl-color-background);
    backdrop-filter: none;
  }

  /* Beside the trigger the gap runs along the inline axis. */
  :host([placement="start"]) [part="menu"],
  :host([placement="end"]) [part="menu"] {
    margin: 0 var(--pl-space-1);
  }

  [part="header"] {
    padding: var(--pl-space-1) var(--pl-pad-item);
    cursor: default;
  }

  [part="header"][hidden] {
    display: none;
  }

  /* Entry only: nothing waits for an exit animation to end. */
  @starting-style {
    [part="menu"]:popover-open {
      opacity: 0;
    }
  }

  @media (forced-colors: active) {
    [part="menu"],
    :host([slot="submenu"]) [part="menu"] {
      border: 1px solid CanvasText;
      background: Canvas;
      color: CanvasText;
      transition: none;
    }
  }
`,ke=e`
  :host {
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-block-size: var(--pl-size-row);
    border-radius: var(--pl-radius-row);
    padding-block: var(--pl-space-1);
    padding-inline: var(--pl-pad-item);
    outline: none;
    white-space: nowrap;
    cursor: var(--pl-cursor-interactive);
    transition:
      background-color var(--pl-duration-fast) var(--pl-ease-out),
      color var(--pl-duration-fast) var(--pl-ease-out);
  }

  :host([hidden]) {
    display: none;
  }

  :host([destructive]) {
    color: var(--pl-color-destructive-text);
  }

  [part="check"] {
    flex: none;
    inline-size: var(--pl-icon-sm);
    block-size: var(--pl-icon-sm);
    margin-inline-end: var(--pl-gap-icon);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0;
  }

  :host([checked]) [part="check"] {
    opacity: 1;
  }

  /* The gap sits in this wrapper, not on the icon: page CSS that zeroes
     margins reaches a slotted element but never the shadow tree. An empty
     slot adds no width and no gap. */
  .icon {
    flex: none;
    display: flex;
    align-items: center;
  }

  .icon[data-filled] {
    padding-inline-end: var(--pl-gap-icon);
  }

  ::slotted([slot="icon"]) {
    flex: none;
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* A link lays its content out like the row itself, and its ::after covers the whole row. */
  [part="link"] {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    outline: none;
  }

  /* The gap sits here: the detail below is ltr, so its own inline start is always the left. */
  [part="text"] {
    flex: 1;
    margin-inline-end: var(--pl-space-2);
  }

  [part="label"],
  [part="description"] {
    display: block;
  }

  [part="description"] {
    color: var(--pl-color-muted-foreground);
    font-size: var(--pl-text-xs);
  }

  [part="description"][hidden] {
    display: none;
  }

  /* Shortcuts read left to right in every language. */
  [part="detail"] {
    direction: ltr;
    color: var(--pl-color-muted-foreground);
  }

  [part="chevron"] {
    flex: none;
    inline-size: var(--pl-icon-sm);
    block-size: var(--pl-icon-sm);
    margin-inline-start: var(--pl-space-2);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    color: var(--pl-color-muted-foreground);
  }

  :host(:dir(rtl)) [part="chevron"] {
    transform: scaleX(-1);
  }

  /* Zero-size anchors for a submenu: beside the row, and on its other side. */
  [part="anchor"],
  [part="anchor-flip"] {
    position: absolute;
    inline-size: 0;
    block-size: 0;
    inset-block-start: calc(var(--pl-pad-surface) * -1);
  }

  [part="anchor"] {
    inset-inline-start: calc(100% + var(--pl-pad-surface) + var(--pl-space-1));
  }

  [part="anchor-flip"] {
    inset-inline-start: calc((var(--pl-pad-surface) + var(--pl-space-1)) * -1);
  }

  :host(:not([disabled]):focus) {
    background: var(--pl-color-selected);
    color: var(--pl-color-selected-foreground);
  }

  :host(:not([disabled]):focus)
    :is([part="detail"], [part="description"], [part="chevron"]) {
    color: inherit;
  }

  @media (hover: hover) {
    :host(:not([disabled], [aria-expanded="true"]):hover) {
      background: var(--pl-color-selected);
      color: var(--pl-color-selected-foreground);
    }

    :host(:not([disabled], [aria-expanded="true"]):hover)
      :is([part="detail"], [part="description"], [part="chevron"]) {
      color: inherit;
    }
  }

  /* The row that owns the open submenu, while focus is elsewhere. */
  :host([aria-expanded="true"]:not(:focus)) {
    background: color-mix(in srgb, var(--pl-color-foreground) 8%, transparent);
  }

  /* Inset, so the popup does not clip it. */
  :host(:focus-visible) {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  :host([disabled]) {
    color: var(--pl-color-disabled-foreground);
    cursor: var(--pl-cursor-disabled);
  }

  :host([disabled]) [part="description"] {
    color: inherit;
  }

  @media (forced-colors: active) {
    :host(:not([disabled]):focus) {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host([aria-expanded="true"]:not(:focus)) {
      outline: 1px solid CanvasText;
    }

    :host([disabled]),
    :host([disabled]) [part="description"] {
      color: GrayText;
    }

    :host(:focus-visible) {
      outline-color: HighlightText;
    }
  }
`,Ae=e`
  :host {
    display: block;
    block-size: 1px;
    margin: var(--pl-space-1) var(--pl-pad-item);
    border-radius: var(--pl-radius-row);
    background: color-mix(in srgb, var(--pl-color-foreground) 12%, transparent);
  }

  @media (forced-colors: active) {
    :host {
      background: CanvasText;
      forced-color-adjust: none;
    }
  }
`,je=e`
  :host {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    block-size: var(--pl-size-row);
    padding-inline: var(--pl-pad-item);
    color: var(--pl-color-muted-foreground);
    font-weight: var(--pl-weight-bold);
    white-space: nowrap;
  }

  @media (forced-colors: active) {
    :host {
      color: CanvasText;
    }
  }
`,Me=500,Ne=200,Pe=`:disabled, [aria-disabled=true]`,Fe=e=>{let t=e.target;t.parentElement?.toggleAttribute(`data-filled`,t.assignedElements().length>0)},O=class extends i{static styles=ke;static properties={value:{reflect:!0},type:{reflect:!0},checked:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},destructive:{type:Boolean,reflect:!0},detail:{reflect:!0},description:{reflect:!0},href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},indent:{type:Boolean,reflect:!0},hasSubmenu:{state:!0},hasDescriptionSlot:{state:!0}};#e=this.attachInternals();constructor(){super(),this.value=``,this.type=``,this.checked=!1,this.disabled=!1,this.destructive=!1,this.detail=``,this.description=``,this.href=``,this.target=``,this.rel=``,this.indent=!1,this.hasSubmenu=!1,this.hasDescriptionSlot=!1}get#t(){return this.hasDescriptionSlot||this.description!==``}get#n(){return this.shadowRoot?.querySelector(`[part=link]`)??null}click(){let e=this.#n;e&&!this.disabled?e.click():super.click()}get label(){return[...this.childNodes].filter(e=>e instanceof Element?!e.slot:e.nodeType===Node.TEXT_NODE).map(e=>e.textContent).join(``).trim()}get itemValue(){return this.value||this.label}get submenu(){return this.querySelector(`:scope > pl-menu`)}connectedCallback(){super.connectedCallback(),this.tabIndex=-1}updated(){let e=this.type===`checkbox`||this.type===`radio`;this.setAttribute(`role`,e?`menuitem${this.type}`:`menuitem`),this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`),e?this.setAttribute(`aria-checked`,String(this.checked)):this.removeAttribute(`aria-checked`),this.hasSubmenu?this.setAttribute(`aria-haspopup`,`menu`):this.removeAttribute(`aria-haspopup`),this.#e.ariaLabelledByElements=this.hasSubmenu||this.#t?[this.shadowRoot.querySelector(`[part=label]`)]:null,this.#e.ariaDescribedByElements=this.#t?[this.shadowRoot.querySelector(`[part=description]`)]:null}render(){let e=r`${this.indent?r`<svg part="check" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12l5 5l10 -10" />
            </svg>`:n}<span class="icon"><slot name="icon" @slotchange=${Fe}></slot></span
      ><span part="text"
        ><span part="label"><slot></slot></span
        ><span part="description" ?hidden=${!this.#t}
          ><slot
            name="description"
            @slotchange=${e=>this.hasDescriptionSlot=e.target.assignedNodes().length>0}
            >${this.description}</slot
          ></span
        ></span
      ><span part="detail"><slot name="detail">${this.detail}</slot></span>`;return r`${e}${this.href&&!this.disabled?r`<a
              part="link"
              tabindex="-1"
              aria-hidden="true"
              href=${this.href}
              target=${this.target||n}
              rel=${this.rel||n}
            ></a>`:n}${this.hasSubmenu?r`<svg part="chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6l-6 6" />
            </svg>`:n}<span part="anchor" aria-hidden="true"></span
      ><span part="anchor-flip" aria-hidden="true"></span
      ><slot
        name="submenu"
        @slotchange=${()=>this.hasSubmenu=this.submenu!==null}
      ></slot>`}},Ie=class extends i{static styles=Ae;connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`separator`)}},Le=class extends i{static styles=je;connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`presentation`)}render(){return r`<slot></slot>`}},Re=class extends i{static styles=[De,Oe];static properties={label:{reflect:!0},open:{type:Boolean,reflect:!0},placement:{reflect:!0},hasHeader:{state:!0}};#e=``;#t;#n;#r=`first`;#i=null;#a=!1;constructor(){super(),new u(this,()=>this.renderRoot.querySelector(`[part=menu]`)),this.label=``,this.open=!1,this.placement=`bottom-start`,this.hasHeader=!1,new ve(this,{enabled:()=>this.open&&!this.#o,onDismiss:e=>this.#f(e===`escape`)}),this.addEventListener(`keydown`,this.#b),this.addEventListener(`click`,this.#y),this.addEventListener(`pointerover`,this.#S),this.addEventListener(`mousedown`,this.#x)}get#o(){return this.slot===`submenu`?this.parentElement:null}get#s(){let e=this.#o;return e?e.parentElement.#s:this}get#c(){return[...this.children].filter(e=>e instanceof O)}get#l(){return this.#c.filter(e=>!e.disabled)}get#u(){return this.querySelector(`:scope > [slot=trigger]`)}get#d(){return this.shadowRoot.querySelector(`[part=menu]`)}showAt(e,t){let n=this.shadowRoot.querySelector(`[part=point]`);n.style.left=`${e}px`,n.style.top=`${t}px`;let r=this.open;this.#i=document.activeElement,this.#a=!0,this.#r=`first`,this.open=!0,r&&this.#C()}show(){let e=this.open;this.#a=!1,this.#g(`first`),e&&this.#C()}hide(){this.open&&this.#f(!0)}#f(e){for(let e of this.querySelectorAll(`pl-menu`))e.open=!1;let t=this.matches(`:focus-within`);this.open=!1,this.#a=!1,(e||t&&this.#o)&&(this.#o??this.#u??this.#i)?.focus()}#p(e,t){let n=e.submenu;n&&!e.disabled&&(this.#m(e),n.#r=t?`first`:null,n.open=!0)}#m(e){for(let t of this.#c){let n=t.submenu;t!==e&&n&&n.#f(!1)}}#h(e){let t=[...this.children],n=e=>e instanceof O&&e.type===`radio`;if(e.type===`checkbox`)e.checked=!e.checked;else if(e.type===`radio`){let r=t.indexOf(e),i=r;for(;n(t[r-1]);)r--;for(;n(t[i+1]);)i++;for(let n of t.slice(r,i+1))n.checked=n===e}this.dispatchEvent(new CustomEvent(`pl-select`,{detail:{value:e.itemValue,item:e},bubbles:!0,composed:!0})),this.#s.#f(!0)}#g(e){this.#r=e,this.open?this.#_():this.open=!0}#_(){let e=this.#l;(this.#r===`last`?e.at(-1):e[0])?.focus()}#v(e){let t=e.target;return t.closest(`pl-menu`)===this?t:null}#y=e=>{let t=this.#v(e);if(!t)return;let n=t.closest(`[slot=trigger]`);if(n){if(n.matches(Pe))return;this.open?this.#f(!0):this.#g(`first`);return}let r=t.closest(`pl-menu-item`);r&&!r.disabled&&(r.submenu?this.#p(r,!0):this.#h(r))};#b=e=>{let t=this.#v(e);if(!t||e.ctrlKey||e.metaKey)return;let{key:n}=e,r=this.#l,i=r.indexOf(t),a=this.matches(`:dir(rtl)`),o=this.#o,s=t.closest(`[slot=trigger]`);if(s){n!==`ArrowDown`&&n!==`ArrowUp`||s.matches(Pe)||(e.preventDefault(),this.#g(n===`ArrowDown`?`first`:`last`));return}if(i<0||!this.open)return;let c=t=>{e.preventDefault(),r[(t+r.length)%r.length]?.focus()},l=r[i].submenu;if(n===`Tab`)this.#s.#f(!0);else if(n===`Escape`&&l?.open)e.preventDefault(),e.stopPropagation(),l.#f(!1);else if(n===`ArrowDown`)c(i+1);else if(n===`ArrowUp`)c(i-1);else if(n===`Home`)c(0);else if(n===`End`)c(-1);else if(n===(a?`ArrowLeft`:`ArrowRight`)){let t=r[i];t.submenu&&(e.preventDefault(),this.#p(t,!0))}else if(o&&(n===(a?`ArrowRight`:`ArrowLeft`)||n===`Escape`))e.preventDefault(),e.stopPropagation(),this.#f(!0);else if(n===`Enter`||n===` `&&!this.#e)e.preventDefault(),r[i].click();else if(n.length===1&&!e.altKey&&(n!==` `||this.#e)){e.preventDefault(),this.#e+=n,clearTimeout(this.#t),this.#t=setTimeout(()=>this.#e=``,Me);let t=ye(r.map(e=>e.label),this.#e,i);t>=0&&r[t].focus()}};#x=e=>{this.#v(e)?.closest(`pl-menu-item`)?.disabled&&e.preventDefault()};#S=e=>{if(e.pointerType===`touch`)return;clearTimeout(this.#n);let t=this.#v(e)?.closest(`pl-menu-item`);t&&!t.disabled&&(t.focus({preventScroll:!0}),this.#n=setTimeout(()=>{t.submenu?this.#p(t,!1):this.#m(null)},Ne))};#C=()=>{let e=this.#d,t=this.#o;if(!t){let t=this.#u,n=this.#a?this.shadowRoot.querySelector(`[part=point]`):t??this.shadowRoot.querySelector(`[part=point]`);e.style.marginBlock=this.#a?`0`:``;let r=this.#a?`bottom-start`:this.placement,i=/^(start|end)/.test(r)&&t?.matches(`pl-sidebar-item`)?t.closest(`pl-sidebar`):null,a=i?.shadowRoot?.querySelector(`dialog[open]`)??i;e.style.marginInline=a||/^(start|end)-/.test(r)?`var(--pl-space-1)`:``;let o=D(n,e,r,a??n);t&&!this.#a?e.dataset.glassEntry=o:delete e.dataset.glassEntry;return}delete e.dataset.glassEntry;let n=t.shadowRoot.querySelector(`[part=anchor]`);D(n,e,`bottom-start`);let r=e.getBoundingClientRect(),i=n.getBoundingClientRect(),a=this.matches(`:dir(rtl)`)?r.right-i.right:r.left-i.left;Math.abs(a)>1&&D(t.shadowRoot.querySelector(`[part=anchor-flip]`),e,`bottom-end`)};#w(){let e=this.#o??this.#u;this.#o||e?.setAttribute(`aria-haspopup`,`menu`),e?.setAttribute(`aria-expanded`,String(this.open))}#T=()=>{let e=this.#c,t=e.some(e=>e.type);for(let n of e)n.indent=t};updated(e){if(this.#w(),!e.has(`open`)){e.has(`placement`)&&this.open&&this.#C();return}let t=this.#d;this.open&&!t.matches(`:popover-open`)?(!this.#o&&!this.#a&&(this.#i=document.activeElement),t.showPopover(),this.#C(),addEventListener(`resize`,this.#C),addEventListener(`scroll`,this.#C,!0),this.#r&&this.#_(),this.#o||(this.#r=`first`)):!this.open&&t.matches(`:popover-open`)&&(this.querySelector(`pl-menu-item:focus`)&&(this.#o??this.#u??this.#i)?.focus(),t.hidePopover(),removeEventListener(`resize`,this.#C),removeEventListener(`scroll`,this.#C,!0)),e.get(`open`)!==void 0&&this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{open:this.open},bubbles:!this.#o,composed:!0}))}#E=new MutationObserver(()=>this.#T());connectedCallback(){super.connectedCallback(),this.#E.observe(this,{subtree:!0,attributes:!0,attributeFilter:[`type`]})}disconnectedCallback(){super.disconnectedCallback(),this.#E.disconnect(),clearTimeout(this.#t),clearTimeout(this.#n),removeEventListener(`resize`,this.#C),removeEventListener(`scroll`,this.#C,!0)}render(){return r`<slot
        name="trigger"
        @slotchange=${()=>this.#w()}
      ></slot
      ><span part="point" aria-hidden="true"></span>
      <div
        part="menu"
        role="menu"
        popover="manual"
        aria-label=${this.label||n}
      >
        <div part="header" role="group" ?hidden=${!this.hasHeader}>
          <slot
            name="header"
            @slotchange=${e=>this.hasHeader=e.target.assignedNodes().length>0}
          ></slot>
        </div>
        <slot @slotchange=${this.#T}></slot>
      </div>`}};customElements.define(`pl-menu-item`,O),customElements.define(`pl-menu-separator`,Ie),customElements.define(`pl-menu-label`,Le),customElements.define(`pl-menu`,Re);function ze(){try{return!0}catch{return!1}}function Be(e){if(e==null)return 1;if(e===1||e===2)return e;if(!ze())throw RangeError(`pl-sidebar-item: level must be 1 or 2, received ${String(e)}`);return 2}e`
  :host {
    --pl-material-ghost-text: var(--pl-material-chrome-text);

    display: block;
    box-sizing: border-box;
    background: var(--pl-material-bar);
    backdrop-filter: var(--pl-lens,) var(--pl-material-bar-filter);
    box-shadow: var(--pl-material-edge);
    color: var(--pl-color-foreground);
    padding: var(--pl-space-2) var(--pl-space-4);
  }

  /* The content-facing edge. */
  @media (prefers-contrast: more) {
    :host {
      border-block-end: 1px solid var(--pl-color-input-border);
    }
  }

  @media (forced-colors: active) {
    :host {
      border-block-end: 1px solid CanvasText;
    }
  }
`;var k=e`
  @media (forced-colors: active) {
    :host {
      border: 1px solid CanvasText;
    }
  }
`,Ve=e`
  :host {
    display: block;
    box-sizing: border-box;
    background: var(--pl-material-sidebar);
    backdrop-filter: var(--pl-lens,) var(--pl-material-sidebar-filter);
    box-shadow: var(--pl-material-edge), var(--pl-elevation-panel);
    border-radius: var(--pl-radius-panel);
    color: var(--pl-color-foreground);
    padding: var(--pl-space-2);
  }

  ${k}
`;e`
  :host {
    display: block;
    box-sizing: border-box;
    background: var(--pl-material-panel);
    backdrop-filter: var(--pl-lens,) var(--pl-material-panel-filter);
    box-shadow: var(--pl-material-edge), var(--pl-elevation-panel);
    border-radius: var(--pl-radius-panel);
    color: var(--pl-color-foreground);
    padding: var(--pl-space-4);
  }

  ${k}
`,e`
  :host {
    display: block;
    box-sizing: border-box;
    background: var(--pl-material-sheet);
    backdrop-filter: var(--pl-lens,) var(--pl-material-sheet-filter);
    box-shadow: var(--pl-material-edge), var(--pl-elevation-sheet);
    border-radius: var(--pl-radius-panel);
    color: var(--pl-color-foreground);
    padding: var(--pl-space-6);
  }

  ${k}
`,e`
  :host {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    background: var(--pl-color-background);
    backdrop-filter: none;
    border-block-end: 1px solid var(--pl-color-border);
    color: var(--pl-color-foreground);
    min-block-size: var(--pl-touch-min);
    padding: var(--pl-space-2) var(--pl-space-4);
  }
`,e`
  :host {
    display: block;
    box-sizing: border-box;
    background: var(--pl-color-background);
    backdrop-filter: none;
    border: 1px solid var(--pl-color-input-border);
    border-radius: var(--pl-radius-control);
    color: var(--pl-color-foreground);
    padding: var(--pl-space-2) var(--pl-space-3);
  }
`;var A=e`
  .control,
  .disclosure,
  .toggle {
    position: relative;
    isolation: isolate;
    box-sizing: border-box;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: var(--pl-cursor-interactive);
  }

  .control::before,
  .disclosure::before,
  .toggle::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: var(--pl-radius-row);
    background-color: var(--_face, transparent);
    transition: background-color var(--pl-duration-fast) var(--pl-ease-out);
  }

  @media (hover: hover) {
    .control:hover::before,
    .disclosure:hover::before,
    .toggle:hover::before {
      background-color: var(--_face-hover);
    }
  }

  .control:active::before,
  .disclosure:active::before,
  .toggle:active::before {
    background-color: var(--_face-pressed);
  }

  .control:focus-visible,
  .disclosure:focus-visible,
  .toggle:focus-visible {
    outline: none;
  }

  .control:focus-visible::before,
  .disclosure:focus-visible::before,
  .toggle:focus-visible::before {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(var(--pl-ring-width) * -1);
  }

  @media (forced-colors: active) {
    .control::before,
    .disclosure::before,
    .toggle::before {
      transition: none;
    }

    .control:focus-visible::before,
    .disclosure:focus-visible::before,
    .toggle:focus-visible::before {
      outline-color: Highlight;
    }
  }
`,j=e`
  --_text: var(--pl-text-sm);
  --_leading: var(--pl-leading-normal);
  --_row: max(var(--pl-size-nav), var(--pl-size-hit-min));
  --_glyph: var(--pl-icon-md);
  --_head: calc(var(--pl-spacing) * 4.5);
  --_head-text: var(--pl-text-xs);
  --_head-leading: var(--pl-leading-tight);
`,He=e`
  --_text: var(--pl-text-lg);
  --_leading: var(--pl-leading-body);
  --_row: max(var(--pl-size-nav-lg), var(--pl-size-hit-min));
  --_glyph: calc(var(--pl-spacing) * 4.5);
  --_head: var(--pl-icon-lg);
  --_head-text: var(--pl-text-sm);
  --_head-leading: var(--pl-leading-normal);
`,Ue=[Ve,A,e`
    :host {
      display: flex;
      flex-direction: column;
      inline-size: calc(var(--pl-spacing) * 64);
      max-inline-size: 100%;
      padding: 0 var(--pl-space-3) var(--pl-space-4);
      font: var(--pl-weight-regular) var(--_text) / var(--_leading)
        var(--pl-font-sans);
      transition:
        inline-size var(--pl-duration) var(--pl-ease-out),
        padding-inline var(--pl-duration) var(--pl-ease-out);
    }

    /* While it collapses, the content keeps its width and the host clips it,
       so it slides out instead of wrapping. Open, it fits its container. */
    :host(:not([data-overlay])) {
      overflow-x: clip;
    }

    :host([collapsed]:not([data-overlay])) {
      --_content: calc(var(--pl-spacing) * 64 - var(--pl-space-3) * 2);
    }

    :host([hidden]) {
      display: none;
    }

    :host {
      ${j}
    }

    :host([size="lg"]) {
      ${He}
    }

    /* Only the toggle is left; the panel of a narrow screen keeps this size,
       so the sidebar does not move when it closes. */
    :host([collapsed]),
    :host([data-overlay]) {
      inline-size: calc(var(--pl-size-xl) + var(--pl-space-3) * 2);
      padding-block-end: 0;
    }

    /* Without a toggle nothing is left, not even the padding. */
    :host([no-toggle][collapsed]),
    :host([no-toggle][data-overlay]) {
      inline-size: 0;
      padding-inline: 0;
    }

    /* The panel is in the top layer; the host leaves the page flow. */
    :host([data-overlay]) {
      position: fixed;
      inset-block-start: 0;
      inset-inline-start: 0;
    }

    /* A change the screen width caused is not animated. */
    :host([data-snap]),
    :host([data-snap]) nav,
    :host([data-snap]) [part="header"],
    :host([data-snap]) [part="footer"] {
      transition: none;
    }

    nav,
    [part="header"],
    [part="footer"] {
      min-inline-size: var(--_content, 0);
      transition:
        opacity var(--pl-duration) var(--pl-ease-out),
        display var(--pl-duration) allow-discrete;
    }

    /* The content fades out while the width shrinks, then leaves the layout. */
    :host([collapsed]) nav,
    :host([collapsed]) [part="header"],
    :host([collapsed]) [part="footer"] {
      display: none;
      opacity: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      :host,
      nav,
      [part="header"],
      [part="footer"] {
        transition: none;
      }
    }

    /* The header and footer hold what the app pins to the top and bottom, such
       as a logo or the signed-in person; the navigation scrolls between them. */
    [part="header"],
    [part="footer"] {
      flex: none;
      padding: var(--pl-space-2) var(--pl-pad-item);
    }

    nav {
      flex: 1 1 auto;
      min-block-size: 0;
      overflow: clip auto;
    }

    /* A narrow screen shows the sidebar as a modal panel on the start edge over
       a scrim; the sidebar itself keeps the collapsed bar's place. The toggle
       in the panel is the one the page can reach. */
    :host([data-overlay]) .toggle:not(.in-dialog) {
      visibility: hidden;
    }

    dialog {
      display: flex;
      box-sizing: border-box;
      inline-size: calc(var(--pl-spacing) * 64);
      max-inline-size: calc(100vw - var(--pl-space-10));
      block-size: 100dvh;
      max-block-size: 100dvh;
      margin: 0;
      margin-inline: 0 auto;
      border: 0;
      border-start-end-radius: var(--pl-radius-panel);
      border-end-end-radius: var(--pl-radius-panel);
      padding: 0;
      overflow: hidden;
      background: var(--pl-material-sidebar);
      backdrop-filter: var(--pl-lens,) var(--pl-material-sidebar-filter);
      box-shadow: var(--pl-material-edge), var(--pl-elevation-panel);
      color: var(--pl-color-foreground);
      font: inherit;
    }

    .panel {
      display: flex;
      flex: 1;
      flex-direction: column;
      box-sizing: border-box;
      min-inline-size: 0;
      padding: 0 var(--pl-space-3) var(--pl-space-4);
    }

    dialog::backdrop {
      background: var(--pl-color-scrim);
    }

    dialog:not([open]) {
      display: none;
    }

    /* The toggle sits at the trailing end of a bar as tall as a toolbar, so
       the two line up side by side. Its round face is smaller than its hit
       region. */
    .toggle {
      --_face-hover: var(--pl-color-muted-3);
      --_face-pressed: var(--pl-color-muted-1);

      display: grid;
      place-items: center;
      inline-size: var(--pl-size-xl);
      block-size: var(--pl-size-xl);
      margin-block: calc((var(--pl-size-bar) - var(--pl-size-xl)) / 2);
      margin-inline-start: auto;
      padding: 0;
    }

    .toggle::before {
      inset: calc((100% - var(--pl-visual-lg)) / 2);
      border-radius: var(--pl-radius-full);
    }

    .toggle svg {
      inline-size: var(--pl-icon-md);
      block-size: var(--pl-icon-md);
    }

    @media (forced-colors: active) {
      dialog {
        border: var(--pl-ring-width) solid CanvasText;
      }
    }
  `],We=[A,e`
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    /* An item's own size replaces the sidebar's; the font is computed on the
       sidebar, so it is set again here from the item's metrics. */
    :host([size="md"]) {
      ${j}

      font: var(--pl-weight-regular) var(--_text) / var(--_leading) var(--pl-font-sans);
    }

    :host([size="lg"]) {
      ${He}

      font: var(--pl-weight-regular) var(--_text) / var(--_leading) var(--pl-font-sans);
    }

    /* Every row reserves the chevron column, so level 1 labels share a leading
       edge; level 2 indents one step. Hover is half the selected fill. */
    .control,
    .disclosure {
      --_fill: var(--pl-color-muted-3);
      --_face-hover: color-mix(in srgb, var(--_fill) 50%, transparent);
      --_face-pressed: var(--_fill);

      display: grid;
      grid-template-columns:
        calc(var(--pl-icon-md) + var(--pl-space-1)) auto minmax(0, 1fr)
        auto;
      align-items: center;
      inline-size: 100%;
      min-block-size: var(--_row);
      padding: var(--pl-space-1) var(--pl-pad-item);
      text-align: start;
      text-decoration: none;
    }

    :host([expandable]) .control {
      font-weight: var(--pl-weight-regular);
    }

    /* Beside a link, the disclosure button covers the link's chevron column,
       so the label keeps the edge it has on a button row. */
    :host([expandable]) {
      position: relative;
    }

    .disclosure {
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      z-index: 1;
      display: flex;
      align-items: center;
      inline-size: auto;
      min-inline-size: var(--pl-size-hit-min);
      padding-inline: var(--pl-pad-item) var(--pl-space-1);
    }

    :host([level="2"]) .control {
      padding-inline-start: calc(var(--pl-pad-item) + var(--pl-indent));
    }

    /* A label that does not fit ends in an ellipsis; the item then offers the
       full text as its title. */
    .label {
      grid-column: 3;
      min-inline-size: 0;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    /* The second line is muted and smaller than the label, and truncates too. */
    ::slotted([slot="description"]) {
      display: block;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      font-size: var(--pl-text-xs);
      line-height: var(--pl-leading-tight);
      font-weight: var(--pl-weight-regular);
      color: var(--pl-color-muted-foreground);
    }

    /* The gap sits in this wrapper, not on the icon: page CSS that zeroes
       margins reaches a slotted element but never the shadow tree. An empty
       slot adds no column width and no gap. */
    .icon {
      grid-column: 2;
      display: grid;
      align-items: center;
    }

    .icon[data-filled] {
      padding-inline-end: var(--pl-gap-icon);
    }

    ::slotted([slot="icon"]) {
      inline-size: var(--_glyph);
      block-size: var(--_glyph);
      color: var(--pl-color-accent-text);
    }

    /* An avatar is a person's picture, not a glyph: it takes the larger share
       of the row and sets its own initials from that size. */
    ::slotted(pl-avatar[slot="icon"]) {
      --_s: calc(var(--_glyph) * 1.5);

      inline-size: var(--_s);
      block-size: var(--_s);
    }

    /* The grip of a reorderable item floats over the trailing end of the row,
       so it takes no room from the label while hidden. Its width comes from the
       icon, not the row; a coarse pointer gets the touch size from its hit area.
       Shown, the label and detail fade out beneath it. */
    :host([reorderable]) {
      --_grip: calc(var(--pl-icon-md) + var(--pl-space-2));
      /* How far the label and detail fade under a shown grip; hidden, the fade
         sits past their end, so they show whole. The text fades rather than
         a fill covering it, so any row fill or glass shows through unchanged. */
      --_fade: calc(var(--pl-space-2) * -1);

      position: relative;
    }

    :host([reorderable]) .label,
    :host([reorderable]) ::slotted([slot="detail"]) {
      mask-image: linear-gradient(
        to left,
        transparent var(--_fade),
        Canvas calc(var(--_fade) + var(--pl-space-2))
      );
    }

    :host([reorderable]:dir(rtl)) .label,
    :host([reorderable]:dir(rtl)) ::slotted([slot="detail"]) {
      mask-image: linear-gradient(
        to right,
        transparent var(--_fade),
        Canvas calc(var(--_fade) + var(--pl-space-2))
      );
    }

    :host([reorderable]:focus-within),
    :host([reorderable][data-dragging]) {
      --_fade: var(--_grip);
    }

    @media (hover: hover) {
      :host([reorderable]:hover) {
        --_fade: var(--_grip);
      }
    }

    .reorder-menu {
      display: contents;
    }

    .handle {
      position: absolute;
      inset-block: 0;
      inset-inline-end: 0;
      z-index: 1;
      display: grid;
      place-items: center;
      inline-size: var(--_grip);
      border: 0;
      border-radius: var(--pl-radius-row);
      padding: 0;
      background: transparent;
      color: var(--pl-color-muted-foreground);
      cursor: grab;
      touch-action: none;
      user-select: none;
      opacity: 0;
      transition: opacity var(--pl-duration-fast) var(--pl-ease-out);
    }

    .handle:focus-visible {
      outline: var(--pl-ring-width) solid var(--pl-color-ring);
      outline-offset: calc(var(--pl-ring-width) * -1);
    }

    @media (forced-colors: active) {
      .handle:focus-visible {
        outline-color: Highlight;
      }
    }

    /* Shown on hover and while the row has focus; a touch screen has no
       hover, so there it is always shown. */
    :host(:focus-within) .handle,
    :host([data-dragging]) .handle {
      opacity: 1;
    }

    @media (hover: hover) {
      :host(:hover) .handle {
        opacity: 1;
      }
    }

    @media (pointer: coarse), (hover: none) {
      .handle {
        opacity: 1;
      }
    }

    /* The hit area reaches the minimum size toward the label. */
    .handle::before {
      content: "";
      position: absolute;
      inset-block: 0;
      inset-inline: min(0px, calc(100% - var(--pl-size-hit-min))) 0;
    }

    @media (prefers-reduced-motion: reduce) {
      .handle {
        transition: none;
      }
    }

    .handle svg {
      inline-size: var(--pl-icon-md);
      block-size: var(--pl-icon-md);
    }

    :host([data-dragging]) {
      z-index: 2;
      box-shadow: var(--pl-elevation-panel);
      border-radius: var(--pl-radius-row);
      background: var(--pl-material-sidebar);
    }

    :host([data-dragging]) .handle {
      cursor: grabbing;
    }

    ::slotted([slot="detail"]) {
      grid-column: 4;
      margin-inline-start: var(--pl-space-2);
      font-weight: var(--pl-weight-regular);
      color: var(--pl-color-muted-foreground);
    }

    :host([selected]) .control {
      --_face: var(--_fill);
      --_face-hover: var(--_fill);
    }

    /* Points inline-end, mirrored in RTL, and turns toward block-end when open. */
    .chevron {
      grid-column: 1;
      inline-size: var(--pl-icon-md);
      block-size: var(--pl-icon-md);
      color: var(--pl-color-muted-foreground);
      transition: transform var(--pl-duration) var(--pl-ease-out);
    }

    :host([expanded]) .chevron {
      transform: rotate(90deg);
    }

    :host(:dir(rtl)) .chevron {
      transform: scaleX(-1);
    }

    :host(:dir(rtl)[expanded]) .chevron {
      transform: scaleX(-1) rotate(90deg);
    }

    /* By default the chevron follows the label and the detail, so the icons
       and labels of group and plain rows share their edges. With
       chevron="start" the leading column above stays. Beside a link, the
       disclosure button takes the trailing end and the link leaves room. */
    :host(:not([chevron="start"])) {
      --_chev-w: calc(
        var(--pl-icon-md) + var(--pl-space-1) + var(--pl-pad-item)
      );
    }

    :host(:not([chevron="start"])[expandable][href]:not([action])) {
      --_chev-w: max(
        var(--pl-size-hit-min),
        calc(var(--pl-icon-md) + var(--pl-space-1) + var(--pl-pad-item))
      );
    }

    :host(:not([chevron="start"])) .control,
    :host(:not([chevron="start"])) .disclosure {
      grid-template-columns: auto minmax(0, 1fr) auto auto;
    }

    :host(:not([chevron="start"])) .icon {
      grid-column: 1;
    }

    :host(:not([chevron="start"])) .label {
      grid-column: 2;
    }

    :host(:not([chevron="start"])) ::slotted([slot="detail"]) {
      grid-column: 3;
    }

    :host(:not([chevron="start"])) .control > .chevron {
      grid-column: 4;
      margin-inline-start: var(--pl-space-1);
    }

    :host(:not([chevron="start"])[expandable][href]:not([action])) .control {
      padding-inline-end: calc(var(--pl-pad-item) + var(--_chev-w));
    }

    :host(:not([chevron="start"])) .disclosure {
      inset-inline: auto 0;
      inline-size: var(--_chev-w);
      justify-content: flex-end;
      padding-inline: 0 var(--pl-pad-item);
    }

    /* The grip stays clear of the chevron. */
    :host(:not([chevron="start"])[expandable]) .handle {
      inset-inline-end: var(--_chev-w);
    }

    /* Where the grip is always shown, its width is reserved in the row, so it
       never covers the label, its ellipsis or the detail. */
    @media (pointer: coarse), (hover: none) {
      :host([reorderable]) .label,
      :host([reorderable]) ::slotted([slot="detail"]),
      :host([reorderable]:dir(rtl)) .label,
      :host([reorderable]:dir(rtl)) ::slotted([slot="detail"]) {
        mask-image: none;
      }

      :host([reorderable]) .control {
        padding-inline-end: calc(var(--pl-pad-item) + var(--_grip));
      }

      :host(
          :not([chevron="start"])[reorderable][expandable][href]:not([action])
        )
        .control {
        padding-inline-end: calc(
          var(--pl-pad-item) + var(--_chev-w) + var(--_grip)
        );
      }

      :host(:not([chevron="start"])[reorderable][expandable]:not([href]))
        .control
        > .chevron {
        margin-inline-start: calc(var(--pl-space-1) + var(--_grip));
      }

      :host(:not([chevron="start"])[reorderable][expandable]:not([href]))
        .control {
        padding-inline-end: var(--pl-pad-item);
      }
    }

    /* The fill alone is faint, so increased contrast adds a stroke. */
    @media (prefers-contrast: more) {
      :host([selected]) .control::before {
        box-shadow: inset 0 0 0 1px var(--pl-color-input-border);
      }
    }

    /* System colors replace ours; the selected row keeps Highlight in every state. */
    @media (forced-colors: active) {
      .chevron {
        transition: none;
      }

      :host([selected]) .control,
      :host([selected]) .disclosure {
        --_face: Highlight;
        --_face-hover: Highlight;
        --_face-pressed: Highlight;

        color: HighlightText;
        forced-color-adjust: none;
      }

      :host([selected]) .chevron,
      :host([selected]) ::slotted([slot]) {
        color: inherit;
      }

      :host([selected]) .control:focus-visible::before,
      :host([selected]) .disclosure:focus-visible::before {
        outline-color: HighlightText;
      }
    }
  `],Ge=e`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  :host(:not(:first-child)) {
    margin-block-start: var(--pl-space-3);
  }

  .heading {
    display: flex;
    align-items: center;
    min-block-size: var(--_head);
    padding-inline: var(--pl-pad-item);
    color: var(--pl-color-muted-foreground);
    font: var(--pl-weight-bold) var(--_head-text) / var(--_head-leading)
      var(--pl-font-sans);
  }
`,M=t`<svg class="chevron" part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.25 5.75 5.5 5.5q.75.75 0 1.5l-5.5 5.5" /></svg>`,Ke=t`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="6" r="1.45" /><circle cx="15" cy="6" r="1.45" /><circle cx="9" cy="12" r="1.45" /><circle cx="15" cy="12" r="1.45" /><circle cx="9" cy="18" r="1.45" /><circle cx="15" cy="18" r="1.45" /></svg>`,N=r`<span class="label"
  ><slot></slot><slot name="description"></slot
></span>`,P=r`<span class="icon"
  ><slot name="icon" @slotchange=${e=>{let t=e.target;t.parentElement?.toggleAttribute(`data-filled`,t.assignedElements().length>0)}}></slot
></span>`,F=r`<slot name="detail"></slot>`,I=class e extends i{static shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0};static styles=We;static properties={href:{type:String,reflect:!0},selected:{type:Boolean,reflect:!0},level:{type:Number,reflect:!0,noAccessor:!0},expandable:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},toggleLabel:{attribute:`toggle-label`},action:{type:Boolean,reflect:!0},size:{reflect:!0},reorderable:{type:Boolean,reflect:!0},canMoveUp:{state:!0},canMoveDown:{state:!0},chevron:{reflect:!0},_full:{state:!0}};#e=1;#t=new MutationObserver(()=>this.requestUpdate());#n=new ResizeObserver(()=>this.#r());constructor(){super(),this.selected=!1,this.expandable=!1,this.expanded=!1,this.toggleLabel=``,this.action=!1,this.reorderable=!1,this.canMoveUp=!1,this.canMoveDown=!1,this.chevron=`end`}connectedCallback(){super.connectedCallback(),this.#t.observe(this,{attributes:!0,attributeFilter:[`aria-haspopup`,`aria-expanded`,`aria-controls`]}),this.#n.observe(this),this.addEventListener(`pointerenter`,this.#r),this.addEventListener(`focusin`,this.#r)}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect(),this.#n.disconnect(),this.removeEventListener(`pointerenter`,this.#r),this.removeEventListener(`focusin`,this.#r)}firstUpdated(){this.renderRoot.addEventListener(`slotchange`,this.#r)}updated(e){e.size&&this.#r(),this.#c()}#r=()=>{let e=e=>!!e&&e.scrollWidth>e.clientWidth,t=this.querySelector(`[slot=description]`),n=[e(this.renderRoot.querySelector(`.label`))&&this.#o(),e(t)&&t?.textContent?.trim()].filter(Boolean);this._full=n.join(` `)||void 0};willUpdate(){this.action&&(this.selected=!1)}get level(){return this.#e}set level(e){let t=this.#e;this.#e=Be(e),this.requestUpdate(`level`,t)}#i=()=>{this.expanded=!this.expanded,this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{expanded:this.expanded},bubbles:!0,composed:!0}))};#a(){let t=[];for(let n=this.nextElementSibling;n instanceof e&&n.level===2;n=n.nextElementSibling)t.push(n);return t}#o(){return[...this.childNodes].filter(e=>e instanceof Element?!e.slot:e.nodeType===Node.TEXT_NODE).map(e=>e.textContent).join(``).replace(/\s+/g,` `).trim()}#s(){return this.toggleLabel?this.toggleLabel:m(p(this).showItemsFor,{label:this.#o()})}#c(){let e=this.renderRoot.querySelector(`.disclosure`);e&&`ariaControlsElements`in e&&(e.ariaControlsElements=this.#a());let t=this.action?this.renderRoot.querySelector(`.control`):null;if(t&&`ariaControlsElements`in t){let e=this.getAttribute(`aria-controls`),n=e?this.getRootNode().getElementById(e):null;t.ariaControlsElements=n?[n]:null}}render(){let e=this.reorderable&&this.level===1;return r`${this.#d()}${e?this.#l():n}`}#l(){let e=p(this),t=m(e.showOptionsFor,{label:this.#o()});return r`
      <pl-menu
        class="reorder-menu"
        label=${t}
        placement="end-start"
        @click=${e=>e.stopPropagation()}
        @keydown=${this.#u}
        @pl-toggle=${e=>e.stopPropagation()}
      >
        <button
          slot="trigger"
          type="button"
          class="handle"
          part="handle"
          aria-label=${t}
          title=${t}
        >
          ${Ke}
        </button>
        <pl-menu-item value="up" ?disabled=${!this.canMoveUp}
          >${e.moveUp}</pl-menu-item
        >
        <pl-menu-item value="down" ?disabled=${!this.canMoveDown}
          >${e.moveDown}</pl-menu-item
        >
      </pl-menu>
    `}#u=e=>{let t=e.currentTarget;e.key===`Escape`&&t.open&&(e.preventDefault(),e.stopPropagation(),t.hide())};#d(){let e=this.reorderable&&this.level===1?`Alt+ArrowUp Alt+ArrowDown`:n;if(this.action)return r`<button
        class="control"
        part="control"
        title=${this._full??n}
        type="button"
        aria-keyshortcuts=${e}
        aria-haspopup=${this.getAttribute(`aria-haspopup`)??n}
        aria-expanded=${this.getAttribute(`aria-expanded`)??n}
      >
        ${P}${N}${F}
      </button>`;if(this.expandable&&this.href){let t=r`<button
        class="disclosure"
        part="disclosure"
        type="button"
        aria-expanded=${this.expanded?`true`:`false`}
        aria-label=${this.#s()}
        @click=${this.#i}
      >
        ${M}
      </button>`,i=r`<a
        class="control"
        part="control"
        title=${this._full??n}
        href=${this.href}
        aria-current=${this.selected?`page`:n}
        aria-keyshortcuts=${e}
        @slotchange=${()=>this.requestUpdate()}
        >${P}${N}${F}</a
      >`;return this.chevron===`start`?r`${t}${i}`:r`${i}${t}`}return this.expandable&&this.chevron!==`start`?r`<button
        class="control"
        part="control"
        title=${this._full??n}
        type="button"
        aria-expanded=${this.expanded?`true`:`false`}
        aria-keyshortcuts=${e}
        @click=${this.#i}
      >
        ${P}${N}${F}${M}
      </button>`:this.expandable?r`<button
        class="control"
        part="control"
        title=${this._full??n}
        type="button"
        aria-expanded=${this.expanded?`true`:`false`}
        aria-keyshortcuts=${e}
        @click=${this.#i}
      >
        ${M}${P}${N}${F}
      </button>`:this.href?r`<a
          class="control"
          part="control"
          title=${this._full??n}
          href=${this.href}
          aria-current=${this.selected?`page`:n}
          aria-keyshortcuts=${e}
          >${P}${N}${F}</a
        >`:r`<button
          class="control"
          part="control"
          title=${this._full??n}
          type="button"
          aria-current=${this.selected?`page`:n}
          aria-keyshortcuts=${e}
        >
          ${P}${N}${F}
        </button>`}};customElements.define(`pl-sidebar-item`,I);var qe=class extends i{static styles=Ge;static properties={label:{type:String}};constructor(){super(),this.label=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`group`)}willUpdate(e){e.has(`label`)&&(this.label?this.setAttribute(`aria-label`,this.label):this.removeAttribute(`aria-label`))}render(){return r`<div class="heading" part="heading" aria-hidden="true">
        ${this.label}
      </div>
      <slot></slot>`}};customElements.define(`pl-sidebar-section`,qe);function Je(e,t,n){let r=t.toLowerCase().split(`+`),i=r.pop()?.trim();if(!i)return!1;let a=new Set(r.map(e=>e.trim())),o=a.has(`mod`),s={ctrlKey:a.has(`ctrl`)||o&&!n,metaKey:a.has(`meta`)||a.has(`cmd`)||o&&n,altKey:a.has(`alt`)||a.has(`option`),shiftKey:a.has(`shift`)};return e.ctrlKey!==s.ctrlKey||e.metaKey!==s.metaKey||e.altKey!==s.altKey||e.shiftKey!==s.shiftKey?!1:e.key.toLowerCase()===i||e.code.toLowerCase()===`key${i}`||e.code===`Digit${i}`}var Ye=()=>/mac|iphone|ipad/i.test(navigator.userAgentData?.platform??navigator.platform),Xe=t`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9.5 4v16M13 10l1-2 1.5 1 1.5-1 1 2" /></svg>`,Ze=class extends i{static styles=Ue;static properties={label:{type:String},collapsed:{type:Boolean,reflect:!0},size:{reflect:!0},toggleLabel:{attribute:`toggle-label`},noToggle:{type:Boolean,attribute:`no-toggle`,reflect:!0},reorderable:{type:Boolean,reflect:!0},chevron:{reflect:!0},shortcut:{},collapseBelow:{type:Number,attribute:`collapse-below`,noAccessor:!0},_narrow:{state:!0}};#e=600;get collapseBelow(){return this.#e}set collapseBelow(e){let t=this.#e;this.#e=Number.isFinite(e)?Math.max(0,e):600,this.requestUpdate(`collapseBelow`,t),this.isConnected&&this.#S()}#t=new MutationObserver(e=>this.#i(e.some(e=>e.attributeName===`selected`)));#n=new h(this,{items:()=>this.#r().filter(e=>!e.hidden),orientation:`vertical`,wrap:!1,tabStops:`all`,ignore:e=>this.#o(e)});constructor(){super(),new u(this),new u(this,`dialog`),this.label=``,this.collapsed=!1,this.size=`md`,this.toggleLabel=``,this.noToggle=!1,this.reorderable=!1,this.chevron=`end`,this.shortcut=``,this._narrow=!1,this.addEventListener(`click`,this.#h,{capture:!0})}#r(){return[...this.querySelectorAll(`:scope > pl-sidebar-item, :scope > pl-sidebar-section > pl-sidebar-item`)]}#i(e=!1){let t,n=this.#r(),r=new Map;n.forEach((i,a)=>{if(i.parentElement!==n[a-1]?.parentElement&&(t=void 0),i.chevron=this.chevron,i.level===1){if(this.reorderable){let e=i.parentElement,t=r.get(e);i.canMoveUp=!!t,t&&(t.canMoveDown=!0),r.set(e,i)}t=i;let e=n[a+1];i.expandable=!i.action&&e?.level===2&&e.parentElement===i.parentElement,i.hidden=!1,i.reorderable=this.reorderable,i.expandable&&i.requestUpdate()}else i.reorderable=!1,e&&i.selected&&t&&(t.expanded=!0),i.hidden=t?!t.expanded:!1});for(let e of r.values())e.canMoveDown=!1;this.requestUpdate()}#a=()=>this.#i(!0);#o(e){return e.composedPath().some(e=>e instanceof Element&&e.matches(`pl-menu.reorder-menu`))}#s=e=>{let t=e.target,n=e.composedPath()[0];if(!(t instanceof I))return;let r=e.button===0&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey;if(e.composedPath().find(e=>e instanceof HTMLAnchorElement&&e.getRootNode()===t.shadowRoot)&&r&&!t.dispatchEvent(new CustomEvent(`pl-navigate`,{detail:{href:t.href},bubbles:!0,composed:!0,cancelable:!0}))&&e.preventDefault(),!(t.action||t.expandable&&(!t.href||n instanceof Element&&n.closest(`button`))||t.selected||t.href&&!r)){for(let e of this.#r())e.selected=e===t;this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{selected:[t]},bubbles:!0,composed:!0}))}};#c=e=>{let t=e.target;if(!(t instanceof I)||this.#o(e))return;let n=e.composedPath()[0];if(e.key===` `&&n instanceof HTMLAnchorElement){e.preventDefault(),n.click();return}if(this.reorderable&&t.level===1&&e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&(e.key===`ArrowUp`||e.key===`ArrowDown`)){e.preventDefault(),this.#d(t,e.key===`ArrowUp`?-1:1,t);return}if(e.key!==`Escape`)return;let r=this.#r(),i=t.level===2?r.slice(0,r.indexOf(t)).reverse().find(e=>e.level===1&&e.parentElement===t.parentElement):t;i?.expandable&&i.expanded&&(e.preventDefault(),i.renderRoot.querySelector(`button`)?.click(),i.focus())};#l(e){return this.#r().filter(t=>t.level===1&&t.parentElement===e.parentElement)}#u=e=>{let t=e.target,n=e.composedPath()[0];if(!(t instanceof I)||!(n instanceof Element)||!n.matches(`pl-menu.reorder-menu`)||n.getRootNode()!==t.shadowRoot||(e.stopPropagation(),!this.reorderable||t.level!==1))return;let r=n.querySelector(`[part=handle]`);this.#d(t,e.detail.value===`up`?-1:1,r)};#d(e,t,n){let r=this.#l(e),i=r.indexOf(e),a=i+t;if(i<0||a<0||a>=r.length)return;this.#f(e,i,a);let o=()=>{e.matches(`:focus-within`)||n.focus()};queueMicrotask(o),requestAnimationFrame(o)}#f(e,t,n){e.dispatchEvent(new CustomEvent(`pl-reorder`,{detail:{from:t,to:n},bubbles:!0,composed:!0}))}#p;#m;#h=e=>{e.detail!==0&&this.#m&&e.composedPath().includes(this.#m)&&(this.#m=void 0,e.preventDefault(),e.stopPropagation())};#g=e=>{let t=e.target,n=e.composedPath()[0],r=n instanceof Element&&n.closest(`[part=handle]`);if(!this.reorderable||!(r instanceof HTMLButtonElement)||!(t instanceof I)||t.level!==1||!e.isTrusted||!e.isPrimary||e.pointerType===`mouse`&&e.button!==0)return;this.#m=void 0;let i=this.#l(t),a=i.indexOf(t);r.setPointerCapture(e.pointerId);let o=t.getBoundingClientRect(),s=this.renderRoot.querySelector(`nav`)?.getBoundingClientRect();this.#p={item:t,grip:r,pointer:e.pointerId,peers:i,from:a,to:a,y:e.clientY,min:s?Math.min(0,s.top-o.top):-1/0,max:s?Math.max(0,s.bottom-o.bottom):1/0,moved:!1}};#_=e=>{let t=this.#p;if(!t||e.pointerId!==t.pointer)return;let n=e.clientY-t.y;if(!t.moved){if(Math.abs(n)<4)return;t.moved=!0,t.item.setAttribute(`data-dragging`,``)}let r=Math.min(Math.max(n,t.min),t.max);t.item.style.setProperty(`translate`,`0 ${r}px`),t.to=t.peers.filter(n=>{let r=n.getBoundingClientRect();return n!==t.item&&r.top+r.height/2<e.clientY}).length};#v=e=>{let t=this.#p;t&&e.pointerId===t.pointer&&(this.#p=void 0,t.moved&&(t.item.removeAttribute(`data-dragging`),t.item.style.removeProperty(`translate`),e.type===`pointerup`&&(this.#m=t.grip,t.to!==t.from&&this.#f(t.item,t.from,t.to))))};#y;#b=!1;#x;#S(){this.#y?.removeEventListener(`change`,this.#C),this.#y=this.#e>0?matchMedia(`(max-width: ${this.#e}px)`):void 0,this.#y?.addEventListener(`change`,this.#C),this.#C()}#C=()=>{let e=this.#y?.matches??!1;if(e===this.#x)return;let t=this.#x===void 0;this.#x=e,t||this.#w(),e||this.#E(),this._narrow=e,e&&!this.collapsed?this.#N(!0,!0,t):!e&&this.#b&&this.collapsed?this.#N(!1):this.#T()};#w(){this.toggleAttribute(`data-snap`,!0),requestAnimationFrame(()=>requestAnimationFrame(()=>this.removeAttribute(`data-snap`)))}#T(){this.toggleAttribute(`collapsed`,this.collapsed),this.toggleAttribute(`data-overlay`,this.#O)}#E(){let e=this.shadowRoot?.querySelector(`dialog`);if(!e?.open)return;let t=document.activeElement;(this.matches(`:focus-within`)||!t||t===document.body)&&(this.#A=!0),e.close()}#D=e=>{this.shortcut&&!e.defaultPrevented&&!e.repeat&&!e.isComposing&&(e.ctrlKey||e.metaKey||e.altKey)&&Je(e,this.shortcut,Ye())&&(e.preventDefault(),this.toggle())};connectedCallback(){super.connectedCallback(),this.#S(),document.addEventListener(`keydown`,this.#D);let e=this.shadowRoot?.querySelector(`dialog`);e?.open&&(e.close(),this.requestUpdate()),this.#t.observe(this,{attributes:!0,subtree:!0,childList:!0,attributeFilter:[`expanded`,`selected`,`level`]})}disconnectedCallback(){super.disconnectedCallback(),this.#y?.removeEventListener(`change`,this.#C),document.removeEventListener(`keydown`,this.#D),this.#t.disconnect()}toggle(){this.#N(!this.collapsed)}show(){this.collapsed&&this.#N(!1)}hide(){this.collapsed||this.#N(!0)}get#O(){return this._narrow&&!this.collapsed}#k=!1;#A=!1;#j;willUpdate(e){let t=this.#O;this.toggleAttribute(`data-overlay`,t),e.has(`collapsed`)&&!this.collapsed&&(this.#b=!1),this.matches(`:focus-within`)&&(e.has(`collapsed`)&&this.collapsed||this.#k&&!t)&&(this.#A=!0),this.#k=t,(e.has(`reorderable`)||e.has(`chevron`))&&this.#i()}updated(){let e=this.shadowRoot?.querySelector(`dialog`);if(e&&!e.open){this.#j=document.activeElement,e.showModal();let t=this.#r().filter(e=>!e.hidden);(t.find(e=>e.selected)??t[0])?.focus()}if(this.#A){this.#A=!1;let e=this.#j;this.#j=void 0;let t=()=>this.shadowRoot?.querySelector(`.toggle:not(.in-dialog)`)??e;this.updateComplete.then(()=>{t()?.focus(),requestAnimationFrame(()=>{t()?.matches(`:focus`)||t()?.focus()})})}}#M=()=>this.toggle();#N(e,t=!1,n=!1){this.#b=t,e&&this.#E(),this.collapsed=e,this.#T();let r=()=>this.dispatchEvent(new CustomEvent(`pl-collapse`,{detail:{collapsed:this.collapsed},bubbles:!0,composed:!0}));n?this.updateComplete.then(r):r()}#P=e=>{e.preventDefault(),this.hide()};#F=!1;#I=e=>{this.#F=e.target===e.currentTarget};#L=e=>{this.#F&&e.target===e.currentTarget&&this.hide(),this.#F=!1};#R(e){return this.noToggle?n:r`<button
          class=${e?`toggle in-dialog`:`toggle`}
          part="toggle"
          type="button"
          aria-expanded=${this.collapsed?`false`:`true`}
          aria-controls="nav"
          aria-label=${this.toggleLabel||(this.label?m(p(this).sidebarFor,{label:this.label}):p(this).sidebar)}
          @click=${this.#M}
        >
          ${Xe}
        </button>`}#z(){return r`
      <div part="header" hidden>
        <slot name="header" @slotchange=${s}></slot>
      </div>
      <nav
        id="nav"
        part="nav"
        aria-label=${this.label||n}
        @click=${this.#s}
        @keydown=${this.#c}
        @pointerdown=${this.#g}
        @pointermove=${this.#_}
        @pointerup=${this.#v}
        @pointercancel=${this.#v}
        @lostpointercapture=${this.#v}
        @pl-select=${this.#u}
        @pl-toggle=${()=>this.#i()}
      >
        <slot @slotchange=${this.#a}></slot>
      </nav>
      <div part="footer" hidden>
        <slot name="footer" @slotchange=${s}></slot>
      </div>
    `}render(){return r`${this.#R(!1)}${this.#O?r`<dialog
            part="dialog"
            aria-label=${this.label||p(this).sidebar}
            @cancel=${this.#P}
            @pointerdown=${this.#I}
            @click=${this.#L}
          >
            <div class="panel">
              ${this.#R(!0)}${this.#z()}
            </div>
          </dialog>`:this.#z()}`}};customElements.define(`pl-sidebar`,Ze);var Qe=[{id:`FW-108`,subject:`Invite link expired`,customer:`Maya Chen`,received:`Nov 25, 2026`,message:`The invite from yesterday says it’s expired. Can you send a fresh one to my teammate?`,resolved:!1},{id:`FW-107`,subject:`Export is missing notes`,customer:`Ellis Reid`,received:`Nov 24, 2026`,message:`Our November export includes the project titles, but the notes column is blank. The notes still show in Fieldwork.`,resolved:!1},{id:`FW-106`,subject:`Move a project to another team`,customer:`Noor Haddad`,received:`Nov 24, 2026`,message:`The Orchard project belongs to our research team now. Can I transfer it without losing its comments?`,resolved:!1},{id:`FW-105`,subject:`Change the workspace owner`,customer:`Robin Lim`,received:`Nov 23, 2026`,message:`I’m handing the workspace over to my colleague next week. What do I need to do before changing the owner?`,resolved:!1},{id:`FW-104`,subject:`Restore a deleted view`,customer:`Sofia Torres`,received:`Nov 20, 2026`,message:`We removed our handover view by mistake. Is there a way to get it back?`,resolved:!0}],L=document.querySelector(`#queue`),$e=document.querySelector(`#queue-note`),R=document.querySelector(`#refresh`),z=document.querySelector(`#search`),B=document.querySelector(`#filter`),V=document.querySelector(`#select-all`),H=document.querySelector(`#resolve`),et=document.querySelector(`#requests`),tt=document.querySelector(`#queue-results`),nt=document.querySelector(`#queue-loading`),rt=document.querySelector(`#queue-error`),it=document.querySelector(`#queue-empty`),U=document.querySelector(`#detail-title`),at=document.querySelector(`#detail-body`),ot=document.querySelector(`#detail-placeholder`),st=document.querySelector(`#detail-id`),ct=document.querySelector(`#detail-status`),lt=document.querySelector(`#detail-customer`),ut=document.querySelector(`#detail-received`),dt=document.querySelector(`#detail-message`),ft=document.querySelector(`#detail-action`),pt=document.querySelector(`#detail-note`),W=new Set,G,K=`loading`,q=new URLSearchParams(location.search).get(`state`)===`error`;function mt(e,t){e.textContent=t.resolved?`Resolved`:`Open`,e.variant=t.resolved?`success`:`warning`,e.appearance=`soft`}var ht=document.querySelector(`#request-template`),J=Qe.map(e=>{let t=ht.content.firstElementChild.cloneNode(!0),n=t.querySelector(`pl-checkbox`),r=t.querySelector(`pl-button`),i=t.querySelector(`pl-badge`);return n.setAttribute(`aria-label`,`Select ${e.subject}`),r.textContent=e.subject,t.querySelector(`.row-meta`).textContent=`${e.id} · ${e.customer}`,n.addEventListener(`pl-change`,()=>{n.checked?W.add(e):W.delete(e),Y()}),r.addEventListener(`pl-press`,()=>{G=e,L.setAttribute(`data-detail-open`,``),X(),U.focus()}),et.append(t),{request:e,row:t,checkbox:n,button:r,badge:i}});function gt(){return J.filter(({request:e,row:t})=>!t.hidden&&!e.resolved)}function Y(){let e=gt();V.disabled=e.length===0,V.checked=e.length>0&&W.size===e.length,V.indeterminate=W.size>0&&!V.checked;for(let{request:e,checkbox:t}of J)t.checked=W.has(e);H.disabled=W.size===0,H.textContent=W.size?`Resolve selected (${W.size})`:`Resolve selected`}function X(e=``){U.textContent=G?.subject??`Request details`,at.hidden=!G,ot.hidden=!!G,pt.textContent=e;for(let{request:e,row:t,button:n}of J)t.toggleAttribute(`data-current`,e===G),e===G?n.setAttribute(`aria-current`,`true`):n.removeAttribute(`aria-current`);G&&(st.textContent=G.id,lt.textContent=G.customer,ut.textContent=G.received,dt.textContent=G.message,ft.textContent=G.resolved?`Reopen request`:`Resolve request`,mt(ct,G))}function Z(e=``){let t=z.value.trim().toLocaleLowerCase(),n=0;for(let{request:e,row:r,badge:i,checkbox:a}of J){let o=e.resolved?`resolved`:`open`;r.hidden=B.value!==`all`&&B.value!==o||!`${e.id} ${e.subject} ${e.customer}`.toLocaleLowerCase().includes(t),r.hidden||n++,(r.hidden||e.resolved)&&W.delete(e),a.disabled=e.resolved,mt(i,e)}R.busy=K===`loading`,nt.hidden=K!==`loading`,rt.hidden=K!==`error`,it.hidden=K!==`ready`||n>0,tt.hidden=K!==`ready`||n===0;let r=`${n} ${n===1?`request`:`requests`}`;$e.textContent={loading:`Loading requests…`,error:`Requests unavailable.`,ready:e?`${e} ${r} shown.`:r}[K],Y()}function Q(e=``){Z(e),J.some(({request:e,row:t})=>e===G&&!t.hidden)||(G=K===`ready`?J.find(({row:e})=>!e.hidden)?.request:void 0,L.removeAttribute(`data-detail-open`)),X()}async function $(){K=`loading`,L.removeAttribute(`data-detail-open`),G=void 0,W.clear(),Z(),X(),await new Promise(e=>setTimeout(e,450)),K=q?`error`:`ready`,q=!1,Q()}L.addEventListener(`focusin`,({target:e})=>{e instanceof Element&&L.toggleAttribute(`data-detail-open`,!!e.closest(`.queue-detail`))}),z.addEventListener(`pl-input`,()=>Q()),B.addEventListener(`pl-change`,()=>Q()),R.addEventListener(`pl-press`,()=>void $()),document.querySelector(`#retry`).addEventListener(`pl-press`,async()=>{R.focus(),await $()}),document.querySelector(`#clear-filters`).addEventListener(`pl-press`,()=>{z.value=``,B.value=`all`,Q(),z.focus()}),V.addEventListener(`pl-change`,()=>{if(W.clear(),V.checked)for(let{request:e}of gt())W.add(e);Y()}),H.addEventListener(`pl-press`,()=>{let e=W.size;for(let e of W)e.resolved=!0;W.clear(),Q(`${e} ${e===1?`request`:`requests`} resolved.`),z.focus()}),ft.addEventListener(`pl-press`,()=>{G&&(G.resolved=!G.resolved,Z(),X(G.resolved?`Request resolved.`:`Request reopened.`))}),document.querySelector(`#back`).addEventListener(`pl-press`,()=>{L.removeAttribute(`data-detail-open`),(J.find(({request:e,row:t})=>e===G&&!t.hidden)?.button??z).focus()}),document.querySelector(`#queue-nav`).addEventListener(`pl-navigate`,()=>{L.removeAttribute(`data-detail-open`),matchMedia(`(max-width: 760px)`).matches&&document.querySelector(`pl-sidebar`).hide()}),$();