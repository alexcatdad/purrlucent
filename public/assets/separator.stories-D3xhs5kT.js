import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./under-glass-omdZExaG.js";import{n as l,t as u}from"./playground-Dyv60RE3.js";var d;function f(){return(f=e((()=>{o(),d=r`:host{box-sizing:border-box;border-block-start:1px solid var(--pl-color-border);block-size:0;inline-size:100%;display:block}:host([hidden]){display:none}:host([orientation=vertical]){block-size:auto;inline-size:0;min-block-size:var(--pl-space-4);border-block-start:0;border-inline-start:1px solid var(--pl-color-border);vertical-align:middle;align-self:stretch;display:inline-block}@media (forced-colors:active){:host{border-color:canvastext}}`})))()}var p;function m(){return(m=e((()=>{o(),f(),p=class extends i{static styles=d;static properties={orientation:{reflect:!0},semantic:{type:Boolean,reflect:!0}};constructor(){super(),this.orientation=`horizontal`,this.semantic=!1}updated(){this.semantic?(this.setAttribute(`role`,`separator`),this.setAttribute(`aria-orientation`,this.orientation===`vertical`?`vertical`:`horizontal`)):(this.setAttribute(`role`,`none`),this.removeAttribute(`aria-orientation`))}},customElements.define(`pl-separator`,p)})))()}var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),o(),m(),c(),u(),t(),{expect:h}=__STORYBOOK_MODULE_TEST__,g={title:`Containers/Separator`,component:`pl-separator`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},_=`padding:var(--pl-space-4);inline-size:20rem`,v={...l({orientation:[`horizontal`,`vertical`]}),render:({orientation:e})=>a`<div
      style="display:flex;flex-direction:${e===`vertical`?`row`:`column`};gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <span>Account</span
      ><pl-separator orientation=${e}></pl-separator
      ><span>Notifications</span>
    </div>`},y={render:()=>a`<div style=${_}>
      <p>Account</p>
      <pl-separator id="rule"></pl-separator>
      <p>Notifications</p>
    </div>`},b={render:()=>a`<div
      style="display:flex;align-items:center;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <span>Docs</span>
      <pl-separator id="rule" orientation="vertical"></pl-separator>
      <span>Blog</span>
      <pl-separator orientation="vertical"></pl-separator>
      <span>Source</span>
    </div>`},x={render:()=>a`<div style=${_}>
      <p>Account</p>
      <pl-separator id="rule" semantic></pl-separator>
      <p>Notifications</p>
    </div>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#rule`);await t.updateComplete,h(t.getAttribute(`role`)).toBe(`separator`),h(t.getAttribute(`aria-orientation`)).toBe(`horizontal`)}},S={render:()=>a`<div
      dir="rtl"
      style="display:flex;align-items:center;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <span>Docs</span>
      <pl-separator id="rule" orientation="vertical"></pl-separator>
      <span>Blog</span>
    </div>`},C={render:()=>s(a`<div style=${_}>
        <p>Account</p>
        <pl-separator></pl-separator>
        <p>Notifications</p>
      </div>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},w=[`Playground`,`Default`,`Vertical`,`Semantic`,`Rtl`,`Glass`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...playground({ orientation: ["horizontal", "vertical"] }),
  render: ({ orientation }) =>
    html\`<div
      style="display:flex;flex-direction:\${orientation === "vertical" ? "row" : "column"};gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <span>Account</span
      ><pl-separator orientation=\${orientation}></pl-separator
      ><span>Notifications</span>
    </div>\`,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${box}>
      <p>Account</p>
      <pl-separator id="rule"></pl-separator>
      <p>Notifications</p>
    </div>\`,
}`,...y.parameters?.docs?.source},description:{story:`Decoration by default: assistive technology skips it.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      style="display:flex;align-items:center;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <span>Docs</span>
      <pl-separator id="rule" orientation="vertical"></pl-separator>
      <span>Blog</span>
      <pl-separator orientation="vertical"></pl-separator>
      <span>Source</span>
    </div>\`,
}`,...b.parameters?.docs?.source},description:{story:`A vertical rule fills the height of the row it sits in.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${box}>
      <p>Account</p>
      <pl-separator id="rule" semantic></pl-separator>
      <p>Notifications</p>
    </div>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlSeparator>("#rule")!;
    await el.updateComplete;
    expect(el.getAttribute("role")).toBe("separator");
    expect(el.getAttribute("aria-orientation")).toBe("horizontal");
  },
}`,...x.parameters?.docs?.source},description:{story:"With `semantic` it is a separator that a screen reader announces.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      dir="rtl"
      style="display:flex;align-items:center;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <span>Docs</span>
      <pl-separator id="rule" orientation="vertical"></pl-separator>
      <span>Blog</span>
    </div>\`,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      html\`<div style=\${box}>
        <p>Account</p>
        <pl-separator></pl-separator>
        <p>Notifications</p>
      </div>\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...C.parameters?.docs?.source}}}})))()}T();export{y as Default,C as Glass,v as Playground,S as Rtl,x as Semantic,b as Vertical,w as __namedExportsOrder,g as default};