import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s}from"./lit-DkQ7ggbD.js";import{n as c,r as l}from"./locale-CKvC9sI2.js";var u;function d(){return(d=e((()=>{s(),u=r`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]){display:none}[part=list]{gap:var(--pl-space-2) var(--pl-space-4);flex-wrap:wrap;margin:0;padding:0;list-style:none;display:flex}[part=step]{align-items:center;gap:var(--pl-gap-icon);min-inline-size:0;color:var(--pl-color-muted-foreground);overflow-wrap:anywhere;display:flex}[part=number]{min-inline-size:var(--pl-space-6);min-block-size:var(--pl-space-6);border-radius:var(--pl-radius-full);background:var(--pl-color-muted-2);font-variant-numeric:tabular-nums;flex:none;place-items:center;display:grid}[aria-current=step]{color:var(--pl-color-foreground);font-weight:var(--pl-weight-bold)}[aria-current=step] [part=number]{background:var(--pl-color-selected);color:var(--pl-color-selected-foreground)}@media (forced-colors:active){[part=number]{outline:var(--pl-ring-offset) solid GrayText;outline-offset:calc(-1 * var(--pl-ring-offset))}[aria-current=step] [part=number]{color:canvastext;outline-color:highlight}}`})))()}var f;function p(){return(p=e((()=>{s(),c(),d(),f=class extends a{static styles=u;static properties={steps:{type:Array},currentStep:{type:Number,attribute:`current-step`,useDefault:!0},label:{}};constructor(){super(),this.steps=[],this.currentStep=1,this.label=``}render(){if(!Array.isArray(this.steps)||!this.steps.length)return i;let e=new Intl.NumberFormat(l(this));return o`<ol part="list" role="list" aria-label=${this.label||i}>
      ${this.steps.map((t,n)=>o`<li
            part="step"
            aria-current=${n+1===this.currentStep?`step`:i}
          >
            <span part="number" aria-hidden="true"
              >${e.format(n+1)}</span
            >
            <span>${t}</span>
          </li>`)}
    </ol>`}},customElements.define(`pl-step-indicator`,f)})))()}var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),s(),p(),t(),{expect:m}=__STORYBOOK_MODULE_TEST__,h={title:`Navigation/Step Indicator`,component:`pl-step-indicator`,tags:[`autodocs`]},g=[`Account details`,`Workspace`,`Review`],_=(e,t=g)=>o`<pl-step-indicator
    label="Account setup"
    .steps=${t}
    current-step=${e}
  ></pl-step-indicator>`,v={render:()=>_(2),play:async({canvasElement:e})=>{let t=e.querySelector(`pl-step-indicator`),n=t.shadowRoot?.querySelector(`ol`),r=n?.querySelectorAll(`li`);await m(n).toHaveAccessibleName(`Account setup`),await m(r).toHaveLength(3),await m(r?.[1]).toHaveAttribute(`aria-current`,`step`),t.currentStep=3,await t.updateComplete,await m(r?.[1]).not.toHaveAttribute(`aria-current`),await m(r?.[2]).toHaveAttribute(`aria-current`,`step`),t.removeAttribute(`current-step`),await t.updateComplete,await m(t.currentStep).toBe(1),await m(r?.[0]).toHaveAttribute(`aria-current`,`step`),await m(r?.[2]).not.toHaveAttribute(`aria-current`)}},y={render:()=>_(2,[`تفاصيل الحساب`,`مساحة العمل`,`المراجعة`]),globals:{dir:`rtl`}},b={render:()=>_(1,[])},x=[`Default`,`Rtl`,`Empty`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => indicator(2),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector("pl-step-indicator")!;
    const list = component.shadowRoot?.querySelector("ol");
    const items = list?.querySelectorAll("li");
    await expect(list).toHaveAccessibleName("Account setup");
    await expect(items).toHaveLength(3);
    await expect(items?.[1]).toHaveAttribute("aria-current", "step");

    component.currentStep = 3;
    await component.updateComplete;
    await expect(items?.[1]).not.toHaveAttribute("aria-current");
    await expect(items?.[2]).toHaveAttribute("aria-current", "step");

    component.removeAttribute("current-step");
    await component.updateComplete;
    await expect(component.currentStep).toBe(1);
    await expect(items?.[0]).toHaveAttribute("aria-current", "step");
    await expect(items?.[2]).not.toHaveAttribute("aria-current");
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => indicator(2, ["تفاصيل الحساب", "مساحة العمل", "المراجعة"]),
  globals: { dir: "rtl" },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => indicator(1, []),
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Default,b as Empty,y as Rtl,x as __namedExportsOrder,h as default};