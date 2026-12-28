import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{a as l,i as u,r as d,t as f}from"./position-CZvXKl4q.js";import{n as p}from"./button-CwBVBUmn.js";import{n as m,t as h}from"./anchored-DdMek_c2.js";import{n as g,t as _}from"./playground-Dyv60RE3.js";var v;function y(){return(y=e((()=>{o(),v=r`:host{--_gap:var(--pl-space-1-5);transition-delay:var(--pl-tooltip-open-delay);display:inline-block}:host([hidden]){display:none}[part=bubble]{box-sizing:border-box;max-inline-size:min(var(--pl-tooltip-max-inline-size), calc(100vw - var(--pl-space-4)));padding:var(--_gap);color:inherit;transition:opacity var(--pl-duration-slow) var(--pl-ease-out);background:0 0;border:0;margin:0;inset:auto;overflow:visible}@starting-style{[part=bubble]:popover-open{opacity:0}}:host([align=start]:is([placement=top],[placement=bottom])) [part=bubble],:host([align=end]:is([placement=top],[placement=bottom])) [part=bubble]{padding-inline:0}[part=face]{border-radius:var(--pl-radius-control);inline-size:max-content;max-inline-size:100%;padding:var(--pl-space-1) var(--pl-space-1-5);background:var(--pl-material-panel);backdrop-filter:var(--pl-lens,) var(--pl-material-panel-filter);overflow-wrap:anywhere;box-shadow:var(--pl-material-edge), inset 0 0 0 1px var(--pl-color-edge), var(--pl-elevation-panel);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-xs) / var(--pl-leading-tight) var(--pl-font-sans)}::slotted([role=tooltip]),::slotted([slot=content]){display:block}@media (hover:none){[part=bubble]{pointer-events:none}}@media (forced-colors:active){[part=bubble]{transition:none}[part=face]{color:canvastext;background:canvas;border:1px solid canvastext}}`})))()}var b,x;function S(){return(S=e((()=>{s(),o(),m(),l(),f(),y(),b=0,x=class extends i{static styles=v;static properties={text:{reflect:!0},placement:{reflect:!0},align:{reflect:!0},shown:{state:!0}};#e=document.createElement(`span`);#t;#n;#r;#i=``;#a=new h(this,{anchor:()=>this.#t??this,panel:()=>this.shadowRoot.querySelector(`[part=bubble]`),placement:()=>d(this.placement,this.align)});constructor(){super(),new c(this,`[part=face]`),this.text=``,this.placement=`bottom`,this.align=`center`,this.shown=!1,this.#e.slot=`tip`,this.#e.role=`tooltip`,this.#e.id=`pl-tooltip-${++b}`,new u(this,{enabled:()=>this.shown,onDismiss:()=>this.#c()}),this.addEventListener(`pointerenter`,this.#l),this.addEventListener(`pointerleave`,this.#c),this.addEventListener(`focusin`,this.#u),this.addEventListener(`focusout`,this.#c),this.addEventListener(`pointerdown`,this.#d)}#o(){let e=getComputedStyle(this).transitionDelay;return parseFloat(e)*(e.endsWith(`ms`)?1:1e3)}#s(e){clearTimeout(this.#n),e?this.#n=setTimeout(()=>this.shown=!0,e):this.shown=!0}#c=()=>{clearTimeout(this.#n),this.shown=!1};#l=e=>{e.pointerType!==`touch`&&!this.shown&&this.#s(this.#o())};#u=e=>{e.target.matches(`:focus-visible`)&&this.#s(0)};#d=e=>{e.composedPath().includes(this.#r??this.#e)||this.#c()};#f=e=>{let t=e.target.assignedElements()[0];this.#m(this.#t,!1),this.#t=t,this.#m(t,!0)};#p=e=>{this.#m(this.#t,!1);let t=e.target.assignedElements()[0];this.#r=t,t?(t.id||=`pl-tooltip-${++b}`,t.hasAttribute(`role`)||t.setAttribute(`role`,`tooltip`),this.#e.remove()):this.isConnected&&this.append(this.#e),this.#m(this.#t,!0)};#m(e,t){if(!e)return;let n=new Set(e.getAttribute(`aria-describedby`)?.split(/\s+/));n.delete(``),n.delete(this.#i),t&&n.add(this.#i=(this.#r??this.#e).id),n.size?e.setAttribute(`aria-describedby`,[...n].join(` `)):e.removeAttribute(`aria-describedby`)}connectedCallback(){super.connectedCallback(),this.#r||this.append(this.#e)}disconnectedCallback(){super.disconnectedCallback(),this.#e.remove(),this.#c()}willUpdate(e){e.has(`text`)&&(this.#e.textContent=this.text)}updated(e){e.has(`shown`)?this.shown?this.#a.show():this.#a.hide():(e.has(`placement`)||e.has(`align`))&&this.shown&&this.#a.place()}render(){return a`<slot @slotchange=${this.#f}></slot>
      <div part="bubble" popover="manual">
        <div part="face">
          <slot name="tip"></slot>
          <slot name="content" @slotchange=${this.#p}></slot>
        </div>
      </div>`}},customElements.define(`pl-tooltip`,x)})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{n(),o(),p(),S(),_(),t(),{expect:C,userEvent:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E={title:`Dialogs/Tooltip`,component:`pl-tooltip`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},D=e=>a`<div
    style="display:grid;justify-items:center;padding:calc(var(--pl-spacing) * 20) var(--pl-space-10)"
  >
    ${e}
  </div>`,O=(e=`bottom`,t=`tip`)=>a`<pl-tooltip id=${t} text="Add a new item" placement=${e}>
    <pl-button>Add</pl-button>
  </pl-tooltip>`,k={...g({placement:[`bottom`,`top`,`start`,`end`]}),render:({placement:e})=>D(O(e))},A={render:()=>D(O())},j=async({canvasElement:e})=>{let t=e.querySelector(`pl-tooltip`);await t.updateComplete,await w.tab(),await T(()=>C(t.shadowRoot.querySelector(`[part=bubble]`).matches(`:popover-open`)).toBe(!0))},M={render:()=>D(O()),play:j},N={play:async({canvasElement:e})=>{for(let t of e.querySelectorAll(`pl-tooltip`))await t.updateComplete,t.shown=!0},render:()=>D(a`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 30) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        ${[`top`,`bottom`,`start`,`end`].map(e=>O(e,e))}
      </div>`)},P={render:()=>D(a`<pl-tooltip id="rich">
        <pl-button>Shortcuts</pl-button>
        <div slot="content">
          <dl
            style="display:grid;grid-template-columns:auto auto;gap:var(--pl-space-0-5) var(--pl-space-3);margin:0"
          >
            <dt>Copy</dt>
            <dd style="margin:0">Cmd C</dd>
            <dt>Paste</dt>
            <dd style="margin:0">Cmd V</dd>
          </dl>
        </div>
      </pl-tooltip>`),play:j},F={render:()=>D(a`<pl-tooltip
        id="long"
        text="Adds a new item to the end of the list, copying the settings of the item that is selected now, and keeps the list in its current order."
      >
        <pl-button>Add</pl-button>
      </pl-tooltip>`),play:j},I={play:async({canvasElement:e})=>{for(let t of e.querySelectorAll(`pl-tooltip`))await t.updateComplete,t.shown=!0},render:()=>D(a`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 30) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        ${[`center`,`start`,`end`].map(e=>a`<pl-tooltip id=${e} text="Add a new item" align=${e}>
              <pl-button style="inline-size:calc(var(--pl-spacing) * 60)"
                >Add</pl-button
              >
            </pl-tooltip>`)}
      </div>`)},L={render:()=>D(a`<pl-tooltip id="start" text="Add a new item" align="start">
        <pl-button style="inline-size:calc(var(--pl-spacing) * 60)"
          >Add</pl-button
        >
      </pl-tooltip>`),play:j,globals:{dir:`rtl`}},R={render:()=>D(O(`start`)),play:j,globals:{dir:`rtl`}},z={render:()=>D(O()),play:j,globals:{material:`glass`,theme:`dark`,contrast:`more`}},B=[`Playground`,`Default`,`Open`,`Placements`,`Rich`,`LongText`,`Align`,`AlignRtl`,`Rtl`,`Glass`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...playground({ placement: ["bottom", "top", "start", "end"] }),
  render: ({ placement }) => stage(tip(placement)),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => stage(tip()),
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => stage(tip()),
  play: showByFocus,
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    for (const el of canvasElement.querySelectorAll<PlTooltip>("pl-tooltip")) {
      await el.updateComplete;
      el.shown = true;
    }
  },
  render: () =>
    stage(
      html\`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 30) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        \${(["top", "bottom", "start", "end"] as const).map((placement) =>
          tip(placement, placement),
        )}
      </div>\`,
    ),
}`,...N.parameters?.docs?.source},description:{story:`One tooltip per side, all showing.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () =>
    stage(
      html\`<pl-tooltip id="rich">
        <pl-button>Shortcuts</pl-button>
        <div slot="content">
          <dl
            style="display:grid;grid-template-columns:auto auto;gap:var(--pl-space-0-5) var(--pl-space-3);margin:0"
          >
            <dt>Copy</dt>
            <dd style="margin:0">Cmd C</dd>
            <dt>Paste</dt>
            <dd style="margin:0">Cmd V</dd>
          </dl>
        </div>
      </pl-tooltip>\`,
    ),
  play: showByFocus,
}`,...P.parameters?.docs?.source},description:{story:"Rich, non-interactive content in the `content` slot, in place of `text`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () =>
    stage(
      html\`<pl-tooltip
        id="long"
        text="Adds a new item to the end of the list, copying the settings of the item that is selected now, and keeps the list in its current order."
      >
        <pl-button>Add</pl-button>
      </pl-tooltip>\`,
    ),
  play: showByFocus,
}`,...F.parameters?.docs?.source},description:{story:"A long text wraps at `--pl-tooltip-max-inline-size` instead of running on in one line.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    for (const el of canvasElement.querySelectorAll<PlTooltip>("pl-tooltip")) {
      await el.updateComplete;
      el.shown = true;
    }
  },
  render: () =>
    stage(
      html\`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 30) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        \${(["center", "start", "end"] as const).map(
          (align) =>
            html\`<pl-tooltip id=\${align} text="Add a new item" align=\${align}>
              <pl-button style="inline-size:calc(var(--pl-spacing) * 60)"
                >Add</pl-button
              >
            </pl-tooltip>\`,
        )}
      </div>\`,
    ),
}`,...I.parameters?.docs?.source},description:{story:`The bubble lines up with the start or end edge of a wide target instead of its middle.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () =>
    stage(
      html\`<pl-tooltip id="start" text="Add a new item" align="start">
        <pl-button style="inline-size:calc(var(--pl-spacing) * 60)"
          >Add</pl-button
        >
      </pl-tooltip>\`,
    ),
  play: showByFocus,
  globals: { dir: "rtl" },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => stage(tip("start")),
  play: showByFocus,
  globals: { dir: "rtl" },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => stage(tip()),
  play: showByFocus,
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...z.parameters?.docs?.source}}}})))()}V();export{I as Align,L as AlignRtl,A as Default,z as Glass,F as LongText,M as Open,N as Placements,k as Playground,P as Rich,R as Rtl,B as __namedExportsOrder,E as default};