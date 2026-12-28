import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{n as o,t as s}from"./lens-CK59bb23.js";import{a as c,i as l}from"./position-CZvXKl4q.js";import{n as u}from"./button-CwBVBUmn.js";import{n as d,t as f}from"./anchored-DdMek_c2.js";import{n as p,t as m}from"./popover.css-t_3DzzzM.js";import{n as h,t as g}from"./playground-Dyv60RE3.js";import{n as _,t as v}from"./isolate-Dw2Yrcnw.js";var y;function b(){return(b=e((()=>{a(),m(),y=[p,t`:host{--pl-hover-card-open-delay:.7s;--pl-hover-card-close-delay:.3s;transition-delay:var(--pl-hover-card-open-delay), var(--pl-hover-card-close-delay)}[part=panel]{box-shadow:var(--pl-material-edge), inset 0 0 0 1px var(--pl-color-edge), var(--pl-elevation-panel)}`]})))()}var x;function S(){return(S=e((()=>{a(),d(),c(),o(),b(),x=class extends r{static styles=y;static properties={label:{reflect:!0},placement:{reflect:!0},open:{type:Boolean,reflect:!0}};#e=!1;#t=!1;#n;#r=``;#i=!1;constructor(){super(),new s(this,`[part=panel]`),this.label=``,this.placement=`bottom`,this.open=!1,new l(this,{enabled:()=>this.open,onDismiss:()=>this.#u()}),this.addEventListener(`pointerenter`,this.#d),this.addEventListener(`pointerleave`,this.#f),this.addEventListener(`pointerdown`,this.#p),this.addEventListener(`keydown`,()=>this.#r=``),this.addEventListener(`focusin`,this.#m),this.addEventListener(`focusout`,this.#h),this.addEventListener(`click`,this.#g,{capture:!0})}#a=new f(this,{anchor:()=>this.#o??this,panel:()=>this.#s,placement:()=>this.placement,onPlace:e=>this.#v(e)});get#o(){return this.shadowRoot?.querySelector(`slot[name=trigger]`)?.assignedElements()[0]}get#s(){return this.shadowRoot.querySelector(`[part=panel]`)}show(){this.open=!0}hide(){this.open=!1}#c(e){let t=getComputedStyle(this).transitionDelay.split(`,`)[+!e]?.trim();return t&&parseFloat(t)*(t.endsWith(`ms`)?1:1e3)||0}#l(){clearTimeout(this.#n);let e=this.#e||this.#t;if(e===this.open)return;let t=this.#c(e);this.#n=setTimeout(()=>this.open=e,t)}#u(){clearTimeout(this.#n),this.#e=this.#t=!1,this.open=!1}#d=e=>{e.pointerType!==`touch`&&(this.#e=!0,this.#l())};#f=e=>{e.pointerType!==`touch`&&(this.#e=!1,this.#l())};#p=e=>{this.#r=e.pointerType};#m=e=>{if(this.#i)return;let t=e.target;(!this.#o?.contains(t)||t.matches(`:focus-visible`))&&(this.#t=!0,this.#l())};#h=e=>{let t=e.relatedTarget;t&&this.contains(t)||(this.#t=!1,this.#l())};#g=e=>{let t=this.#o;if(!t||!e.composedPath().includes(t))return;let n=this.#r===`touch`;this.#r=``,this.open||(clearTimeout(this.#n),this.open=!0,n&&(e.preventDefault(),e.stopImmediatePropagation()))};#_(){let e=this.getRootNode();for(let t of e.querySelectorAll(`pl-hover-card`))t.open&&!t.contains(this)&&!this.contains(t)&&(t.open=!1)}#v(e){let t=this.#o?.getBoundingClientRect();if(!t)return;let n=this.#s,r=n.getBoundingClientRect(),i=e===`top`||e===`bottom`?t.left+t.width/2-r.left:t.top+t.height/2-r.top;n.dataset.side=e,n.style.setProperty(`--_along`,`${i}px`)}#y(){this.#o?.setAttribute(`aria-expanded`,String(this.open))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.open&&this.#a.show()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.#n),this.#e=this.#t=!1}updated(e){if(this.#y(),!e.has(`open`)){e.has(`placement`)&&this.open&&this.#a.place();return}let t=e.get(`open`)===void 0;if(this.open)t||this.#_(),this.#a.show();else{let e=this.getRootNode().activeElement,t=!!e&&this.contains(e)&&!this.#o?.contains(e);this.#a.hide(),t&&(this.#i=!0,this.#o?.focus(),this.#i=!1)}t||this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))}render(){return i`<slot
        name="trigger"
        @slotchange=${()=>this.#y()}
      ></slot>
      <div
        part="panel"
        role="group"
        popover="manual"
        aria-label=${this.label||n}
      >
        <svg
          part="arrow"
          viewBox="0 0 2 1"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 1L1 0L2 1" />
        </svg>
        <slot></slot>
      </div>`}},customElements.define(`pl-hover-card`,x)})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{a(),v(),u(),S(),g(),C={title:`Dialogs/Hover Card`,component:`pl-hover-card`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},w=e=>i`<strong style="display:block">Purrlucent</strong>
    <p style="margin:var(--pl-space-1) 0 var(--pl-space-3)">
      ${_(e,`A Lit component library of elements for the web.`)}
    </p>
    <pl-button size="md">View repository</pl-button>`,T=e=>i`<div
    style="display:grid;justify-items:center;padding:calc(var(--pl-spacing) * 45) var(--pl-space-10)"
  >
    ${e}
  </div>`,E=e=>i`<pl-hover-card
    id=${e.id??`card`}
    label=${e.label??`Repository`}
    placement=${e.placement??`bottom`}
    ?open=${e.open??!1}
  >
    <pl-button slot="trigger" variant="tinted">purrlucent</pl-button>
    ${w(e.rtl??!1)}
  </pl-hover-card>`,D={...h({placement:[`bottom`,`top`,`start`,`end`]},[`pl-toggle`]),render:({placement:e})=>T(E({placement:e}))},O={render:()=>T(E({}))},k={render:()=>T(E({open:!0}))},A={render:()=>T(E({open:!0,placement:`top`}))},j={render:()=>T(E({open:!0,placement:`start`}))},M={render:()=>T(E({open:!0,placement:`end`}))},N={render:()=>T(i`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 60) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        ${[`top`,`bottom`,`start`,`end`].map(e=>E({id:e,placement:e,label:`Repository, ${e}`}))}
      </div>`)},P={render:()=>T(E({placement:`start`,open:!0,rtl:!0})),globals:{dir:`rtl`}},F={render:()=>T(E({open:!0})),globals:{material:`glass`,theme:`dark`,contrast:`more`}},I=[`Playground`,`Default`,`Open`,`OpenTop`,`OpenStart`,`OpenEnd`,`Placements`,`Rtl`,`Glass`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...playground({ placement: ["bottom", "top", "start", "end"] }, [
    "pl-toggle",
  ]),
  render: ({ placement }) => stage(card({ placement })),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => stage(card({})),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => stage(card({ open: true })),
}`,...k.parameters?.docs?.source},description:{story:`Opens below the trigger.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => stage(card({ open: true, placement: "top" })),
}`,...A.parameters?.docs?.source},description:{story:`Opens above the trigger.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => stage(card({ open: true, placement: "start" })),
}`,...j.parameters?.docs?.source},description:{story:`Opens at the start side of the trigger.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => stage(card({ open: true, placement: "end" })),
}`,...M.parameters?.docs?.source},description:{story:`Opens at the end side of the trigger.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () =>
    stage(
      html\`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 60) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        \${(["top", "bottom", "start", "end"] as const).map((placement) =>
          card({ id: placement, placement, label: \`Repository, \${placement}\` }),
        )}
      </div>\`,
    ),
}`,...N.parameters?.docs?.source},description:{story:`One card per side, all closed. Opening one closes the others.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => stage(card({ placement: "start", open: true, rtl: true })),
  globals: { dir: "rtl" },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => stage(card({ open: true })),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...F.parameters?.docs?.source}}}})))()}L();export{O as Default,F as Glass,k as Open,M as OpenEnd,j as OpenStart,A as OpenTop,N as Placements,D as Playground,P as Rtl,I as __namedExportsOrder,C as default};