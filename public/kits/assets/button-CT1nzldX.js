import{a as e,i as t,n,r,t as i}from"./lit-DQKkt9tB.js";var a=e=>e??n;function o(e){for(let t=e;t;t=t.parentNode??t.host)if(t instanceof Element&&t.localName===`pl-dialog`)return t.querySelector(`:scope > [slot=actions][default]:not([destructive])`);return null}function s(e,t){if(!e)return;t.preventDefault();let n=[...e.elements].find(e=>e.type===`submit`);if(n){n.matches(`:disabled`)||n.click();return}if(e.querySelectorAll(`pl-input, pl-number-field, pl-combobox, input:is(:not([type]), [type=text], [type=search], [type=email], [type=url], [type=tel], [type=password], [type=number])`).length<=1){e.requestSubmit();return}let r=o(e);r&&!r.matches(`:disabled`)&&r.click()}var c=e`
  :host {
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-inline-size: var(--pl-size-hit-min);
    min-block-size: var(--pl-size-hit-min);
  }

  :host([hidden]) {
    display: none;
  }

  :host::before {
    content: "";
    position: absolute;
    inset: var(--pl-face-inset, 0);
    z-index: -1;
    border-radius: inherit;
    background-color: var(--pl-face, transparent);
    transition: background-color var(--pl-duration-fast) var(--pl-ease-out);
  }

  @media (hover: hover) {
    :host(:not(:is([disabled], :disabled, :state(disabled))):hover)::before {
      background-color: var(--pl-face-hover, var(--pl-color-muted-3));
    }
  }

  :host(
    :not(:is([disabled], :disabled, :state(disabled))):state(pressed)
  )::before {
    background-color: var(--pl-face-pressed, var(--pl-color-muted-pressed));
  }

  :host(:is([disabled], :disabled, :state(disabled))) {
    color: var(--pl-color-disabled-foreground);
    cursor: var(--pl-cursor-disabled);
  }

  :host(:focus-visible) {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  /* System colors replace ours; the ring keeps a solid style, and nothing fades. */
  @media (forced-colors: active) {
    :host::before {
      transition: none;
    }

    :host(:is([disabled], :disabled, :state(disabled))) {
      color: GrayText;
    }

    :host(:focus-visible) {
      outline-color: Highlight;
    }
  }
`,l=`modulepreload`,u=function(e,t){return new URL(e,t).href},d={},f=function(e){return e.pathname.endsWith(`.css`)},p=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},m=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=u(t,n);let r=s(t),i=f(r);return p(d,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:l,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},h=typeof navigator<`u`&&typeof ResizeObserver<`u`&&(`userAgentData`in navigator||navigator.vendor===`Apple Computer, Inc.`);function g(e){let t=e.getRootNode();return e.assignedSlot??e.parentElement??(t instanceof ShadowRoot?t.host:null)}function _(e){for(let t=e;t;t=g(t))if(t.getAttribute(`pl-material`)===`glass`)return!0;return!1}var v,y=new Set,b=new Map;function x(e){let t=new Set;for(let n=e;n;n=g(n))t.add(n.getRootNode());for(let e of t){let t=b.get(e);if(!t){let n=new MutationObserver(()=>{for(let e of[...y])e()});n.observe(e,{subtree:!0,attributes:!0,attributeFilter:[`pl-material`]}),t={observer:n,users:0},b.set(e,t)}t.users++}return[...t]}function S(e){for(let t of e){let e=b.get(t);--e.users===0&&(e.observer.disconnect(),b.delete(t))}}var C=class{#e;#t;#n;#r=[];#i=()=>{_(this.#e)&&(this.#o(),v??=m(()=>import(`./lens-engine-JeudrrqN.js`),[],import.meta.url).catch(e=>{throw v=void 0,e}),v.then(({LensEngine:e})=>{this.#n||!this.#e.isConnected||y.has(this.#i)||(this.#n=new e(this.#e,this.#t),this.#n.hostConnected())},()=>{this.#e.isConnected&&!y.has(this.#i)&&this.#a()}))};constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}hostConnected(){h&&(this.#a(),this.#i())}#a(){this.#r=x(this.#e),y.add(this.#i)}hostUpdated(){this.#n?this.#n.hostUpdated():y.has(this.#i)&&this.#i()}hostDisconnected(){this.#o(),this.#n?.hostDisconnected(),this.#n=void 0}#o(){y.delete(this.#i)&&(S(this.#r),this.#r=[])}},w=class{#e;#t;#n;#r=!1;#i=!1;constructor(e,t){this.#e=e,this.#t=t,this.#n=t.internals??e.attachInternals(),e.addController(this)}get pressed(){return this.#r}get internals(){return this.#n}hostConnected(){let e=this.#e;e.addEventListener(`pointerdown`,this.#s),e.addEventListener(`click`,this.#c),e.addEventListener(`keydown`,this.#d),e.addEventListener(`keyup`,this.#f),e.addEventListener(`blur`,this.#u),e.ownerDocument.addEventListener(`pointerup`,this.#l),e.ownerDocument.addEventListener(`pointercancel`,this.#l)}hostDisconnected(){let e=this.#e;e.removeEventListener(`pointerdown`,this.#s),e.removeEventListener(`click`,this.#c),e.removeEventListener(`keydown`,this.#d),e.removeEventListener(`keyup`,this.#f),e.removeEventListener(`blur`,this.#u),e.ownerDocument.removeEventListener(`pointerup`,this.#l),e.ownerDocument.removeEventListener(`pointercancel`,this.#l),this.#u()}#a(e){e!==this.#r&&(this.#r=e,e?this.#n.states.add(`pressed`):this.#n.states.delete(`pressed`),this.#e.requestUpdate())}#o(){this.#e.dispatchEvent(new CustomEvent(`pl-press`,{bubbles:!0,composed:!0}))}#s=e=>{this.#t.disabled()||e.button>0||this.#a(!0)};#c=()=>{this.#t.disabled()||this.#o()};#l=()=>this.#a(!1);#u=()=>{this.#i=!1,this.#a(!1)};#d=e=>{let{key:t,repeat:n,target:r}=e;this.#t.disabled()||r!==this.#e||this.#t.keys?.()===!1||(t===` `?(e.preventDefault(),this.#i=!0,this.#a(!0)):t===`Enter`&&!n&&this.#t.enter!==!1&&this.#e.click())};#f=e=>{let{key:t,target:n}=e;t===` `&&n===this.#e&&this.#i&&(this.#i=!1,this.#a(!1),this.#t.disabled()||this.#e.click())}},T=e`
  :host {
    --_s: calc(var(--pl-spacing) * 8);

    display: inline-block;
    inline-size: var(--_s);
    block-size: var(--_s);
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none;
  }

  :host([size="sm"]) {
    --_s: calc(var(--pl-spacing) * 4);
  }

  :host([size="lg"]) {
    --_s: calc(var(--pl-spacing) * 10);
  }

  :host([size="xl"]) {
    --_s: calc(var(--pl-spacing) * 12);
  }

  svg {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    fill: none;
    stroke-width: 3;
  }

  .track {
    stroke: var(--pl-color-track);
  }

  .arc {
    stroke: var(--pl-color-selected);
    stroke-linecap: round;
    stroke-dasharray: 28 72;

    /* Only the arc turns, so the host has nothing to overflow. */
    transform-origin: center;
    transform-box: fill-box;
    animation: pl-spinner-turn calc(var(--pl-duration) * 4) linear infinite;
  }

  @keyframes pl-spinner-turn {
    to {
      rotate: 1turn;
    }
  }

  /*
   * With a value the arc is the share done, clockwise from the top (--_dash,
   * set by the element on a 100-unit path), and does not turn. At exactly 0 it
   * is hidden so the round cap leaves no dot.
   */
  :host(:state(determinate)) .arc {
    stroke-dasharray: var(--_dash);
    rotate: -0.25turn;
    animation: none;
    transition: stroke-dasharray var(--pl-duration) var(--pl-ease-out);
  }

  :host(:state(empty)) .arc {
    visibility: hidden;
  }

  @media (forced-colors: active) {
    .track {
      stroke: GrayText;
    }

    .arc {
      stroke: Highlight;
    }
  }
`,E=class extends i{static styles=T;static properties={label:{},size:{reflect:!0},value:{type:Number},max:{type:Number}};#e=this.attachInternals();constructor(){super(),this.label=``,this.size=`md`,this.max=100}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`progressbar`)}updated(e){this.label?this.setAttribute(`aria-label`,this.label):e.get(`label`)&&this.removeAttribute(`aria-label`);let t=this.max>0?this.max:100,n=typeof this.value==`number`&&!Number.isNaN(this.value),r=this.#e.states;if(n){let e=Math.min(t,Math.max(0,this.value));this.setAttribute(`aria-valuemin`,`0`),this.setAttribute(`aria-valuemax`,String(t)),this.setAttribute(`aria-valuenow`,String(e)),this.style.setProperty(`--_dash`,`${e/t*100} 100`),r.add(`determinate`),e===0?r.add(`empty`):r.delete(`empty`)}else{for(let e of[`valuemin`,`valuemax`,`valuenow`])this.removeAttribute(`aria-${e}`);this.style.removeProperty(`--_dash`),r.delete(`determinate`),r.delete(`empty`)}}render(){return t`<svg part="ring" viewBox="0 0 32 32" aria-hidden="true"
      ><circle class="track" cx="16" cy="16" r="13" /><circle
        class="arc"
        cx="16"
        cy="16"
        r="13"
        pathLength="100"
      /></svg>`}};customElements.define(`pl-spinner`,E);var D=e`
  :host {
    --_tone: var(--pl-color-accent);
    --_tone-text: var(--pl-color-accent-text);
    --_face: var(--pl-material-control);
    --_face-pressed: var(--pl-material-control-pressed);
    --_face-disabled: var(--pl-color-secondary-disabled);
    --_fg: var(--pl-color-foreground);
    --_fg-disabled: var(--pl-color-disabled-foreground);
    --_size: var(--pl-size-md);
    --pl-face: var(--_face);
    --pl-face-pressed: var(--_face-pressed);
    --pl-face-hover: color-mix(in srgb, var(--_face), var(--_face-pressed));

    min-block-size: var(--_size);
    padding: var(--pl-space-1) var(--pl-pad-control);
    border-radius: var(--pl-radius-control);
    color: var(--_fg);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    text-align: center;
    cursor: var(--pl-cursor-interactive);
    user-select: none;
    transition: color var(--pl-duration-fast) var(--pl-ease-out);
  }

  /* A link wraps the label; its ::after covers the whole face, so the face is
     the link's hit area and focus draws the button's ring around it. */
  [part="link"] {
    display: inline-flex;
    border-radius: inherit;
    color: inherit;
    text-decoration: none;
    cursor: inherit;
    outline: none;
  }

  [part="link"]::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  [part="link"]:focus-visible::after {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  [part="label"] {
    display: inline-flex;
    align-items: center;
    gap: var(--pl-gap-icon);
    overflow-wrap: anywhere;
  }

  ::slotted(svg),
  pl-spinner {
    flex: none;
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
  }

  :host(:dir(rtl)) ::slotted(svg[data-pl-back]) {
    transform: scaleX(-1);
  }

  /* The busy spinner follows the label colour on every variant. */
  pl-spinner {
    --pl-color-selected: currentColor;
    --pl-color-track: color-mix(in srgb, currentColor 25%, transparent);
  }

  /* The spinner takes the icon's place, so an icon button keeps its size. */
  :host([icon][busy]) ::slotted(svg) {
    display: none;
  }

  /* A dense control for tables, toolbars and pagination. Its hit region is
     its own height; a coarse pointer raises that to the touch size. */
  :host([size="sm"]) {
    --_size: var(--pl-size-sm);

    min-inline-size: var(--_size);
    padding: var(--pl-space-1) var(--pl-space-2);
    font-size: var(--pl-text-xs);
    line-height: var(--pl-leading-tight);
  }

  /* Grow the hit box without stretching the small button face. */
  @media (pointer: coarse) {
    :host([size="sm"])::before {
      inset-block: calc((var(--_size) - var(--pl-visual-sm)) / 2);
    }

    :host([size="sm"][icon])::before {
      inset-inline: calc((var(--_size) - var(--pl-visual-sm)) / 2);
    }
  }

  :host([size="sm"]) ::slotted(svg),
  :host([size="sm"]) pl-spinner {
    inline-size: var(--pl-icon-sm);
    block-size: var(--pl-icon-sm);
  }

  :host([size="lg"]) {
    --_size: var(--pl-size-lg);
  }

  :host([size="xl"]) {
    --_size: var(--pl-size-xl);

    padding-inline: var(--pl-pad-control-xl);
  }

  /* A round button that holds one icon. It needs an aria-label. */
  :host([icon]) {
    inline-size: var(--_size);
    padding: 0;
    border-radius: var(--pl-radius-full);
  }

  /* Every face but the label-only ghost is glass under the glass material:
     a blur behind it, a lit edge and a light shadow. Tinted and filled faces
     keep their fill. Increased contrast outlines the face instead. */
  :host(:not([variant="ghost"])) {
    backdrop-filter: var(--pl-lens,) var(--pl-material-control-filter);
  }

  /* Only the neutral face is lifted; filled and tinted faces add no shadow. */
  :host(
    :not(
      [variant="ghost"],
      [variant="primary"],
      [variant="tinted"],
      [destructive],
      [default],
      [pressed]
    )
  ) {
    box-shadow: var(--pl-elevation-control);
  }

  :host(:not([variant="ghost"]))::before {
    box-shadow:
      inset 0 1px 0
        color-mix(
          in srgb,
          var(--pl-material-highlight, transparent) var(--_rim-top-strength, 0%),
          transparent
        ),
      inset 0 -1px 0
        color-mix(
          in srgb,
          var(--pl-material-highlight, transparent)
            var(--_rim-bottom-strength, 0%),
          transparent
        ),
      var(--_button-edge, var(--pl-material-edge));
  }

  /* Catch the light at the top on hover and at the bottom on press. Keep it
     to the rim so it stays clear of the label. Solid material supplies a
     transparent highlight. */
  @media (hover: hover) {
    :host(
      :not(
        [disabled],
        :disabled,
        :state(disabled),
        [busy],
        :state(pressed)
      ):hover
    ) {
      --_rim-top-strength: 55%;
    }
  }

  :host(:not([disabled], :disabled, :state(disabled), [busy]):state(pressed)) {
    --_rim-bottom-strength: 80%;
  }

  @media (prefers-contrast: more) {
    :host(:not([variant="ghost"]))::before {
      box-shadow: var(--pl-boundary);
    }
  }

  /* The preferred action; a default button without a variant of its own. */
  :host([variant="primary"]),
  :host([default][variant="secondary"]) {
    --_face: var(--pl-color-accent);
    --_face-pressed: color-mix(
      in srgb,
      var(--pl-color-accent),
      var(--pl-color-shade) 10%
    );
    --_face-disabled: color-mix(
      in srgb,
      var(--pl-color-accent) 40%,
      transparent
    );
    --_fg: var(--pl-color-accent-foreground);
    --_fg-disabled: color-mix(
      in srgb,
      var(--pl-color-accent-foreground) 50%,
      transparent
    );
  }

  /* In a glass bar a text-only button sits on the thin fill, so the bar hands
     it the primary text color through --pl-material-ghost-text. */
  :host([variant="ghost"]) {
    --_label: var(--pl-material-ghost-text, var(--_tone-text));
    --_face: transparent;
    --_face-pressed: transparent;
    --_face-disabled: transparent;
    --_fg: var(--_label);
    --_fg-disabled: color-mix(in srgb, var(--_tone-text) 50%, transparent);
    --pl-face-hover: var(--pl-color-muted-3);
  }

  :host([variant="ghost"]:state(pressed)) {
    color: color-mix(in srgb, var(--_label), var(--pl-color-foreground) 25%);
  }

  /* A destructive button takes the tinted look in red, never the filled one. */
  :host([destructive]) {
    --_tone: var(--pl-color-destructive);
    --_tone-text: var(--pl-color-destructive-text);
  }

  /* The tint sits on the thick glass fill, which keeps its pink or red label
     legible; solid, the strong capsule is clear and the tint is as before. */
  :host([variant="tinted"]),
  :host([destructive]:not([variant="ghost"])) {
    --_face: color-mix(
      in srgb,
      var(--_tone) var(--pl-material-tone-rest),
      var(--pl-material-capsule-strong)
    );
    --_face-pressed: color-mix(
      in srgb,
      var(--_tone) var(--pl-material-tone-pressed),
      var(--pl-material-capsule-strong)
    );
    --_face-disabled: color-mix(
      in srgb,
      var(--_tone) calc(var(--pl-material-tone-rest) / 2),
      var(--pl-material-capsule-strong)
    );
    --_fg: var(--_tone-text);
    --_fg-disabled: color-mix(in srgb, var(--_tone-text) 40%, transparent);
  }

  :host(:is([disabled], :disabled)) {
    --pl-face: var(--_face-disabled);

    color: var(--_fg-disabled);
  }

  @media (forced-colors: active) {
    :host {
      --pl-face: ButtonFace;
      --pl-face-hover: ButtonFace;
      --pl-face-pressed: ButtonFace;

      color: ButtonText;
    }

    :host(:is([disabled], :disabled)) {
      color: GrayText;
    }

    [part="link"]:focus-visible::after {
      outline-color: Highlight;
    }

    :host::before {
      border: 1px solid;
    }

    :host(:state(pressed))::before {
      border-color: Highlight;
    }

    @media (hover: hover) {
      :host(:not(:is([disabled], :disabled)):hover)::before {
        border-color: Highlight;
      }
    }
  }
`,O=class extends i{static formAssociated=!0;static styles=[c,D];static properties={variant:{reflect:!0},type:{reflect:!0},size:{reflect:!0},form:{reflect:!0},name:{reflect:!0},value:{},icon:{type:Boolean,reflect:!0},destructive:{type:Boolean,reflect:!0},default:{type:Boolean,reflect:!0},cancel:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},busy:{type:Boolean,reflect:!0},href:{reflect:!0},target:{},rel:{},download:{}};pressable=new w(this,{disabled:()=>this.busy||this.matches(`:disabled`),keys:()=>!this.href});#e=!1;#t=null;#n=!1;#r=null;#i=null;#a=null;constructor(){super(),new C(this),this.variant=`secondary`,this.type=`button`,this.size=`md`,this.form=null,this.name=null,this.value=null,this.icon=!1,this.destructive=!1,this.default=!1,this.cancel=!1,this.disabled=!1,this.busy=!1,this.href=null,this.target=null,this.rel=null,this.download=null,this.addEventListener(`click`,e=>{this.href&&(this.busy||this.matches(`:disabled`))&&(e.preventDefault(),e.stopImmediatePropagation())},{capture:!0}),this.addEventListener(`pl-press`,()=>{if(this.href)return;let{internals:e}=this.pressable,{form:t}=e;if(this.type===`submit`&&t){let n=this.ownerDocument.createElement(`button`);n.type=`submit`,n.hidden=!0,n.name=this.name??``,n.value=this.value??``;let r=this.getAttribute(`form`);r!==null&&n.setAttribute(`form`,r),n.disabled=!0,this.append(n),this.name&&e.setFormValue(n.value);try{t.requestSubmit(n)}finally{n.remove(),e.setFormValue(null)}}else this.type===`reset`&&t?.reset()})}formAssociatedCallback(e){this.#a?.removeEventListener(`keydown`,this.#o),this.#a=e,e?.addEventListener(`keydown`,this.#o)}#o=e=>{let{key:t,target:n,defaultPrevented:r,isComposing:i}=e,a=this.#a;t===`Enter`&&!r&&!i&&this.type===`submit`&&n instanceof HTMLInputElement&&n.matches(`pl-input, pl-number-field, pl-combobox, input:is(:not([type]), [type=text], [type=search], [type=email], [type=url], [type=tel], [type=password], [type=number])`)&&[...a.elements].find(e=>e.type===`submit`)===this&&s(a,e)};connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||(this.#n=!0),this.#n&&!this.href&&!this.hasAttribute(`role`)&&this.setAttribute(`role`,`button`)}focus(e){let t=this.href?this.renderRoot?.querySelector(`[part="link"]`):null;t?t.focus(e):super.focus(e)}static get observedAttributes(){return[...super.observedAttributes,`aria-label`,`tabindex`]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`aria-label`&&this.requestUpdate(),e===`tabindex`&&n!==null&&this.href&&(this.#i=n,this.removeAttribute(`tabindex`),this.requestUpdate())}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}willUpdate(){if(!this.href)return;let e=this.getAttribute(`aria-label`);e!==null&&(this.#r=e,this.removeAttribute(`aria-label`))}updated(){if(this.busy?this.setAttribute(`aria-busy`,`true`):this.removeAttribute(`aria-busy`),this.href){this.#s();return}this.#r!==null&&(this.setAttribute(`aria-label`,this.#r),this.#r=null),this.#n&&!this.hasAttribute(`role`)&&this.setAttribute(`role`,`button`),this.#i!==null&&(this.setAttribute(`tabindex`,this.#i),this.#i=null);let e=this.matches(`:disabled`);e!==this.#e&&(this.#e=e,e?(this.#t=this.getAttribute(`tabindex`),this.removeAttribute(`tabindex`),this.setAttribute(`aria-disabled`,`true`)):(this.#t===null?this.removeAttribute(`tabindex`):this.setAttribute(`tabindex`,this.#t),this.removeAttribute(`aria-disabled`))),!e&&!this.hasAttribute(`tabindex`)&&(this.tabIndex=0)}#s(){this.#n&&this.getAttribute(`role`)===`button`&&this.removeAttribute(`role`);let e=this.getAttribute(`tabindex`);e!==null&&(this.#i=e,this.removeAttribute(`tabindex`),this.requestUpdate()),this.removeAttribute(`aria-disabled`),this.#e=!1,this.#t=null}click(){let e=this.shadowRoot?.querySelector(`[part=link]`);this.href&&e&&!this.busy&&!this.matches(`:disabled`)?e.click():super.click()}render(){let e=r`<span part="label"
      >${this.busy?r`<pl-spinner size="sm" aria-hidden="true"></pl-spinner>`:n}<slot></slot
    ></span>`;if(!this.href)return e;let t=this.matches(`:disabled`);return r`<a
      part="link"
      href=${t?n:this.href}
      role=${t?`link`:n}
      aria-disabled=${t?`true`:n}
      aria-busy=${this.busy?`true`:n}
      aria-label=${a(this.#r??void 0)}
      tabindex=${t||this.#i===null?n:this.#i}
      target=${a(this.target??void 0)}
      rel=${a(this.rel??void 0)}
      download=${a(this.download??void 0)}
      >${e}</a
    >`}};customElements.define(`pl-button`,O);export{a,s as i,C as n,c as r,w as t};