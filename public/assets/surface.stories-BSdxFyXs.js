import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";var s;function c(){return(c=e((()=>{o(),s=r`:host{box-sizing:border-box;background:var(--pl-color-surface-content);min-inline-size:0;color:var(--pl-color-foreground);border:1px solid var(--pl-color-frame);border-radius:var(--pl-radius-control);overflow-wrap:anywhere;display:block}:host([raised]){background:var(--pl-material-panel);backdrop-filter:var(--pl-material-panel-filter);box-shadow:var(--pl-material-edge), var(--pl-elevation-panel)}@media (forced-colors:active){:host{border-color:canvastext}}:host([hidden]){display:none}`})))()}var l;function u(){return(u=e((()=>{o(),c(),l=class extends i{static styles=s;static properties={raised:{type:Boolean,reflect:!0}};constructor(){super(),this.raised=!1}render(){return a`<slot></slot>`}},customElements.define(`pl-surface`,l)})))()}var d,f,p,m,h;function g(){return(g=e((()=>{n(),o(),u(),t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Containers/Surface`,component:`pl-surface`,tags:[`autodocs`]},p={render:()=>a`<pl-surface style="padding:var(--pl-space-4)"
      >Review the draft before sending.</pl-surface
    >`,play:async({canvasElement:e})=>{let t=e.querySelector(`pl-surface`);await d(t).toHaveTextContent(`Review the draft`),await d(t).not.toHaveAttribute(`raised`)}},m={globals:{material:`glass`},render:()=>a`<pl-surface raised style="padding:var(--pl-space-4)"
      >Saved to drafts</pl-surface
    >`},h=[`Default`,`Glass`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-surface style="padding:var(--pl-space-4)"
      >Review the draft before sending.</pl-surface
    >\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector("pl-surface")!;
    await expect(el).toHaveTextContent("Review the draft");
    await expect(el).not.toHaveAttribute("raised");
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: { material: "glass" },
  render: () =>
    html\`<pl-surface raised style="padding:var(--pl-space-4)"
      >Saved to drafts</pl-surface
    >\`,
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Default,m as Glass,h as __namedExportsOrder,f as default};