import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s,u as c}from"./lit-DkQ7ggbD.js";import{n as l,t as u}from"./roving-focus-DcBqEu2t.js";import{n as d,t as f}from"./under-glass-omdZExaG.js";import{n as p,t as m}from"./playground-Dyv60RE3.js";var h,g;function _(){return(_=e((()=>{s(),h=r`:host{border-block:1px solid var(--pl-color-border);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);display:block}:host([hidden]){display:none}@media (forced-colors:active){:host{border-color:canvastext}}`,g=r`:host{display:block}:host([hidden]){display:none}:host(:not(:last-child)){border-block-end:1px solid var(--pl-color-border)}.heading{margin:0}.trigger{box-sizing:border-box;align-items:center;gap:var(--pl-gap-icon);inline-size:100%;min-block-size:max(var(--pl-size-lg), var(--pl-size-hit-min));padding:var(--pl-space-1) var(--pl-pad-panel);color:inherit;font:inherit;text-align:start;cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);background-color:#0000;border:0;margin:0;display:flex}@media (hover:hover){.trigger:hover:not(:disabled){background-color:var(--pl-color-muted-3)}}.trigger:active:not(:disabled){background-color:var(--pl-color-muted-pressed)}.trigger:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(var(--pl-ring-width) * -1)}.trigger:disabled{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}.label{overflow-wrap:anywhere;min-inline-size:0}.chevron{inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md);color:var(--pl-color-muted-foreground);transition:transform var(--pl-duration) var(--pl-ease-out);flex:none}:host([open]) .chevron{transform:rotate(90deg)}:host(:dir(rtl)) .chevron{transform:scaleX(-1)}:host(:dir(rtl)[open]) .chevron{transform:scaleX(-1)rotate(90deg)}.panel{visibility:hidden;transition:grid-template-rows var(--pl-duration) var(--pl-ease-out), visibility var(--pl-duration);grid-template-rows:0fr;display:grid}:host([open]) .panel{transition-timing-function:var(--pl-material-settle,var(--pl-ease-out)), ease;visibility:visible;grid-template-rows:1fr}.inner{min-block-size:0;overflow:hidden}.content{padding-block:0 var(--pl-pad-panel);padding-inline:calc(var(--pl-pad-panel) + var(--pl-icon-md) + var(--pl-gap-icon)) var(--pl-pad-panel)}@media (prefers-reduced-motion:reduce){.chevron,.panel{transition:none}}@media (forced-colors:active){.trigger,.chevron,.panel{transition:none}:host(:not(:last-child)){border-color:canvastext}.trigger:focus-visible{outline-color:highlight}.trigger:disabled{color:graytext}}`})))()}var v,y,b,x;function S(){return(S=e((()=>{s(),l(),_(),v=c`<svg class="chevron" part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.25 5.75 5.5 5.5q.75.75 0 1.5l-5.5 5.5" /></svg>`,y=6,b=class extends a{static shadowRootOptions={...a.shadowRootOptions,delegatesFocus:!0};static styles=g;static properties={heading:{type:String},value:{type:String,reflect:!0},open:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};constructor(){super(),this.heading=``,this.value=``,this.open=!1,this.disabled=!1}#e=``;#t=0;#n=e=>{this.#e=e.target.assignedNodes({flatten:!0}).map(e=>e.textContent??``).join(``).replace(/\s+/g,` `).trim(),this.requestUpdate()};#r=()=>{if(this.disabled)return;let e=!this.open;this.dispatchEvent(new CustomEvent(`pl-before-toggle`,{detail:{value:this.value,open:e},bubbles:!0,composed:!0,cancelable:!0}))&&(this.open=e,this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{value:this.value,open:this.open},bubbles:!0,composed:!0})))};disconnectedCallback(){super.disconnectedCallback(),this.#t++}willUpdate(e){e.get(`open`)!==!0||this.open||this.renderRoot.querySelector(`#panel:focus-within`)&&this.renderRoot.querySelector(`#trigger`)?.focus({preventScroll:!0})}updated(e){if(!e.has(`open`)||e.get(`open`)===this.open)return;let t=++this.#t;this.open?this.closest(`pl-accordion`)?.closeOthers(this):e.get(`open`)===!0&&this.#i(t)}async#i(e){let t=this.value,n=this.renderRoot.querySelector(`#panel`).getAnimations().filter(e=>{let t=e.transitionProperty;return t===`grid-template-rows`||t===`visibility`});await Promise.allSettled(n.map(e=>e.finished)),!this.open&&e===this.#t&&this.isConnected&&this.dispatchEvent(new CustomEvent(`pl-after-close`,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.closest(`pl-accordion`),t=Math.min(6,Math.max(1,Math.round(e?.level??3)||3)),n=(e?.items.length??0)<=y;return o`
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
          ${v}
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
        role=${n?`region`:i}
        aria-label=${n?`${this.heading} ${this.#e}`.trim():i}
      >
        <div class="inner">
          <div class="content" part="content"><slot></slot></div>
        </div>
      </div>
    `}},x=class extends a{static styles=h;static properties={multiple:{type:Boolean,reflect:!0},level:{type:Number,reflect:!0}};#e=new u(this,{items:()=>this.items.filter(e=>!e.disabled),orientation:`vertical`,wrap:!0,tabStops:`all`,ignore:e=>{let t=e.composedPath()[0],n=t instanceof Element?t.getRootNode():null;return!(t instanceof HTMLButtonElement&&n instanceof ShadowRoot&&n.host.parentElement===this)}});constructor(){super(),this.multiple=!1,this.level=3}get items(){return[...this.querySelectorAll(`:scope > pl-accordion-item`)]}closeOthers(e){if(!this.multiple)for(let t of this.items)t!==e&&(t.open=!1)}#t=()=>{let[e]=this.items.filter(e=>e.open);e&&this.closeOthers(e);for(let e of this.items)e.requestUpdate()};updated(e){(e.has(`level`)||e.has(`multiple`))&&this.#t()}render(){return o`<slot @slotchange=${this.#t}></slot>`}},customElements.define(`pl-accordion-item`,b),customElements.define(`pl-accordion`,x)})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{n(),s(),S(),f(),m(),t(),{expect:C,userEvent:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E={title:`Containers/Accordion`,component:`pl-accordion`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},D=e=>o`
  <pl-accordion id="control" ?multiple=${e}>
    <pl-accordion-item value="shipping" heading="Shipping">
      <p>Orders leave the warehouse within two working days.</p>
    </pl-accordion-item>
    <pl-accordion-item value="returns" heading="Returns">
      <p>Send an item back within thirty days for a full refund.</p>
    </pl-accordion-item>
    <pl-accordion-item value="warranty" heading="Warranty">
      <p>Every product has a two year warranty.</p>
    </pl-accordion-item>
  </pl-accordion>
`,O=async e=>{let t=e.querySelector(`#control`);return await t.updateComplete,t},k=()=>D(!1),A={...p({multiple:!1},[`pl-before-toggle`,`pl-toggle`,`pl-after-close`]),render:({multiple:e})=>D(e)},j={render:k},M={render:()=>o`
    <pl-accordion id="control">
      <pl-accordion-item value="shipping" heading="Shipping">
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns" open>
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
      <pl-accordion-item value="warranty" heading="Warranty">
        <p>Every product has a two year warranty.</p>
      </pl-accordion-item>
    </pl-accordion>
  `},N={render:()=>{let e;return o`
      <div>
        <pl-accordion
          id="control"
          @pl-before-toggle=${t=>{t.preventDefault(),e={item:t.target,open:t.detail.open},t.currentTarget.nextElementSibling.removeAttribute(`disabled`)}}
        >
          <pl-accordion-item value="overview" heading="Overview" open>
            <p>View your account details.</p>
          </pl-accordion-item>
          <pl-accordion-item value="preferences" heading="Preferences">
            <p>Manage your email preferences.</p>
          </pl-accordion-item>
        </pl-accordion>
        <button
          type="button"
          disabled
          @click=${t=>{e&&(e.item.open=e.open,e.item.focus(),e=void 0,t.currentTarget.disabled=!0)}}
        >
          Apply requested change
        </button>
      </div>
    `}},P={render:()=>o`
    <pl-accordion id="control">
      <pl-accordion-item
        value="draft"
        heading="Draft"
        @pl-before-toggle=${e=>{let t=e.currentTarget;if(e.detail.open&&!t.querySelector(`form`)){let e=t.querySelector(`template`);t.append(e.content.cloneNode(!0))}}}
        @pl-after-close=${e=>{e.currentTarget.querySelector(`form`)?.remove()}}
      >
        <template>
          <form>
            <label for="draft-note">Note</label>
            <input id="draft-note" name="note" />
          </form>
        </template>
      </pl-accordion-item>
      <pl-accordion-item value="instructions" heading="Instructions">
        <p>Open the draft to edit a note.</p>
      </pl-accordion-item>
    </pl-accordion>
  `},F={render:()=>o`
    <pl-accordion id="control" multiple>
      <pl-accordion-item value="shipping" heading="Shipping" open>
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns" open>
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
      <pl-accordion-item value="warranty" heading="Warranty">
        <p>Every product has a two year warranty.</p>
      </pl-accordion-item>
    </pl-accordion>
  `},I={render:()=>o`
    <pl-accordion id="control" level="2">
      <pl-accordion-item value="shipping" heading="Shipping">
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns">
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
    </pl-accordion>
  `},L={render:()=>o`
    <pl-accordion id="control">
      <pl-accordion-item value="shipping" heading="Shipping">
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns" disabled>
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
      <pl-accordion-item value="warranty" heading="Warranty">
        <p>Every product has a two year warranty.</p>
      </pl-accordion-item>
    </pl-accordion>
  `},R={render:()=>o`
    <pl-accordion id="control">
      <pl-accordion-item value="shipping">
        <span slot="heading">Shipping <em>(free over 50)</em></span>
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
    </pl-accordion>
  `},z={render:()=>d(k()),globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},B={render:k,globals:{theme:`light`}},V={render:k,globals:{theme:`dark`}},H={render:k,globals:{contrast:`more`}},U={render:k,globals:{dir:`rtl`}},W={render:k,play:async({canvasElement:e})=>{let[t,n]=(await O(e)).items;t.focus(),await w.keyboard(`{Enter}`),await T(()=>C(t.open).toBe(!0)),await w.keyboard(`{ArrowDown}`),C(n).toHaveFocus()}},G=[`Playground`,`Default`,`Preselected`,`ControlledSelection`,`LazyPanel`,`Multiple`,`HeadingLevel`,`DisabledItem`,`RichHeading`,`Glass`,`Light`,`Dark`,`MoreContrast`,`Rtl`,`Keyboard`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...playground({ multiple: false }, [
    "pl-before-toggle",
    "pl-toggle",
    "pl-after-close",
  ]),
  render: ({ multiple }) => accordion(multiple),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ render }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-accordion id="control">
      <pl-accordion-item value="shipping" heading="Shipping">
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns" open>
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
      <pl-accordion-item value="warranty" heading="Warranty">
        <p>Every product has a two year warranty.</p>
      </pl-accordion-item>
    </pl-accordion>
  \`,
}`,...M.parameters?.docs?.source},description:{story:"An item marked `open` starts open.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => {
    let pending: { item: PlAccordionItem; open: boolean } | undefined;
    return html\`
      <div>
        <pl-accordion
          id="control"
          @pl-before-toggle=\${(event: CustomEvent<{ open: boolean }>) => {
            event.preventDefault();
            pending = {
              item: event.target as PlAccordionItem,
              open: event.detail.open,
            };
            (
              event.currentTarget as HTMLElement
            ).nextElementSibling!.removeAttribute("disabled");
          }}
        >
          <pl-accordion-item value="overview" heading="Overview" open>
            <p>View your account details.</p>
          </pl-accordion-item>
          <pl-accordion-item value="preferences" heading="Preferences">
            <p>Manage your email preferences.</p>
          </pl-accordion-item>
        </pl-accordion>
        <button
          type="button"
          disabled
          @click=\${(event: MouseEvent) => {
            if (!pending) return;
            pending.item.open = pending.open;
            pending.item.focus();
            pending = undefined;
            (event.currentTarget as HTMLButtonElement).disabled = true;
          }}
        >
          Apply requested change
        </button>
      </div>
    \`;
  },
}`,...N.parameters?.docs?.source},description:{story:`An application can wait for navigation to commit before updating the open item.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-accordion id="control">
      <pl-accordion-item
        value="draft"
        heading="Draft"
        @pl-before-toggle=\${(event: CustomEvent<{ open: boolean }>) => {
          const item = event.currentTarget as PlAccordionItem;
          if (event.detail.open && !item.querySelector("form")) {
            const template = item.querySelector("template")!;
            item.append(template.content.cloneNode(true));
          }
        }}
        @pl-after-close=\${(event: Event) => {
          (event.currentTarget as PlAccordionItem)
            .querySelector("form")
            ?.remove();
        }}
      >
        <template>
          <form>
            <label for="draft-note">Note</label>
            <input id="draft-note" name="note" />
          </form>
        </template>
      </pl-accordion-item>
      <pl-accordion-item value="instructions" heading="Instructions">
        <p>Open the draft to edit a note.</p>
      </pl-accordion-item>
    </pl-accordion>
  \`,
}`,...P.parameters?.docs?.source},description:{story:`Mount the draft form on open and remove it after the panel has finished closing.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-accordion id="control" multiple>
      <pl-accordion-item value="shipping" heading="Shipping" open>
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns" open>
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
      <pl-accordion-item value="warranty" heading="Warranty">
        <p>Every product has a two year warranty.</p>
      </pl-accordion-item>
    </pl-accordion>
  \`,
}`,...F.parameters?.docs?.source},description:{story:"With `multiple`, opening a section leaves the others as they are.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-accordion id="control" level="2">
      <pl-accordion-item value="shipping" heading="Shipping">
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns">
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
    </pl-accordion>
  \`,
}`,...I.parameters?.docs?.source},description:{story:"`level` sets the heading level, so the sections fit the page outline.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-accordion id="control">
      <pl-accordion-item value="shipping" heading="Shipping">
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
      <pl-accordion-item value="returns" heading="Returns" disabled>
        <p>Send an item back within thirty days for a full refund.</p>
      </pl-accordion-item>
      <pl-accordion-item value="warranty" heading="Warranty">
        <p>Every product has a two year warranty.</p>
      </pl-accordion-item>
    </pl-accordion>
  \`,
}`,...L.parameters?.docs?.source},description:{story:`A disabled section takes no focus, and the arrow keys skip it.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-accordion id="control">
      <pl-accordion-item value="shipping">
        <span slot="heading">Shipping <em>(free over 50)</em></span>
        <p>Orders leave the warehouse within two working days.</p>
      </pl-accordion-item>
    </pl-accordion>
  \`,
}`,...R.parameters?.docs?.source},description:{story:"The `heading` slot holds richer button content than plain text.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(render()),
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "light" } }`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ render, globals: { contrast: "more" } }`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{ render, globals: { dir: "rtl" } }`,...U.parameters?.docs?.source},description:{story:`Under right-to-left the arrow mirrors and the text starts on the right.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    const [shipping, returns] = el.items;
    // The item delegates focus to its button, as Tab would reach it.
    shipping!.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(shipping!.open).toBe(true));
    await userEvent.keyboard("{ArrowDown}");
    expect(returns).toHaveFocus();
  },
}`,...W.parameters?.docs?.source},description:{story:`Tab reaches a button, Enter opens its section and ArrowDown moves on.`,...W.parameters?.docs?.description}}}})))()}K();export{N as ControlledSelection,V as Dark,j as Default,L as DisabledItem,z as Glass,I as HeadingLevel,W as Keyboard,P as LazyPanel,B as Light,H as MoreContrast,F as Multiple,A as Playground,M as Preselected,R as RichHeading,U as Rtl,G as __namedExportsOrder,E as default};