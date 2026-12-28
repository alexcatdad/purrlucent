import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./under-glass-omdZExaG.js";import{n as l,t as u}from"./playground-Dyv60RE3.js";var d;function f(){return(f=e((()=>{o(),d=r`:host{--_h:calc(var(--pl-spacing) * 2.5);--_d:1;--_p:0;--_fill:var(--pl-color-selected);inline-size:100%;block-size:var(--_h);border-radius:var(--pl-radius-full);background-color:var(--pl-color-track);display:block;overflow:hidden}:host([hidden]){display:none}:host(:dir(rtl)){--_d:-1}:host([tone=success]){--_fill:var(--pl-color-success-text)}:host([tone=warning]){--_fill:var(--pl-color-warning-text)}:host([tone=destructive]){--_fill:var(--pl-color-destructive-text)}[part=fill]{block-size:100%;inline-size:calc(var(--_p) * 100%);min-inline-size:calc(var(--_h) * min(1, var(--_p) * 100));border-radius:var(--pl-radius-full);background-color:var(--_fill);transition:inline-size var(--pl-duration) var(--pl-ease-out);display:block}:host(:state(indeterminate)) [part=fill]{background-color:#0000;background-image:linear-gradient(to right, transparent 5%, var(--_fill));inline-size:60%;scale:var(--_d) 1;animation:pl-progress-slide calc(var(--pl-duration-slow) * 5.7) linear infinite;margin-inline-start:20%}@keyframes pl-progress-slide{0%{translate:calc(var(--_d) * -133.4%)}to{translate:calc(var(--_d) * 133.4%)}}@media (forced-colors:active){:host{forced-color-adjust:none;background:canvas;border:1px solid buttontext}[part=fill]{background:highlight;transition:none}:host(:state(indeterminate)) [part=fill]{background-color:highlight;background-image:none}}`})))()}var p;function m(){return(m=e((()=>{o(),f(),p=class extends i{static styles=d;static properties={value:{type:Number},max:{type:Number},label:{},tone:{reflect:!0}};#e=this.attachInternals();constructor(){super(),this.max=100,this.label=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`progressbar`)}updated(e){let t=this.max>0?this.max:100,n=typeof this.value==`number`&&!Number.isNaN(this.value),r=n?Math.min(t,Math.max(0,this.value)):0;this.setAttribute(`aria-valuemin`,`0`),this.setAttribute(`aria-valuemax`,String(t)),n?this.setAttribute(`aria-valuenow`,String(r)):this.removeAttribute(`aria-valuenow`),this.label?this.setAttribute(`aria-label`,this.label):e.get(`label`)&&this.removeAttribute(`aria-label`),this.style.setProperty(`--_p`,String(r/t)),n?this.#e.states.delete(`indeterminate`):this.#e.states.add(`indeterminate`)}render(){return a`<span part="fill"></span>`}},customElements.define(`pl-progress`,p)})))()}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),o(),m(),c(),u(),t(),{expect:h}=__STORYBOOK_MODULE_TEST__,g={title:`Feedback/Progress`,component:`pl-progress`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},_=e=>a`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,v={...l({label:`Upload`,value:[50,0,25,75,100]}),render:({label:e,value:t})=>a`<pl-progress label=${e} value=${t}></pl-progress>`},y={render:()=>a`<pl-progress id="progress" label="Upload" value="50"></pl-progress>`},b={render:()=>_([0,25,50,75,100].map(e=>a`<pl-progress
            label="Upload ${e}%"
            value=${e}
          ></pl-progress>`))},x={render:()=>_([a`<pl-progress label="Downloading, 60%" value="60"></pl-progress>`,a`<pl-progress
        id="success"
        label="Archived"
        tone="success"
        value="100"
      ></pl-progress>`,a`<pl-progress
        label="Behind, 30%"
        tone="warning"
        value="30"
      ></pl-progress>`,a`<pl-progress
        label="Failed at 45%"
        tone="destructive"
        value="45"
      ></pl-progress>`])},S={render:()=>a`<pl-progress label="Preparing"></pl-progress>`},C={render:()=>a`<pl-progress
      id="progress"
      label="Files"
      max="8"
      value="2"
    ></pl-progress>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#progress`);await t.updateComplete,h(t.getAttribute(`aria-valuemax`)).toBe(`8`),h(t.getAttribute(`aria-valuenow`)).toBe(`2`),t.value=4,await t.updateComplete,h(t.style.getPropertyValue(`--_p`)).toBe(`0.5`),t.value=void 0,await t.updateComplete,h(t.hasAttribute(`aria-valuenow`)).toBe(!1)}},w={render:()=>_([a`<pl-progress label="Upload" value="25"></pl-progress>`,a`<pl-progress label="Preparing"></pl-progress>`]),globals:{dir:`rtl`}},T={render:()=>s(_([a`<pl-progress label="Upload" value="50"></pl-progress>`,a`<pl-progress label="Preparing"></pl-progress>`])),globals:{material:`glass`,theme:`dark`,contrast:`more`}},E=[`Playground`,`Default`,`Determinate`,`Tones`,`Indeterminate`,`Updates`,`Rtl`,`Glass`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Upload", value: [50, 0, 25, 75, 100] }),
  render: ({ label, value }) =>
    html\`<pl-progress label=\${label} value=\${value}></pl-progress>\`,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-progress id="progress" label="Upload" value="50"></pl-progress>\`,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      [0, 25, 50, 75, 100].map(
        (value) =>
          html\`<pl-progress
            label="Upload \${value}%"
            value=\${value}
          ></pl-progress>\`,
      ),
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-progress label="Downloading, 60%" value="60"></pl-progress>\`,
      html\`<pl-progress
        id="success"
        label="Archived"
        tone="success"
        value="100"
      ></pl-progress>\`,
      html\`<pl-progress
        label="Behind, 30%"
        tone="warning"
        value="30"
      ></pl-progress>\`,
      html\`<pl-progress
        label="Failed at 45%"
        tone="destructive"
        value="45"
      ></pl-progress>\`,
    ]),
}`,...x.parameters?.docs?.source},description:{story:`A tone colors the fill; the label still says the state.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-progress label="Preparing"></pl-progress>\`,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-progress
      id="progress"
      label="Files"
      max="8"
      value="2"
    ></pl-progress>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlProgress>("#progress")!;
    await el.updateComplete;
    expect(el.getAttribute("aria-valuemax")).toBe("8");
    expect(el.getAttribute("aria-valuenow")).toBe("2");
    el.value = 4;
    await el.updateComplete;
    expect(el.style.getPropertyValue("--_p")).toBe("0.5");
    el.value = undefined;
    await el.updateComplete;
    expect(el.hasAttribute("aria-valuenow")).toBe(false);
  },
}`,...C.parameters?.docs?.source},description:{story:`A custom max scales the value; changing the value updates the bar.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-progress label="Upload" value="25"></pl-progress>\`,
      html\`<pl-progress label="Preparing"></pl-progress>\`,
    ]),
  globals: { dir: "rtl" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      column([
        html\`<pl-progress label="Upload" value="50"></pl-progress>\`,
        html\`<pl-progress label="Preparing"></pl-progress>\`,
      ]),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...T.parameters?.docs?.source}}}})))()}D();export{y as Default,b as Determinate,T as Glass,S as Indeterminate,v as Playground,w as Rtl,x as Tones,C as Updates,E as __namedExportsOrder,g as default};