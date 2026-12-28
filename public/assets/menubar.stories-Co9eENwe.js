import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{r as l,t as u}from"./surfaces.css-D_m3KWTT.js";import{n as d}from"./button-CwBVBUmn.js";import{n as f,t as p}from"./roving-focus-DcBqEu2t.js";import{n as m,t as h}from"./playground-Dyv60RE3.js";import{n as g,t as _}from"./menu-DO6RM3qu.js";var v;function y(){return(y=e((()=>{o(),v=r`:host{align-items:center;gap:var(--pl-gap-controls);padding-block:var(--pl-space-1);padding-inline:var(--pl-space-3);min-block-size:calc(var(--pl-size-md) + var(--pl-space-2));background:var(--pl-material-capsule);backdrop-filter:var(--pl-lens,) var(--pl-material-bar-filter);box-shadow:var(--pl-material-edge);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:flex}:host([hidden]){display:none}`})))()}var b,x;function S(){return(S=e((()=>{o(),s(),f(),l(),g(),y(),b=e=>!e.hidden&&!e.hasAttribute(`disabled`)&&e.getAttribute(`aria-disabled`)!==`true`,x=class extends i{static styles=[u,v];static properties={label:{reflect:!0}};roving=new p(this,{items:()=>this.#n(),orientation:`horizontal`,wrap:!0});constructor(){super(),new c(this),this.label=``,this.addEventListener(`keydown`,this.#r)}#e(e){return e.querySelector(`:scope > [slot=trigger]`)}#t(){return[...this.children].filter(e=>e instanceof _&&!!this.#e(e)&&b(this.#e(e)))}#n(){return this.#t().map(e=>this.#e(e))}#r=e=>{let t=this.matches(`:dir(rtl)`),n=e.key===(t?`ArrowLeft`:`ArrowRight`)?1:e.key===(t?`ArrowRight`:`ArrowLeft`)?-1:0,r=e.target;if(!n||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!r.closest(`pl-menu-item`))return;let i=this.#t(),a=i.findIndex(e=>e.open&&e.contains(r));if(a<0||i.length<2)return;e.preventDefault();let o=(a+n+i.length)%i.length;i[a].hide(),this.roving.activate(o),i[o].open=!0};#i=new MutationObserver(()=>this.requestUpdate());connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`menubar`),this.#i.observe(this,{attributes:!0,attributeFilter:[`disabled`,`aria-disabled`,`hidden`],childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.#i.disconnect()}willUpdate(e){e.has(`label`)&&(this.label?this.setAttribute(`aria-label`,this.label):(this.removeAttribute(`aria-label`),console.warn(`pl-menubar needs a label.`)))}updated(){for(let e of this.children)e instanceof _&&this.#e(e)?.setAttribute(`role`,`menuitem`)}render(){return a`<slot @slotchange=${()=>this.requestUpdate()}></slot>`}},customElements.define(`pl-menubar`,x)})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),o(),d(),g(),S(),h(),t(),{expect:C,userEvent:w}=__STORYBOOK_MODULE_TEST__,T={title:`Menus/Menubar`,component:`pl-menubar`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},E=(e,t=!1)=>a`<pl-button slot="trigger" variant="ghost" ?disabled=${t}
    >${e}</pl-button
  >`,D=(e=!1)=>a`
  <div
    style="padding:var(--pl-space-3);min-block-size:calc(var(--pl-spacing) * 90)"
  >
    <pl-menubar id="bar" label="Application">
      <pl-menu label="File">
        ${E(`File`)}
        <pl-menu-item detail="⌘N">New</pl-menu-item>
        <pl-menu-item detail="⌘O"><bdi>Open…</bdi></pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item detail="⌘W">Close</pl-menu-item>
      </pl-menu>
      <pl-menu label="Edit">
        ${E(`Edit`,e)}
        <pl-menu-item detail="⌘Z">Undo</pl-menu-item>
        <pl-menu-item detail="⇧⌘Z">Redo</pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item>
          Find
          <pl-menu slot="submenu" label="Find">
            <pl-menu-item><bdi>Find…</bdi></pl-menu-item>
            <pl-menu-item>Find Next</pl-menu-item>
          </pl-menu>
        </pl-menu-item>
      </pl-menu>
      <pl-menu label="View">
        ${E(`View`)}
        <pl-menu-item type="checkbox" checked>Show Toolbar</pl-menu-item>
        <pl-menu-item type="checkbox">Show Sidebar</pl-menu-item>
      </pl-menu>
    </pl-menubar>
  </div>
`,O=e=>Promise.all([...e.querySelectorAll(`pl-menu`)].flatMap(e=>e.shadowRoot?.getAnimations()??[]).map(e=>e.finished)),k=async e=>{let t=e.querySelector(`pl-menu`);await t.updateComplete,await w.click(t.querySelector(`[slot=trigger]`)),await t.updateComplete,C(t.open).toBe(!0),await O(e)},A={...m({disableEditMenu:!1},[`pl-select`]),render:({disableEditMenu:e})=>D(e)},j={render:()=>D()},M={render:()=>D(),play:async({canvasElement:e})=>{await k(e)}},N={render:()=>D(!0)},P={render:()=>D(),globals:{dir:`rtl`},play:async({canvasElement:e})=>{await k(e)}},F={render:()=>D(),globals:{material:`glass`,theme:`dark`,contrast:`more`},play:async({canvasElement:e})=>{await k(e)}},I=[`Playground`,`Default`,`Open`,`DisabledMenu`,`Rtl`,`Glass`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...playground({ disableEditMenu: false }, ["pl-select"]),
  render: ({ disableEditMenu }) => bar(disableEditMenu),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ render: () => bar() }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => bar(),
  play: async ({ canvasElement }) => {
    await openFile(canvasElement);
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ render: () => bar(true) }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => bar(),
  globals: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    await openFile(canvasElement);
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => bar(),
  globals: { material: "glass", theme: "dark", contrast: "more" },
  play: async ({ canvasElement }) => {
    await openFile(canvasElement);
  },
}`,...F.parameters?.docs?.source}}}})))()}L();export{j as Default,N as DisabledMenu,F as Glass,M as Open,A as Playground,P as Rtl,I as __namedExportsOrder,T as default};