import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s}from"./lit-DkQ7ggbD.js";import{n as c}from"./button-CwBVBUmn.js";import{t as l}from"./item-F5k3p4Fn.js";var u,d;function f(){return(f=e((()=>{s(),u=r`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]),::slotted(pl-item[hidden]){display:none}[part=list]{margin:0;padding:0;list-style:none}`,d=[u,r`[part=heading]{padding:var(--pl-space-3) var(--pl-space-4) var(--pl-space-1);font-weight:var(--pl-weight-bold);overflow-wrap:anywhere}`]})))()}var p,m,h;function g(){return(g=e((()=>{s(),l(),f(),p=class e{static#e=new WeakMap;#t=new Set;sync=t=>{let n=new Set(t.target.assignedElements().filter(e=>e.localName===`pl-item`));for(let t of this.#t)n.has(t)||e.#e.get(t)!==this||(t.getAttribute(`role`)===`listitem`&&t.removeAttribute(`role`),e.#e.delete(t));for(let t of n){let n=t.getAttribute(`role`);(n===null||n===`listitem`&&e.#e.has(t))&&(n===null&&t.setAttribute(`role`,`listitem`),e.#e.set(t,this))}this.#t=n}},m=class extends a{static styles=d;static properties={heading:{},level:{type:Number,useDefault:!0}};#e=new p;constructor(){super(),this.heading=``,this.level=3}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`)}render(){let e=Number.isFinite(this.level)?Math.min(6,Math.max(1,Math.round(this.level))):3;return o`
      ${this.heading?o`<div
              id="heading"
              part="heading"
              role="heading"
              aria-level=${e}
            >
              ${this.heading}
            </div>`:i}
      <ul
        part="list"
        role="list"
        aria-labelledby=${this.heading?`heading`:i}
      >
        <slot @slotchange=${this.#e.sync}></slot>
      </ul>
    `}},h=class extends a{static styles=u;static properties={label:{}};#e=new p;constructor(){super(),this.label=``}render(){return o`
      <ul part="list" role="list" aria-label=${this.label||i}>
        <slot @slotchange=${this.#e.sync}></slot>
      </ul>
    `}},customElements.define(`pl-list`,h),customElements.define(`pl-list-group`,m)})))()}var _,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),s(),c(),g(),t(),{expect:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y={title:`Cards & Lists/List`,component:`pl-list`,tags:[`autodocs`]},b={render:()=>o`
    <pl-list label="Documents">
      <pl-item href="#budget">
        <span slot="title">Budget</span>
        <span slot="description">Updated today</span>
        <pl-button slot="actions">Share budget</pl-button>
      </pl-item>
      <pl-item href="#roadmap">
        <span slot="title">Roadmap</span>
        <span slot="description">Updated yesterday</span>
      </pl-item>
    </pl-list>
  `},x={render:()=>o`
    <pl-list label="Files">
      <pl-list-group heading="Recent" level="2">
        <pl-item href="#budget"><span slot="title">Budget</span></pl-item>
        <pl-item href="#roadmap"><span slot="title">Roadmap</span></pl-item>
      </pl-list-group>
      <pl-list-group heading="Shared" level="2">
        <pl-item href="#notes"><span slot="title">Meeting notes</span></pl-item>
      </pl-list-group>
    </pl-list>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(`pl-list-group`);await t.updateComplete;let n=t.shadowRoot.querySelector(`[part="heading"]`),r=t.shadowRoot.querySelector(`[part="list"]`);await _(n).toHaveTextContent(`Recent`),await _(r).toHaveAccessibleName(`Recent`),await v(()=>{_(t.querySelectorAll(`pl-item[role="listitem"]`)).toHaveLength(2)})}},S={render:()=>o`
    <pl-list label="المستندات">
      <pl-list-group heading="الأخيرة" level="2">
        <pl-item href="#budget">
          <span slot="title">الميزانية</span>
          <span slot="description">تم التحديث اليوم</span>
          <pl-button slot="actions">مشاركة</pl-button>
        </pl-item>
      </pl-list-group>
    </pl-list>
  `,globals:{dir:`rtl`}},C=[`Default`,`Grouped`,`Rtl`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-list label="Documents">
      <pl-item href="#budget">
        <span slot="title">Budget</span>
        <span slot="description">Updated today</span>
        <pl-button slot="actions">Share budget</pl-button>
      </pl-item>
      <pl-item href="#roadmap">
        <span slot="title">Roadmap</span>
        <span slot="description">Updated yesterday</span>
      </pl-item>
    </pl-list>
  \`,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-list label="Files">
      <pl-list-group heading="Recent" level="2">
        <pl-item href="#budget"><span slot="title">Budget</span></pl-item>
        <pl-item href="#roadmap"><span slot="title">Roadmap</span></pl-item>
      </pl-list-group>
      <pl-list-group heading="Shared" level="2">
        <pl-item href="#notes"><span slot="title">Meeting notes</span></pl-item>
      </pl-list-group>
    </pl-list>
  \`,
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector("pl-list-group")!;
    await group.updateComplete;
    const heading = group.shadowRoot!.querySelector('[part="heading"]')!;
    const list = group.shadowRoot!.querySelector('[part="list"]')!;
    await expect(heading).toHaveTextContent("Recent");
    await expect(list).toHaveAccessibleName("Recent");
    await waitFor(() => {
      expect(group.querySelectorAll('pl-item[role="listitem"]')).toHaveLength(
        2,
      );
    });
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-list label="المستندات">
      <pl-list-group heading="الأخيرة" level="2">
        <pl-item href="#budget">
          <span slot="title">الميزانية</span>
          <span slot="description">تم التحديث اليوم</span>
          <pl-button slot="actions">مشاركة</pl-button>
        </pl-item>
      </pl-list-group>
    </pl-list>
  \`,
  globals: { dir: "rtl" },
}`,...S.parameters?.docs?.source}}}})))()}w();export{b as Default,x as Grouped,S as Rtl,C as __namedExportsOrder,y as default};