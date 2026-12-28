import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s}from"./button-CwBVBUmn.js";import{n as c,t as l}from"./under-glass-omdZExaG.js";import{n as u,t as d}from"./playground-Dyv60RE3.js";var f;function p(){return(p=e((()=>{o(),f=r`:host{box-sizing:border-box;scrollbar-width:thin;scrollbar-color:var(--pl-color-thumb) var(--pl-color-track);border-radius:var(--pl-radius-control);display:block;overflow:hidden}:host([hidden]){display:none}:host(:not([orientation])),:host([orientation=vertical]){overflow-y:auto}:host([orientation=horizontal]){overflow-x:auto}:host([orientation=both]){overflow:auto}:host(:focus-visible){outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(var(--pl-ring-width) * -1)}[part=content]{display:block}@media (prefers-contrast:more){:host{scrollbar-color:var(--pl-color-input-border) var(--pl-color-track)}}@media (forced-colors:active){:host{scrollbar-color:auto}}`})))()}var m,h;function g(){return(g=e((()=>{o(),p(),m=e=>!e.matches(`:disabled`)&&(e.tabIndex>=0||!!e.shadowRoot?.delegatesFocus),h=class extends i{static styles=f;static properties={label:{},orientation:{reflect:!0}};#e=new ResizeObserver(()=>this.#r());#t=new MutationObserver(()=>this.#r());#n=!1;constructor(){super(),this.label=``,this.orientation=`vertical`}connectedCallback(){super.connectedCallback(),this.#e.observe(this);let e=this.renderRoot.querySelector(`[part=content]`);e&&this.#e.observe(e),this.#t.observe(this,{childList:!0,subtree:!0,attributeFilter:[`tabindex`,`disabled`,`hidden`]})}disconnectedCallback(){super.disconnectedCallback(),this.#e.disconnect(),this.#t.disconnect()}firstUpdated(){this.#e.observe(this.renderRoot.querySelector(`[part=content]`))}updated(e){this.label?(this.setAttribute(`role`,`region`),this.setAttribute(`aria-label`,this.label)):e.get(`label`)&&(this.removeAttribute(`role`),this.removeAttribute(`aria-label`)),this.#r()}#r(){let e=(this.orientation!==`horizontal`&&this.scrollHeight>this.clientHeight||this.orientation!==`vertical`&&this.scrollWidth>this.clientWidth)&&![...this.querySelectorAll(`*`)].some(m);e&&!this.hasAttribute(`tabindex`)?(this.setAttribute(`tabindex`,`0`),this.#n=!0):!e&&this.#n&&(this.removeAttribute(`tabindex`),this.#n=!1)}render(){return a`<div part="content"><slot></slot></div>`}},customElements.define(`pl-scroll-area`,h)})))()}var _,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),o(),g(),s(),l(),d(),t(),{expect:_}=__STORYBOOK_MODULE_TEST__,v={title:`Containers/Scroll Area`,component:`pl-scroll-area`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},y=`block-size:calc(var(--pl-spacing) * 40);inline-size:calc(var(--pl-spacing) * 60)`,b=e=>Array.from({length:e},(e,t)=>a`<p>Line ${t+1}</p>`),x={...u({lineCount:[30,2,10,60]}),render:({lineCount:e})=>a`<pl-scroll-area label="Release notes" style=${y}
      >${b(e)}</pl-scroll-area
    >`},S={render:()=>a`<pl-scroll-area id="area" label="Release notes" style=${y}
      >${b(30)}</pl-scroll-area
    >`},C={render:()=>a`<pl-scroll-area id="area" label="Notes" style=${y}
      >${b(2)}</pl-scroll-area
    >`},w={render:()=>a`<pl-scroll-area id="area" label="Actions" style=${y}
      >${Array.from({length:20},(e,t)=>a`<div><pl-button>Action ${t+1}</pl-button></div>`)}</pl-scroll-area
    >`},T={render:()=>a`<pl-scroll-area
      id="area"
      label="Gallery"
      orientation="horizontal"
      style="inline-size:calc(var(--pl-spacing) * 60)"
      ><div
        style="inline-size:calc(var(--pl-spacing) * 200);white-space:nowrap"
      >
        A wide strip of content that runs past the edge of the region.
      </div></pl-scroll-area
    >`},E={render:()=>a`<pl-scroll-area id="area" label="Log" style=${y}
      >${b(2)}</pl-scroll-area
    >`,play:async({canvasElement:e})=>{let t=e.querySelector(`#area`);await t.updateComplete,_(t.hasAttribute(`tabindex`)).toBe(!1);for(let e=0;e<30;e++){let n=document.createElement(`p`);n.textContent=`More ${e}`,t.append(n)}await new Promise(e=>requestAnimationFrame(()=>e(null))),await new Promise(e=>requestAnimationFrame(()=>e(null))),_(t.getAttribute(`tabindex`)).toBe(`0`)}},D={render:()=>a`<pl-scroll-area id="area" label="Release notes" style=${y}
      >${b(30)}</pl-scroll-area
    >`,globals:{dir:`rtl`}},O={render:()=>c(a`<pl-scroll-area id="area" label="Release notes" style=${y}
        >${b(30)}</pl-scroll-area
      >`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},k=[`Playground`,`Default`,`Fits`,`WithControls`,`Horizontal`,`Updates`,`Rtl`,`Glass`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...playground({ lineCount: [30, 2, 10, 60] }),
  render: ({ lineCount }) =>
    html\`<pl-scroll-area label="Release notes" style=\${frame}
      >\${lines(lineCount)}</pl-scroll-area
    >\`,
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-scroll-area id="area" label="Release notes" style=\${frame}
      >\${lines(30)}</pl-scroll-area
    >\`,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-scroll-area id="area" label="Notes" style=\${frame}
      >\${lines(2)}</pl-scroll-area
    >\`,
}`,...C.parameters?.docs?.source},description:{story:`Short content does not overflow, so the region is not a tab stop.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-scroll-area id="area" label="Actions" style=\${frame}
      >\${Array.from(
        { length: 20 },
        (_, i) => html\`<div><pl-button>Action \${i + 1}</pl-button></div>\`,
      )}</pl-scroll-area
    >\`,
}`,...w.parameters?.docs?.source},description:{story:`Content with its own tab stops keeps them; the region does not add one.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-scroll-area
      id="area"
      label="Gallery"
      orientation="horizontal"
      style="inline-size:calc(var(--pl-spacing) * 60)"
      ><div
        style="inline-size:calc(var(--pl-spacing) * 200);white-space:nowrap"
      >
        A wide strip of content that runs past the edge of the region.
      </div></pl-scroll-area
    >\`,
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-scroll-area id="area" label="Log" style=\${frame}
      >\${lines(2)}</pl-scroll-area
    >\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlScrollArea>("#area")!;
    await el.updateComplete;
    expect(el.hasAttribute("tabindex")).toBe(false);
    for (let i = 0; i < 30; i++) {
      const p = document.createElement("p");
      p.textContent = \`More \${i}\`;
      el.append(p);
    }
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    expect(el.getAttribute("tabindex")).toBe("0");
  },
}`,...E.parameters?.docs?.source},description:{story:`Content added later makes the region a tab stop.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-scroll-area id="area" label="Release notes" style=\${frame}
      >\${lines(30)}</pl-scroll-area
    >\`,
  globals: { dir: "rtl" },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      html\`<pl-scroll-area id="area" label="Release notes" style=\${frame}
        >\${lines(30)}</pl-scroll-area
      >\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...O.parameters?.docs?.source}}}})))()}A();export{S as Default,C as Fits,O as Glass,T as Horizontal,x as Playground,D as Rtl,E as Updates,w as WithControls,k as __namedExportsOrder,v as default};