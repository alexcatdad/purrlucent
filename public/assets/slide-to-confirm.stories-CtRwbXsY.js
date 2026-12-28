import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{c as r,d as i,i as a,n as o,o as s,s as c,t as l}from"./lit-DkQ7ggbD.js";import{n as u}from"./button-CwBVBUmn.js";import{i as d,n as f,r as p,t as m}from"./directive-CT3Cgvrf.js";var h,g,_;function v(){return(v=e((()=>{r(),p(),h=`important`,g=` !`+h,_=m(class extends f{constructor(e){if(super(e),e.type!==d.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(g);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?h:``):n[e]=r}}return s}})})))()}function y(){return(y=e((()=>{v()})))()}function b(e,t,n){return t<=0?0:Math.min(1,Math.max(0,(n?-e:e)/t))}function x(e){return e>=.9}var S;function C(){return(C=e((()=>{l(),S=i`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]){display:none}[part=track]{--_thumb-size:var(--pl-touch-min);box-sizing:border-box;min-block-size:var(--_thumb-size);padding-block:var(--pl-space-1);padding-inline:calc(var(--_thumb-size) + var(--pl-space-1));border-radius:var(--pl-radius-control);background-color:var(--pl-color-secondary);box-shadow:inset 0 0 0 1px var(--pl-color-input-border);overflow-wrap:anywhere;text-align:center;user-select:none;place-items:center;display:grid;position:relative}[part=thumb]{inline-size:var(--_thumb-size);border-radius:inherit;background-color:var(--pl-color-selected);color:var(--pl-color-selected-foreground);font-size:var(--pl-text-lg);cursor:grab;touch-action:pan-y;place-items:center;display:grid;position:absolute;inset-block:0;inset-inline-start:calc((100% - var(--_thumb-size)) * var(--_progress,0))}[part=thumb]:active{cursor:grabbing}:host(:dir(rtl)) [part=thumb] span{scale:-1 1}:host([disabled]) [part=track]{color:var(--pl-color-muted-foreground)}:host([disabled]) [part=thumb]{opacity:.45;cursor:var(--pl-cursor-disabled)}[part=actions]{justify-items:start;gap:var(--pl-gap-controls);margin-block-start:var(--pl-space-2);display:grid}.confirmation{gap:var(--pl-gap-controls);flex-wrap:wrap;display:flex}@media (forced-colors:active){[part=track]{outline-offset:-1px;outline:1px solid canvastext}[part=thumb]{forced-color-adjust:none;color:highlighttext;background-color:highlight}:host([disabled]) [part=thumb]{opacity:1;color:canvas;background-color:graytext}}`})))()}var w;function T(){return(T=e((()=>{l(),y(),u(),C(),w=class extends o{static styles=S;static properties={label:{useDefault:!0},alternativeLabel:{attribute:`alternative-label`,useDefault:!0},confirmLabel:{attribute:`confirm-label`,useDefault:!0},cancelLabel:{attribute:`cancel-label`,useDefault:!0},destructive:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};#e;#t=0;#n;constructor(){super(),this.label=`Slide to confirm`,this.alternativeLabel=`Confirm without dragging`,this.confirmLabel=`Confirm`,this.cancelLabel=`Cancel`,this.destructive=!1,this.disabled=!1}willUpdate(){this.disabled&&(this.#n=void 0,this.#r())}disconnectedCallback(){super.disconnectedCallback(),this.#n=void 0,this.#r(),this.requestUpdate()}#r(){let e=this.#e;this.#e=void 0,this.#t=0,e?.thumb.hasPointerCapture(e.id)&&e.thumb.releasePointerCapture(e.id)}#i=e=>{if(this.disabled||this.#n||this.#e||e.button!==0||!e.isPrimary)return;let t=e.currentTarget,n=t.parentElement,r=n.getBoundingClientRect().width-t.getBoundingClientRect().width;r<=0||(t.setPointerCapture(e.pointerId),this.#e={id:e.pointerId,start:e.clientX,travel:r,rtl:getComputedStyle(n).direction===`rtl`,thumb:t})};#a=e=>{let t=this.#e;t?.id===e.pointerId&&(this.#t=b(e.clientX-t.start,t.travel,t.rtl),this.requestUpdate())};#o=e=>{let t=this.#e;if(t?.id!==e.pointerId)return;let n=b(e.clientX-t.start,t.travel,t.rtl);this.#r(),this.requestUpdate(),!this.disabled&&x(n)&&(this.destructive?this.#l(`drag`):this.#u(`drag`))};#s=e=>{this.#e?.id===e.pointerId&&(this.#r(),this.requestUpdate())};async#c(e){await this.updateComplete;let t=this.renderRoot.querySelector(`[part="${e}"]`);await t?.updateComplete,this.isConnected&&!this.disabled&&t?.focus()}#l(e){this.disabled||this.#n||(this.#r(),this.#n=e,this.requestUpdate(),this.#c(`cancel`))}#u(e){if(this.disabled)return;let t=this.#n!==void 0;this.#n=void 0,this.requestUpdate(),this.dispatchEvent(new CustomEvent(`pl-confirm`,{detail:{source:e},bubbles:!0,composed:!0})),t&&this.#c(`alternative`)}#d=e=>{e.stopPropagation(),this.#l(`button`)};#f=e=>{e.stopPropagation(),this.#n&&this.#u(this.#n)};#p=e=>{e.stopPropagation(),this.#n=void 0,this.requestUpdate(),this.#c(`alternative`)};#m=e=>{e.key===`Escape`&&this.#n&&(e.preventDefault(),this.#p(e))};render(){let e=this.label||`Slide to confirm`;return c`
      <div role="group" aria-label=${e} @keydown=${this.#m}>
        <div
          part="track"
          aria-hidden="true"
          style=${_({"--_progress":this.#t})}
        >
          <span>${e}</span>
          <div
            part="thumb"
            @pointerdown=${this.#i}
            @pointermove=${this.#a}
            @pointerup=${this.#o}
            @pointercancel=${this.#s}
            @lostpointercapture=${this.#s}
          >
            <span>→</span>
          </div>
        </div>
        <div part="actions">
          <pl-button
            part="alternative"
            ?disabled=${this.disabled||!!this.#n}
            @pl-press=${this.#d}
            >${this.alternativeLabel||`Confirm without dragging`}</pl-button
          >
          ${this.#n?c`
                  <div class="confirmation">
                    <pl-button part="cancel" @pl-press=${this.#p}
                      >${this.cancelLabel||`Cancel`}</pl-button
                    >
                    <pl-button
                      part="confirm"
                      ?destructive=${this.destructive}
                      @pl-press=${this.#f}
                      >${this.confirmLabel||`Confirm`}</pl-button
                    >
                  </div>
                `:a}
        </div>
      </div>
    `}},customElements.define(`pl-slide-to-confirm`,w)})))()}var E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),l(),T(),t(),{expect:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Forms/Slide To Confirm`,component:`pl-slide-to-confirm`,tags:[`autodocs`]},A=e=>{let t=e.currentTarget,n=Number(t.dataset.confirmations??0)+1;t.dataset.confirmations=String(n),t.dataset.source=e.detail.source,t.nextElementSibling.textContent=`Confirmed (${n})`},j={render:()=>c`
    <pl-slide-to-confirm
      label="Slide to publish"
      @pl-confirm=${A}
    ></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  `},M={render:()=>c`
    <pl-slide-to-confirm
      destructive
      label="Slide to delete workspace"
      confirm-label="Delete workspace"
      @pl-confirm=${A}
    ></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  `},N={...M,play:async({canvasElement:e})=>{let t=e.querySelector(`pl-slide-to-confirm`);await t.updateComplete,await D.click(t.shadowRoot.querySelector(`[part="alternative"]`)),await O(()=>{E(t.shadowRoot.activeElement).toHaveAttribute(`part`,`cancel`)}),await E(t).not.toHaveAttribute(`data-confirmations`),await D.click(t.shadowRoot.querySelector(`[part="confirm"]`)),await E(t).toHaveAttribute(`data-confirmations`,`1`),await E(t).toHaveAttribute(`data-source`,`button`)}},P={render:()=>c`
    <pl-slide-to-confirm disabled @pl-confirm=${A}></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  `},F={render:()=>c`
    <pl-slide-to-confirm
      label="اسحب للتأكيد"
      alternative-label="تأكيد دون سحب"
      confirm-label="تأكيد"
      cancel-label="إلغاء"
      @pl-confirm=${A}
    ></pl-slide-to-confirm>
    <output></output>
  `,globals:{dir:`rtl`}},I=[`Default`,`Destructive`,`WithoutDragging`,`Disabled`,`Rtl`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-slide-to-confirm
      label="Slide to publish"
      @pl-confirm=\${record}
    ></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  \`,
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-slide-to-confirm
      destructive
      label="Slide to delete workspace"
      confirm-label="Delete workspace"
      @pl-confirm=\${record}
    ></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  \`,
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...Destructive,
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector("pl-slide-to-confirm")!;
    await component.updateComplete;
    await userEvent.click(
      component.shadowRoot!.querySelector('[part="alternative"]')!,
    );
    await waitFor(() => {
      expect(component.shadowRoot!.activeElement).toHaveAttribute(
        "part",
        "cancel",
      );
    });
    await expect(component).not.toHaveAttribute("data-confirmations");
    await userEvent.click(
      component.shadowRoot!.querySelector('[part="confirm"]')!,
    );
    await expect(component).toHaveAttribute("data-confirmations", "1");
    await expect(component).toHaveAttribute("data-source", "button");
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-slide-to-confirm disabled @pl-confirm=\${record}></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  \`,
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-slide-to-confirm
      label="اسحب للتأكيد"
      alternative-label="تأكيد دون سحب"
      confirm-label="تأكيد"
      cancel-label="إلغاء"
      @pl-confirm=\${record}
    ></pl-slide-to-confirm>
    <output></output>
  \`,
  globals: { dir: "rtl" },
}`,...F.parameters?.docs?.source}}}})))()}L();export{j as Default,M as Destructive,P as Disabled,F as Rtl,N as WithoutDragging,I as __namedExportsOrder,k as default};