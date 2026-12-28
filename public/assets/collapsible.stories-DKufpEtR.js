import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s,u as c}from"./lit-DkQ7ggbD.js";import{n as l,t as u}from"./under-glass-omdZExaG.js";import{n as d,t as f}from"./playground-Dyv60RE3.js";var p;function m(){return(m=e((()=>{s(),p=r`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]){display:none}.trigger{align-items:center;gap:var(--pl-gap-icon);box-sizing:border-box;inline-size:100%;min-block-size:var(--pl-size-hit-min);padding:var(--pl-space-1) var(--pl-pad-item);border-radius:var(--pl-radius-control);color:inherit;font:inherit;text-align:start;cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);background-color:#0000;border:0;display:flex}@media (hover:hover){.trigger:hover:not(:disabled){background-color:var(--pl-color-muted-3)}}.trigger:active:not(:disabled){background-color:var(--pl-color-muted-pressed)}.head{border-radius:var(--pl-radius-control)}:host([current]) .trigger,:host([current]) .head{background-color:var(--pl-color-muted-3)}:host([current]) .trigger:active:not(:disabled){background-color:var(--pl-color-muted-pressed)}.trigger:disabled,.trigger:disabled .chevron{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}.trigger:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}.chevron{inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md);color:var(--pl-color-muted-foreground);transition:transform var(--pl-duration) var(--pl-ease-out);flex:none}:host([open]) .chevron{transform:rotate(90deg)}:host(:dir(rtl)) .chevron{transform:scaleX(-1)}:host(:dir(rtl)[open]) .chevron{transform:scaleX(-1)rotate(90deg)}.panel{visibility:hidden;transition:grid-template-rows var(--pl-duration) var(--pl-ease-out), visibility 0s linear var(--pl-duration);grid-template-rows:0fr;display:grid}:host([open]) .panel{visibility:visible;grid-template-rows:1fr;transition-delay:0s}.clip{min-block-size:0;overflow:hidden}.content{padding-block:var(--pl-space-1);padding-inline:calc(var(--pl-pad-item) + var(--pl-icon-md) + var(--pl-gap-icon)) var(--pl-pad-item)}@media (prefers-reduced-motion:reduce){.panel,.chevron{transition:none}}@media (forced-colors:active){.trigger,.chevron{transition:none}.chevron{color:buttontext}.trigger:disabled,.trigger:disabled .chevron{color:graytext}:host([current]) .trigger,:host([current]) .trigger:active:not(:disabled),:host([current]) .head{color:highlighttext;background-color:highlight}:host([current]) .trigger{forced-color-adjust:none}:host([current]) .chevron{color:inherit}.trigger:focus-visible{outline-color:highlight}}`})))()}var h,g,_,v;function y(){return(y=e((()=>{s(),m(),h=`button, a[href], [role="button"]`,g=0,_=c`<svg class="chevron" part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.25 5.75 5.5 5.5q.75.75 0 1.5l-5.5 5.5" /></svg>`,v=class extends a{static styles=p;static properties={open:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},current:{type:Boolean,reflect:!0}};constructor(){super(),this.open=!1,this.disabled=!1,this.current=!1}#e=()=>this.requestUpdate();get#t(){return this.querySelector(`:scope > [slot="trigger"]:is(${h})`)}#n=e=>{let t=this.#t;t&&e.composedPath().includes(t)&&(this.disabled&&e.preventDefault(),this.#i())};#r=e=>{let t=this.#t;t&&e.target===t&&!t.matches(`button`)&&(t.matches(`a[href]`)?[` `]:[`Enter`,` `]).includes(e.key)&&(e.preventDefault(),this.#i())};#i(){this.disabled||(this.open=!this.open)}connectedCallback(){super.connectedCallback(),this.addEventListener(`click`,this.#n),this.addEventListener(`keydown`,this.#r)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`click`,this.#n),this.removeEventListener(`keydown`,this.#r)}#a;#o=new Set;#s;#c;#l(e,t,n){if(n){if(e.hasAttribute(t))return;e.setAttribute(t,`true`),this.#o.add(t)}else this.#o.delete(t)&&e.removeAttribute(t)}#u(e,t){let n=t[0];Reflect.has(e,`ariaControlsElements`)?e.ariaControlsElements=t:(this.#s!==n&&(this.#s?.removeAttribute(`id`),this.#s=void 0),n?(n.id||(n.id=`pl-collapsible-${++g}`,this.#s=n),(!e.hasAttribute(`aria-controls`)||this.#o.has(`aria-controls`))&&(e.setAttribute(`aria-controls`,n.id),this.#o.add(`aria-controls`))):this.#o.delete(`aria-controls`)&&e.removeAttribute(`aria-controls`))}#d(e,t){if(t)this.#c===void 0&&(this.#c=e.getAttribute(`tabindex`),e.setAttribute(`tabindex`,`-1`));else{if(this.#c===void 0)return;this.#c===null?e.removeAttribute(`tabindex`):e.setAttribute(`tabindex`,this.#c),this.#c=void 0}}#f(e){for(let t of this.#o)e.removeAttribute(t);this.#o.clear(),this.#d(e,!1),this.#s?.removeAttribute(`id`),this.#s=void 0}#p(e){this.#a!==e&&(this.#a&&this.#f(this.#a),this.#a=e),e.setAttribute(`aria-expanded`,String(this.open)),this.#u(e,[...this.children].filter(e=>!e.slot)),this.#l(e,`aria-current`,this.current),this.#l(e,`aria-disabled`,this.disabled),this.#d(e,this.disabled)}updated(e){let t=this.#t;t&&this.#p(t),e.has(`open`)&&e.get(`open`)!==void 0&&this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))}render(){let e=this.#t?o`<div class="head" part="trigger">
          <slot name="trigger" @slotchange=${this.#e}></slot>
        </div>`:o`<button
          class="trigger"
          part="trigger"
          type="button"
          aria-expanded=${this.open?`true`:`false`}
          aria-controls="content"
          aria-current=${this.current?`true`:i}
          ?disabled=${this.disabled}
          @click=${()=>this.open=!this.open}
        >
          ${_}<slot
            name="trigger"
            @slotchange=${this.#e}
          ></slot>
        </button>`;return o`${e}
      <div class="panel" id="content">
        <div class="clip">
          <div class="content" part="content"><slot></slot></div>
        </div>
      </div>`}},customElements.define(`pl-collapsible`,v)})))()}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),s(),y(),u(),f(),t(),{expect:b,userEvent:x,waitFor:S}=__STORYBOOK_MODULE_TEST__,C={title:`Containers/Collapsible`,component:`pl-collapsible`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},w=()=>o`
  <pl-collapsible id="control">
    <span slot="trigger">Shipping details</span>
    <p id="body" style="margin:0">
      Orders leave the warehouse within two working days.
    </p>
  </pl-collapsible>
`,T={...d({heading:`Shipping details`,disabled:!1},[`pl-toggle`]),render:({heading:e,disabled:t})=>o`<pl-collapsible ?disabled=${t}
      ><span slot="trigger">${e}</span>
      <p>Orders leave the warehouse within two working days.</p></pl-collapsible
    >`},E={render:w},D={render:()=>o`
    <pl-collapsible id="control" open>
      <span slot="trigger">Shipping details</span>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  `},O={render:()=>o`
    <pl-collapsible id="control" disabled>
      <span slot="trigger">Shipping details</span>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  `},k={render:()=>o`
    <pl-collapsible id="control">
      <button
        id="trigger"
        slot="trigger"
        type="button"
        style="font:inherit;color:inherit;background:none;border:0;padding:var(--pl-space-1) var(--pl-pad-item);inline-size:100%;text-align:start"
      >
        Shipping details
      </button>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  `},A={render:()=>o`
    <pl-collapsible id="control" current>
      <span slot="trigger">Shipping details</span>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  `},j={render:()=>l(w()),globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},M={render:w,globals:{theme:`light`}},N={render:w,globals:{theme:`dark`}},P={render:w,globals:{contrast:`more`}},F={render:w,globals:{dir:`rtl`}},I={render:w,play:async({canvasElement:e})=>{let t=e.querySelector(`#control`);await t.updateComplete,t.shadowRoot.querySelector(`button`).focus(),await x.keyboard(`{Enter}`),await S(()=>b(t.open).toBe(!0))}},L=[`Playground`,`Default`,`Open`,`Disabled`,`SlottedTrigger`,`Current`,`Glass`,`Light`,`Dark`,`MoreContrast`,`Rtl`,`Keyboard`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...playground({ heading: "Shipping details", disabled: false }, [
    "pl-toggle",
  ]),
  render: ({ heading, disabled }) =>
    html\`<pl-collapsible ?disabled=\${disabled}
      ><span slot="trigger">\${heading}</span>
      <p>Orders leave the warehouse within two working days.</p></pl-collapsible
    >\`,
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ render }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-collapsible id="control" open>
      <span slot="trigger">Shipping details</span>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  \`,
}`,...D.parameters?.docs?.source},description:{story:"`open` shows the content from the first paint, with no event.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-collapsible id="control" disabled>
      <span slot="trigger">Shipping details</span>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  \`,
}`,...O.parameters?.docs?.source},description:{story:"`disabled` dims the trigger and keeps the content as it is.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-collapsible id="control">
      <button
        id="trigger"
        slot="trigger"
        type="button"
        style="font:inherit;color:inherit;background:none;border:0;padding:var(--pl-space-1) var(--pl-pad-item);inline-size:100%;text-align:start"
      >
        Shipping details
      </button>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  \`,
}`,...k.parameters?.docs?.source},description:{story:"A slotted `button` replaces the built-in one: the collapsible wires `aria-expanded` and `aria-controls` on it.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-collapsible id="control" current>
      <span slot="trigger">Shipping details</span>
      <p id="body" style="margin:0">
        Orders leave the warehouse within two working days.
      </p>
    </pl-collapsible>
  \`,
}`,...A.parameters?.docs?.source},description:{story:"`current` fills the row like the selected row of a sidebar.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(render()),
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "light" } }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{ render, globals: { contrast: "more" } }`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{ render, globals: { dir: "rtl" } }`,...F.parameters?.docs?.source},description:{story:`Under right-to-left the chevron mirrors and the content keeps the label's edge.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlCollapsible>("#control")!;
    await el.updateComplete;
    // Focus the trigger as Tab would reach it; Tab is not reliable in the test runner.
    el.shadowRoot!.querySelector("button")!.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(el.open).toBe(true));
  },
}`,...I.parameters?.docs?.source},description:{story:`Tab reaches the trigger, and Enter opens the content.`,...I.parameters?.docs?.description}}}})))()}R();export{A as Current,N as Dark,E as Default,O as Disabled,j as Glass,I as Keyboard,M as Light,P as MoreContrast,D as Open,T as Playground,F as Rtl,k as SlottedTrigger,L as __namedExportsOrder,C as default};