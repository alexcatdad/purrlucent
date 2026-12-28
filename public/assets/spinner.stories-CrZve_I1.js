import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./spinner-CRv1mkLS.js";import{n as o}from"./button-CwBVBUmn.js";import{n as s,t as c}from"./under-glass-omdZExaG.js";import{n as l,t as u}from"./playground-Dyv60RE3.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),o(),a(),c(),u(),t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Feedback/Spinner`,component:`pl-spinner`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,m={...l({label:`Loading`,size:[`md`,`sm`,`lg`]}),render:({label:e,size:t})=>r`<pl-spinner label=${e} size=${t}></pl-spinner>`},h={render:()=>r`<pl-spinner id="spinner" label="Loading"></pl-spinner>`},g={render:()=>p([`md`,`lg`,`xl`].map(e=>r`<pl-spinner size=${e} label="Loading ${e}"></pl-spinner>`))},_={render:()=>r`<div
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-spinner id="small" size="sm" label="Loading small"></pl-spinner>
      <pl-spinner id="medium" label="Loading medium"></pl-spinner>
      <pl-button id="control">Save</pl-button>
    </div>`},v={render:()=>r`<div
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      ${[0,25,50,75,100].map(e=>r`<pl-spinner
            label="Upload ${e}%"
            value=${e}
          ></pl-spinner>`)}
    </div>`},y={render:()=>r`<pl-spinner id="spinner" label="Loading"></pl-spinner>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#spinner`);await t.updateComplete,d(t.getAttribute(`role`)).toBe(`progressbar`),d(t.getAttribute(`aria-label`)).toBe(`Loading`),d(t.hasAttribute(`aria-valuenow`)).toBe(!1)}},b={render:()=>s(r`<pl-spinner label="Loading"></pl-spinner>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},x=[`Playground`,`Default`,`Sizes`,`Small`,`Determinate`,`Semantics`,`Glass`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Loading", size: ["md", "sm", "lg"] }),
  render: ({ label, size }) =>
    html\`<pl-spinner label=\${label} size=\${size}></pl-spinner>\`,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-spinner id="spinner" label="Loading"></pl-spinner>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-spinner size=\${size} label="Loading \${size}"></pl-spinner>\`,
      ),
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-spinner id="small" size="sm" label="Loading small"></pl-spinner>
      <pl-spinner id="medium" label="Loading medium"></pl-spinner>
      <pl-button id="control">Save</pl-button>
    </div>\`,
}`,..._.parameters?.docs?.source},description:{story:`The small size suits a line of text or a medium control.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      \${[0, 25, 50, 75, 100].map(
        (value) =>
          html\`<pl-spinner
            label="Upload \${value}%"
            value=\${value}
          ></pl-spinner>\`,
      )}
    </div>\`,
}`,...v.parameters?.docs?.source},description:{story:"With a `value` the arc shows how much is done and stops turning.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-spinner id="spinner" label="Loading"></pl-spinner>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlSpinner>("#spinner")!;
    await el.updateComplete;
    expect(el.getAttribute("role")).toBe("progressbar");
    expect(el.getAttribute("aria-label")).toBe("Loading");
    expect(el.hasAttribute("aria-valuenow")).toBe(false);
  },
}`,...y.parameters?.docs?.source},description:{story:`The role and name come from the host.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(html\`<pl-spinner label="Loading"></pl-spinner>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...b.parameters?.docs?.source}}}})))()}S();export{h as Default,v as Determinate,b as Glass,m as Playground,y as Semantics,g as Sizes,_ as Small,x as __namedExportsOrder,f as default};