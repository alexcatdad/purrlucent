import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a,u as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{r as l,t as u}from"./surfaces.css-D_m3KWTT.js";import{r as d,t as f}from"./if-defined-BqYPVYvs.js";import{a as p,i as m}from"./position-CZvXKl4q.js";import{n as h,t as g}from"./anchored-DdMek_c2.js";import{n as _,t as v}from"./playground-Dyv60RE3.js";var y,b;function x(){return(x=e((()=>{a(),y=t`:host{padding:var(--pl-space-1) var(--pl-space-3);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans)}:host([hidden]){display:none}[part=list]{align-items:center;gap:var(--pl-gap-controls);flex-wrap:wrap;display:flex}`,b=t`:host{--_row:max(calc(var(--pl-spacing) * 8), var(--pl-size-hit-min));--_fill:var(--pl-color-muted-3);display:inline-block}:host([hidden]){display:none}[part=control]{isolation:isolate;align-items:center;gap:var(--pl-gap-icon);box-sizing:border-box;min-block-size:var(--_row);padding:var(--pl-space-1) var(--pl-pad-item);color:inherit;font:inherit;white-space:nowrap;cursor:var(--pl-cursor-interactive);background:0 0;border:0;text-decoration:none;display:inline-flex;position:relative}[part=control]:before{content:"";z-index:-1;border-radius:var(--pl-radius-control);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);background-color:#0000;position:absolute;inset:0}@media (hover:hover){[part=control]:hover:before{background-color:color-mix(in srgb, var(--_fill) 50%, transparent)}}[part=control]:active:before,[part=control][aria-current]:before,[part=control][aria-expanded=true]:before{background-color:var(--_fill)}[part=control]:focus-visible{outline:none}[part=control]:focus-visible:before{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(var(--pl-ring-width) * -1)}[part=chevron]{inline-size:var(--pl-icon-sm);block-size:var(--pl-icon-sm);color:var(--pl-color-muted-foreground);transition:transform var(--pl-duration) var(--pl-ease-out);flex:none}[aria-expanded=true] [part=chevron]{transform:rotate(180deg)}[part=panel]{box-sizing:border-box;overscroll-behavior:contain;max-block-size:calc(100dvh - var(--pl-space-4));min-inline-size:calc(var(--pl-spacing) * 50);inline-size:max-content;max-inline-size:calc(100vw - var(--pl-space-4));margin:var(--pl-space-1) 0;border-radius:var(--pl-radius-panel);padding:var(--pl-pad-surface);background:var(--pl-material-panel);backdrop-filter:var(--pl-lens,) var(--pl-material-panel-filter);box-shadow:var(--pl-material-edge), var(--pl-elevation-panel);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);transition:opacity var(--pl-duration) var(--pl-ease-out);border:0;inset:auto;overflow-y:auto}[part=panel]:popover-open{flex-direction:column;display:flex}@starting-style{[part=panel]:popover-open{opacity:0}}::slotted([slot=panel]){box-sizing:border-box;min-block-size:var(--_row);border-radius:var(--pl-radius-row);padding:var(--pl-space-1) var(--pl-pad-item);color:inherit;cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);outline:none;align-items:center;text-decoration:none;display:flex}@media (hover:hover){::slotted([slot=panel]:hover){background-color:color-mix(in srgb, var(--_fill) 50%, transparent)}}::slotted([slot=panel]:active),::slotted([slot=panel][aria-current]){background-color:var(--_fill)}::slotted([slot=panel]:focus-visible){outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(var(--pl-ring-width) * -1)}@media (prefers-contrast:more){[part=control][aria-current]:before,::slotted([slot=panel][aria-current]){box-shadow:inset 0 0 0 1px var(--pl-color-input-border)}}@media (forced-colors:active){[part=control]:before,[part=chevron],[part=panel],::slotted([slot=panel]){transition:none}[part=panel]{color:canvastext;background:canvas;border:1px solid canvastext}[part=control][aria-current]:before,[part=control][aria-expanded=true]:before{background-color:highlight}[part=control][aria-current],[part=control][aria-expanded=true]{color:highlighttext;forced-color-adjust:none}::slotted([slot=panel][aria-current]){color:highlighttext;forced-color-adjust:none;background-color:highlight}[part=control]:focus-visible:before{outline-color:highlight}[part=control][aria-current]:focus-visible:before,[part=control][aria-expanded=true]:focus-visible:before{outline-color:highlighttext}::slotted([slot=panel]:focus-visible){outline-color:highlight}::slotted([slot=panel][aria-current]:focus-visible){outline-color:highlighttext}}`})))()}var S,C,w;function T(){return(T=e((()=>{a(),f(),h(),p(),s(),l(),x(),S=o`<svg part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5.75 9.25 5.5 5.5q.75.75 1.5 0l5.5-5.5" /></svg>`,C=class extends r{static styles=b;static properties={href:{reflect:!0},current:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0}};constructor(){super(),new c(this,()=>this.renderRoot.querySelector(`[part=panel]`)),this.current=!1,this.open=!1,new m(this,{enabled:()=>this.open,onDismiss:e=>this.#r(e===`escape`)}),this.addEventListener(`focusout`,this.#i)}#e=new g(this,{anchor:()=>this.#t,panel:()=>this.shadowRoot.querySelector(`[part=panel]`),placement:()=>`bottom-start`});get#t(){return this.shadowRoot?.querySelector(`[part=control]`)??null}get#n(){return this.querySelector(`:scope > [slot=panel]`)!==null}show(){this.open=!0}hide(){this.open=!1}#r(e){this.open=!1,e&&this.#t?.focus()}#i=e=>{let t=e.relatedTarget;this.open&&t&&!this.contains(t)&&t!==this&&this.#r(!1)};#a=new MutationObserver(()=>this.requestUpdate());connectedCallback(){super.connectedCallback(),this.#a.observe(this,{childList:!0}),this.hasUpdated&&this.open&&this.#e.show()}disconnectedCallback(){super.disconnectedCallback(),this.#a.disconnect()}updated(e){if(!this.#n||!e.has(`open`))return;let t=e.get(`open`)===void 0;if(this.open)this.#e.show();else{let e=this.getRootNode().activeElement,t=!!e&&e!==this&&this.contains(e);this.#e.hide(),t&&this.#t?.focus()}t||this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))}render(){return this.#n?i`<button
        part="control"
        type="button"
        aria-expanded=${this.open?`true`:`false`}
        aria-controls="panel"
        aria-current=${this.current?`true`:n}
        @click=${()=>this.open=!this.open}
      >
        <span part="label"><slot></slot></span>${S}
      </button>
      <div id="panel" part="panel" popover="manual">
        <slot name="panel"></slot>
      </div>`:i`<a
        part="control"
        href=${d(this.href)}
        aria-current=${this.current?`page`:n}
        ><span part="label"><slot></slot></span
      ></a>`}},w=class extends r{static styles=[u,y];static properties={label:{type:String}};constructor(){super(),new c(this),this.label=``,this.addEventListener(`pl-toggle`,this.#e)}#e=e=>{let t=e.target;if(t instanceof C&&t.open)for(let e of this.querySelectorAll(`pl-navigation-item`))e!==t&&(e.open=!1)};connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`navigation`)}willUpdate(e){e.has(`label`)&&(this.label?this.setAttribute(`aria-label`,this.label):(this.removeAttribute(`aria-label`),console.warn(`pl-navigation-menu needs a label.`)))}render(){return i`<div part="list"><slot></slot></div>`}},customElements.define(`pl-navigation-item`,C),customElements.define(`pl-navigation-menu`,w)})))()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{a(),f(),T(),v(),E={title:`Navigation/Navigation Menu`,component:`pl-navigation-menu`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},D=e=>i`<div style="min-block-size:calc(var(--pl-spacing) * 80)">${e}</div>`,O=({label:e=`Main`,open:t=!1,current:n=`home`}={})=>D(i`<pl-navigation-menu id="nav" label=${d(e||void 0)}>
      <pl-navigation-item id="home" href="#home" ?current=${n===`home`}
        >Home</pl-navigation-item
      >
      <pl-navigation-item
        id="products"
        ?open=${t}
        ?current=${n===`products`}
      >
        Products
        <a slot="panel" href="#overview">Overview</a>
        <a
          slot="panel"
          href="#pricing"
          aria-current=${d(n===`products`?`page`:void 0)}
          >Pricing</a
        >
        <a slot="panel" href="#changelog">Changelog</a>
      </pl-navigation-item>
      <pl-navigation-item id="company">
        Company
        <a slot="panel" href="#about">About</a>
        <a slot="panel" href="#careers">Careers</a>
      </pl-navigation-item>
      <pl-navigation-item id="contact" href="#contact"
        >Contact</pl-navigation-item
      >
    </pl-navigation-menu>`),k={..._({current:[`home`,`products`]},[`pl-toggle`]),render:({current:e})=>O({current:e})},A={render:()=>O()},j={render:()=>O({open:!0})},M={render:()=>O({current:`products`,open:!0})},N={render:()=>O({label:``})},P={render:()=>O({open:!0}),globals:{dir:`rtl`}},F=e=>({render:()=>O({open:!0,current:`products`}),globals:e}),I=F({theme:`dark`}),L=F({theme:`dark`,dir:`rtl`}),R=F({material:`glass`,theme:`light`}),z=F({material:`glass`,theme:`dark`,dir:`rtl`}),B=F({material:`glass`,theme:`dark`,contrast:`more`}),V=[`Playground`,`Default`,`Open`,`Current`,`NoLabel`,`Rtl`,`SolidDark`,`SolidDarkRtl`,`GlassLight`,`GlassDarkRtl`,`GlassContrast`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...playground({ current: ["home", "products"] }, ["pl-toggle"]),
  render: ({ current }) => render({ current }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ render: () => render() }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ render: () => render({ open: true }) }`,...j.parameters?.docs?.source},description:{story:`A panel that starts open: it shows with the page and takes no focus.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => render({ current: "products", open: true }),
}`,...M.parameters?.docs?.source},description:{story:`The current page is marked on a link, and on the button and link of the section that holds it.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ render: () => render({ label: "" }) }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => render({ open: true }),
  globals: { dir: "rtl" },
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`matrix({ theme: "dark" })`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`matrix({ theme: "dark", dir: "rtl" })`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`matrix({ material: "glass", theme: "light" })`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`matrix({
  material: "glass",
  theme: "dark",
  dir: "rtl",
})`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`matrix({
  material: "glass",
  theme: "dark",
  contrast: "more",
})`,...B.parameters?.docs?.source}}}})))()}H();export{M as Current,A as Default,B as GlassContrast,z as GlassDarkRtl,R as GlassLight,N as NoLabel,j as Open,k as Playground,P as Rtl,I as SolidDark,L as SolidDarkRtl,V as __namedExportsOrder,E as default};