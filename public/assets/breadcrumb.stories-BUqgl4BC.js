import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s,u as c}from"./lit-DkQ7ggbD.js";import{n as l,t as u}from"./lens-CK59bb23.js";import{i as d,n as f}from"./locale-CKvC9sI2.js";import{r as p,t as m}from"./if-defined-BqYPVYvs.js";import{n as h,t as g}from"./playground-Dyv60RE3.js";var _,v;function y(){return(y=e((()=>{s(),_=r`:host{background:var(--pl-material-capsule-strong);min-inline-size:0;backdrop-filter:var(--pl-lens,) var(--pl-material-bar-filter);box-shadow:var(--pl-material-edge);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]){display:none}[part=list]{flex-wrap:nowrap;align-items:center;min-inline-size:0;margin:0;padding:0;list-style:none;display:flex}`,v=r`:host{--_pad:calc((var(--pl-size-hit-min) - var(--pl-leading-normal)) / 2);min-inline-size:0;color:var(--pl-color-muted-foreground);flex:0 auto;align-items:center;display:flex}:host([hidden]){display:none}:host(:first-child){flex-shrink:0}[part=link]{min-inline-size:0;padding:var(--_pad) var(--pl-space-1-5);border-radius:var(--pl-radius-control);color:inherit;text-overflow:ellipsis;white-space:nowrap;transition:color var(--pl-duration-fast) var(--pl-ease-out), background-color var(--pl-duration-fast) var(--pl-ease-out);text-decoration:none;display:block;overflow:hidden}a[part=link]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}@media (hover:hover){a[part=link]:hover{background-color:var(--pl-color-muted-3);color:var(--pl-color-foreground)}}a[part=link]:active{background-color:var(--pl-color-muted-pressed);color:var(--pl-color-foreground)}:host([current]){color:var(--pl-color-foreground)}:host([current]) [part=link]{font-weight:var(--pl-weight-semibold)}[part=separator]{inline-size:var(--pl-icon-sm);block-size:var(--pl-icon-sm);color:var(--pl-color-muted-foreground);flex:none}:host(:dir(rtl)) [part=separator]{transform:scaleX(-1)}:host([current]) [part=separator]{display:none}@media (forced-colors:active){[part=link]{transition:none}a[part=link]{color:linktext}a[part=link][aria-current=page],span[part=link]{color:canvastext}a[part=link]:hover,a[part=link]:active{color:highlight;background-color:#0000}a[part=link]:focus-visible{outline-color:highlight}[part=separator]{color:graytext}}`})))()}var b,x,S;function C(){return(C=e((()=>{l(),s(),m(),y(),f(),b=c`<svg part="separator" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6 6.5-6 6.5" /></svg>`,x=class extends a{static styles=v;static properties={href:{type:String},target:{type:String},rel:{type:String},current:{type:Boolean,reflect:!0},_full:{state:!0}};#e=new ResizeObserver(()=>this.#t());constructor(){super(),this.current=!1}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`listitem`),this.#e.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.#e.disconnect()}#t(){let e=this.renderRoot.querySelector(`[part="link"]`);this._full=e&&e.scrollWidth>e.clientWidth?this.textContent.trim():void 0}updated(e){e.size&&this.#t()}render(){let e=this.current?`page`:void 0,t=o`<slot @slotchange=${()=>this.#t()}></slot>`;return o`${this.href?o`<a
            part="link"
            href=${this.href}
            target=${p(this.target)}
            rel=${p(this.rel)}
            title=${p(this._full)}
            aria-current=${p(e)}
            >${t}</a
          >`:o`<span
            part="link"
            title=${p(this._full)}
            aria-current=${p(e)}
            >${t}</span
          >`}${this.current?i:b}`}},customElements.define(`pl-breadcrumb-item`,x),S=class extends a{static styles=_;static properties={label:{type:String}};constructor(){super(),new u(this),this.label=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`navigation`)}willUpdate(){this.setAttribute(`aria-label`,this.label||d(this).breadcrumb)}#e(e){let t=e.target.assignedElements({flatten:!0}).filter(e=>e instanceof x);t.forEach((e,n)=>e.current=n===t.length-1)}render(){return o`<ol part="list" role="list">
      <slot @slotchange=${this.#e}></slot>
    </ol>`}},customElements.define(`pl-breadcrumb`,S)})))()}var w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),s(),C(),g(),t(),{expect:w}=__STORYBOOK_MODULE_TEST__,T={title:`Navigation/Breadcrumb`,component:`pl-breadcrumb`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},E=e=>o`<div style="padding:var(--pl-space-4);max-inline-size:32rem">
    ${e}
  </div>`,D={...h({currentPage:`Quarterly review`}),render:({currentPage:e})=>E(o`<pl-breadcrumb
        ><pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item
        ><pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item
        ><pl-breadcrumb-item>${e}</pl-breadcrumb-item></pl-breadcrumb
      >`)},O={render:()=>E(o`<pl-breadcrumb>
        <pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#reports">Reports</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#q3">Quarterly review</pl-breadcrumb-item>
      </pl-breadcrumb>`),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`pl-breadcrumb-item`);await Promise.all([...t].map(e=>e.updateComplete));let n=t[t.length-1];w(n.shadowRoot.querySelector(`[part="link"]`).getAttribute(`aria-current`)).toBe(`page`)}},k={render:()=>E(o`<pl-breadcrumb label="Location">
        <pl-breadcrumb-item>Library</pl-breadcrumb-item>
        <pl-breadcrumb-item>Archive</pl-breadcrumb-item>
      </pl-breadcrumb>`)},A={render:()=>o`<div style="padding:var(--pl-space-4);inline-size:22rem">
      <pl-breadcrumb>
        <pl-breadcrumb-item href="#a">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#b"
          >Customer research and interviews</pl-breadcrumb-item
        >
        <pl-breadcrumb-item href="#c"
          >Synthesis of findings across regions</pl-breadcrumb-item
        >
        <pl-breadcrumb-item href="#d"
          >Recommendations for the next planning cycle</pl-breadcrumb-item
        >
      </pl-breadcrumb>
    </div>`},j={render:()=>E(o`<pl-breadcrumb>
        <pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#reports">Reports</pl-breadcrumb-item>
      </pl-breadcrumb>`),globals:{dir:`rtl`}},M={render:()=>E(o`<pl-breadcrumb>
        <pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#reports">Reports</pl-breadcrumb-item>
      </pl-breadcrumb>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},N=[`Playground`,`Default`,`TextSteps`,`LongTrail`,`Rtl`,`Glass`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...playground({ currentPage: "Quarterly review" }),
  render: ({ currentPage }) =>
    body(
      html\`<pl-breadcrumb
        ><pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item
        ><pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item
        ><pl-breadcrumb-item>\${currentPage}</pl-breadcrumb-item></pl-breadcrumb
      >\`,
    ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    body(
      html\`<pl-breadcrumb>
        <pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#reports">Reports</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#q3">Quarterly review</pl-breadcrumb-item>
      </pl-breadcrumb>\`,
    ),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll("pl-breadcrumb-item");
    await Promise.all([...items].map((item) => item.updateComplete));
    const last = items[items.length - 1]!;
    expect(
      last
        .shadowRoot!.querySelector('[part="link"]')!
        .getAttribute("aria-current"),
    ).toBe("page");
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    body(
      html\`<pl-breadcrumb label="Location">
        <pl-breadcrumb-item>Library</pl-breadcrumb-item>
        <pl-breadcrumb-item>Archive</pl-breadcrumb-item>
      </pl-breadcrumb>\`,
    ),
}`,...k.parameters?.docs?.source},description:{story:"A step with no `href` is text; a single step is the current page.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style="padding:var(--pl-space-4);inline-size:22rem">
      <pl-breadcrumb>
        <pl-breadcrumb-item href="#a">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#b"
          >Customer research and interviews</pl-breadcrumb-item
        >
        <pl-breadcrumb-item href="#c"
          >Synthesis of findings across regions</pl-breadcrumb-item
        >
        <pl-breadcrumb-item href="#d"
          >Recommendations for the next planning cycle</pl-breadcrumb-item
        >
      </pl-breadcrumb>
    </div>\`,
}`,...A.parameters?.docs?.source},description:{story:`Names shrink to an ellipsis; each offers its full text as the title.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () =>
    body(
      html\`<pl-breadcrumb>
        <pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#reports">Reports</pl-breadcrumb-item>
      </pl-breadcrumb>\`,
    ),
  globals: { dir: "rtl" },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () =>
    body(
      html\`<pl-breadcrumb>
        <pl-breadcrumb-item href="#home">Home</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#docs">Documents</pl-breadcrumb-item>
        <pl-breadcrumb-item href="#reports">Reports</pl-breadcrumb-item>
      </pl-breadcrumb>\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...M.parameters?.docs?.source}}}})))()}P();export{O as Default,M as Glass,A as LongTrail,D as Playground,j as Rtl,k as TextSteps,N as __namedExportsOrder,T as default};