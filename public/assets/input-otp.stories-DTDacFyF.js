import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{n as s,t as c}from"./widths-Cz8BV31J.js";import{t as l}from"./input-otp-C-ECAcxT.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),l(),c(),o(),t(),{expect:u,userEvent:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p={title:`Forms/Input OTP`,component:`pl-input-otp`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},m=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,h={...a({label:`Verification code`,length:[6,4,8],disabled:!1},[`pl-input`,`pl-change`,`pl-complete`]),render:({label:e,length:t,disabled:n})=>r`<pl-input-otp
      label=${e}
      length=${t}
      ?disabled=${n}
    ></pl-input-otp>`},g={render:()=>m(r`<pl-input-otp id="otp">Code</pl-input-otp>`)},_={render:()=>m(r`<pl-input-otp id="otp">Verification code</pl-input-otp>`)},v={render:()=>m([r`<pl-input-otp length="4" label="Four digits"></pl-input-otp>`,r`<pl-input-otp
        length="6"
        label="Six digits"
        value="123"
      ></pl-input-otp>`,r`<pl-input-otp
        length="8"
        inputmode="text"
        label="Eight characters"
        value="A1B2C3D4"
      ></pl-input-otp>`])},y={render:()=>s((e,t)=>r`<pl-input-otp style=${e} label=${t}></pl-input-otp>`)},b={render:()=>m([`md`,`lg`,`xl`].map(e=>r`<pl-input-otp
            size=${e}
            length="4"
            label="Size ${e}"
            value="1234"
          ></pl-input-otp>`))},x={render:()=>m([r`<pl-input-otp label="Empty"></pl-input-otp>`,r`<pl-input-otp label="Filled" value="123456"></pl-input-otp>`,r`<pl-input-otp
        label="Disabled"
        value="123456"
        disabled
      ></pl-input-otp>`,r`<pl-input-otp
        label="Read only"
        value="123456"
        readonly
      ></pl-input-otp>`,r`<pl-input-otp id="invalid">Invalid</pl-input-otp>`]),play:async({canvasElement:e})=>{let t=e.querySelector(`#invalid`);await t.updateComplete,t.focus(),await f(()=>u(t.shadowRoot.querySelector(`input`)).toBe(t.shadowRoot.activeElement)),await d.keyboard(`123`),await d.tab(),await t.updateComplete}},S={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-input-otp id="code" name="code" required>Code</pl-input-otp>
        <pl-input-otp id="pin" name="pin" length="4" value="12"
          >PIN</pl-input-otp
        >
      </fieldset>
    </form>
  `},C={render:()=>m(r`<pl-input-otp id="otp" label="Code"></pl-input-otp>`),play:async({canvasElement:e})=>{let t=e.querySelector(`#otp`),n=[];for(let e of[`pl-input`,`pl-complete`])t.addEventListener(e,t=>n.push(`${e}:${t.detail.value}`));await t.updateComplete,t.focus(),await f(()=>u(t.shadowRoot.querySelector(`input`)).toBe(t.shadowRoot.activeElement)),await d.keyboard(`123456`),u(n.at(-1)).toBe(`pl-complete:123456`),u(t.value).toBe(`123456`)}},w={render:()=>m([r`<pl-input-otp label="Code" value="1234"></pl-input-otp>`,r`<pl-input-otp id="otp" label="Code"></pl-input-otp>`]),globals:{dir:`rtl`}},T={render:()=>m([r`<pl-input-otp label="Code" value="123"></pl-input-otp>`]),globals:{material:`glass`,theme:`dark`,contrast:`more`}},E=[`Playground`,`Default`,`Labelled`,`Lengths`,`Widths`,`Sizes`,`States`,`InForm`,`Types`,`Rtl`,`Glass`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground(
    { label: "Verification code", length: [6, 4, 8], disabled: false },
    ["pl-input", "pl-change", "pl-complete"],
  ),
  render: ({ label, length, disabled }) =>
    html\`<pl-input-otp
      label=\${label}
      length=\${length}
      ?disabled=\${disabled}
    ></pl-input-otp>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => column(html\`<pl-input-otp id="otp">Code</pl-input-otp>\`),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`<pl-input-otp id="otp">Verification code</pl-input-otp>\`),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input-otp length="4" label="Four digits"></pl-input-otp>\`,
      html\`<pl-input-otp
        length="6"
        label="Six digits"
        value="123"
      ></pl-input-otp>\`,
      html\`<pl-input-otp
        length="8"
        inputmode="text"
        label="Eight characters"
        value="A1B2C3D4"
      ></pl-input-otp>\`,
    ]),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    widths(
      (style, label) =>
        html\`<pl-input-otp style=\${style} label=\${label}></pl-input-otp>\`,
    ),
}`,...y.parameters?.docs?.source},description:{story:"The width is the host's `inline-size`; the boxes shrink to fit it.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-input-otp
            size=\${size}
            length="4"
            label="Size \${size}"
            value="1234"
          ></pl-input-otp>\`,
      ),
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input-otp label="Empty"></pl-input-otp>\`,
      html\`<pl-input-otp label="Filled" value="123456"></pl-input-otp>\`,
      html\`<pl-input-otp
        label="Disabled"
        value="123456"
        disabled
      ></pl-input-otp>\`,
      html\`<pl-input-otp
        label="Read only"
        value="123456"
        readonly
      ></pl-input-otp>\`,
      html\`<pl-input-otp id="invalid">Invalid</pl-input-otp>\`,
    ]),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlInputOtp>("#invalid")!;
    await el.updateComplete;
    el.focus();
    await waitFor(() =>
      expect(el.shadowRoot!.querySelector("input")).toBe(
        el.shadowRoot!.activeElement,
      ),
    );
    await userEvent.keyboard("123");
    await userEvent.tab();
    await el.updateComplete;
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-input-otp id="code" name="code" required>Code</pl-input-otp>
        <pl-input-otp id="pin" name="pin" length="4" value="12"
          >PIN</pl-input-otp
        >
      </fieldset>
    </form>
  \`,
}`,...S.parameters?.docs?.source},description:{story:`In a form the field submits its value and follows reset, fieldset and validity.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`<pl-input-otp id="otp" label="Code"></pl-input-otp>\`),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlInputOtp>("#otp")!;
    const log: string[] = [];
    for (const name of ["pl-input", "pl-complete"])
      el.addEventListener(name, (event) =>
        log.push(
          \`\${name}:\${(event as CustomEvent<{ value: string }>).detail.value}\`,
        ),
      );
    await el.updateComplete;
    el.focus();
    await waitFor(() =>
      expect(el.shadowRoot!.querySelector("input")).toBe(
        el.shadowRoot!.activeElement,
      ),
    );
    await userEvent.keyboard("123456");
    expect(log.at(-1)).toBe("pl-complete:123456");
    expect(el.value).toBe("123456");
  },
}`,...C.parameters?.docs?.source},description:{story:`Typing fires pl-input per edit and pl-complete once every box is filled.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input-otp label="Code" value="1234"></pl-input-otp>\`,
      html\`<pl-input-otp id="otp" label="Code"></pl-input-otp>\`,
    ]),
  globals: { dir: "rtl" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([html\`<pl-input-otp label="Code" value="123"></pl-input-otp>\`]),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...T.parameters?.docs?.source}}}})))()}D();export{g as Default,T as Glass,S as InForm,_ as Labelled,v as Lengths,h as Playground,w as Rtl,b as Sizes,x as States,C as Types,y as Widths,E as __namedExportsOrder,p as default};