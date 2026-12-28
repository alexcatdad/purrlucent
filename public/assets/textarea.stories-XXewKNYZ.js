import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{n as s,t as c}from"./widths-Cz8BV31J.js";import{t as l}from"./textarea-CWXa_YfV.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),l(),c(),o(),t(),{expect:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Forms/Text Area`,component:`pl-textarea`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,m={...a({label:`Message`,placeholder:`Write a message`,rows:[3,1,6],disabled:!1},[`pl-input`,`pl-change`]),render:({label:e,placeholder:t,rows:n,disabled:i})=>r`<pl-textarea
      label=${e}
      placeholder=${t}
      rows=${n}
      ?disabled=${i}
    ></pl-textarea>`},h={render:()=>r`<pl-textarea
      id="area"
      label="Message"
      placeholder="Message"
    ></pl-textarea>`},g={render:()=>p(r`<pl-textarea id="area" value="Hello">Message</pl-textarea>`)},_={render:()=>p([r`<pl-textarea
        label="Placeholder"
        placeholder="Placeholder"
      ></pl-textarea>`,r`<pl-textarea
        label="Filled"
        value="Value on the first line
and a second line"
      ></pl-textarea>`,r`<pl-textarea label="Disabled" value="Value" disabled></pl-textarea>`,r`<pl-textarea
        label="Read only"
        value="Value"
        readonly
      ></pl-textarea>`,r`<pl-textarea id="invalid" label="Invalid" required></pl-textarea>`]),play:async({canvasElement:e})=>{let t=e.querySelector(`#invalid`);await t.updateComplete,t.focus(),await d.tab(),await t.updateComplete}},v={render:()=>s((e,t)=>r`<pl-textarea
          style=${e}
          label=${t}
          placeholder=${t}
        ></pl-textarea>`)},y={render:()=>p([r`<pl-textarea label="Vertical" value="Resizes"></pl-textarea>`,r`<pl-textarea
        label="Fixed"
        value="Does not resize"
        resize="none"
      ></pl-textarea>`,r`<pl-textarea
        label="Two rows"
        rows="2"
        value="Two rows tall"
      ></pl-textarea>`])},b={render:()=>p([`md`,`lg`,`xl`].map(e=>r`<pl-textarea
            size=${e}
            rows="1"
            label="Size ${e}"
            value="Size ${e}"
          ></pl-textarea>`))},x={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-textarea id="note" name="note" value="Hi">Note</pl-textarea>
        <pl-textarea id="body" name="body" required minlength="3"
          >Body</pl-textarea
        >
      </fieldset>
    </form>
  `},S={render:()=>r`<pl-textarea id="area" label="Message"></pl-textarea>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#area`),n=[];t.addEventListener(`pl-input`,e=>n.push(e.detail.value)),await t.updateComplete,t.focus(),await d.keyboard(`a{Enter}b`),u(n).toEqual([`a`,`a
`,`a
b`])}},C={parameters:{a11y:{options:{rules:{"aria-allowed-attr":{enabled:!1},"aria-valid-attr-value":{enabled:!1}}}}},render:()=>p(r`
      <pl-textarea
        id="area"
        label="Message"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
      ></pl-textarea>
      <p id="hint" style="margin:0">Plain text only.</p>
      <p id="problem" style="margin:0">Write a message.</p>
    `)},w={render:()=>p(r`<pl-textarea label="Message" value="Value"></pl-textarea>`),globals:{dir:`rtl`}},T={render:()=>p(r`<pl-textarea label="Message" value="Value"></pl-textarea>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},E=[`Playground`,`Default`,`Labelled`,`States`,`Widths`,`Resize`,`Sizes`,`InForm`,`Types`,`HostAria`,`Rtl`,`Glass`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Message",
      placeholder: "Write a message",
      rows: [3, 1, 6],
      disabled: false,
    },
    ["pl-input", "pl-change"],
  ),
  render: ({ label, placeholder, rows, disabled }) =>
    html\`<pl-textarea
      label=\${label}
      placeholder=\${placeholder}
      rows=\${rows}
      ?disabled=\${disabled}
    ></pl-textarea>\`,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-textarea
      id="area"
      label="Message"
      placeholder="Message"
    ></pl-textarea>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`<pl-textarea id="area" value="Hello">Message</pl-textarea>\`),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-textarea
        label="Placeholder"
        placeholder="Placeholder"
      ></pl-textarea>\`,
      html\`<pl-textarea
        label="Filled"
        value="Value on the first line
and a second line"
      ></pl-textarea>\`,
      html\`<pl-textarea label="Disabled" value="Value" disabled></pl-textarea>\`,
      html\`<pl-textarea
        label="Read only"
        value="Value"
        readonly
      ></pl-textarea>\`,
      html\`<pl-textarea id="invalid" label="Invalid" required></pl-textarea>\`,
    ]),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlTextarea>("#invalid")!;
    await el.updateComplete;
    el.focus();
    await userEvent.tab();
    await el.updateComplete;
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    widths(
      (style, label) =>
        html\`<pl-textarea
          style=\${style}
          label=\${label}
          placeholder=\${label}
        ></pl-textarea>\`,
    ),
}`,...v.parameters?.docs?.source},description:{story:"The width is the host's `inline-size`: small, medium, large and full.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-textarea label="Vertical" value="Resizes"></pl-textarea>\`,
      html\`<pl-textarea
        label="Fixed"
        value="Does not resize"
        resize="none"
      ></pl-textarea>\`,
      html\`<pl-textarea
        label="Two rows"
        rows="2"
        value="Two rows tall"
      ></pl-textarea>\`,
    ]),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-textarea
            size=\${size}
            rows="1"
            label="Size \${size}"
            value="Size \${size}"
          ></pl-textarea>\`,
      ),
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-textarea id="note" name="note" value="Hi">Note</pl-textarea>
        <pl-textarea id="body" name="body" required minlength="3"
          >Body</pl-textarea
        >
      </fieldset>
    </form>
  \`,
}`,...x.parameters?.docs?.source},description:{story:`In a form the field submits its value and follows reset, fieldset and validity.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-textarea id="area" label="Message"></pl-textarea>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlTextarea>("#area")!;
    const values: string[] = [];
    el.addEventListener("pl-input", (event) =>
      values.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    await el.updateComplete;
    el.focus();
    await userEvent.keyboard("a{Enter}b");
    expect(values).toEqual(["a", "a\\n", "a\\nb"]);
  },
}`,...S.parameters?.docs?.source},description:{story:`Typing fires pl-input per edit and Enter adds a line.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    // The host attributes are forwarded to the inner control, which is where they apply.
    a11y: {
      options: {
        rules: {
          "aria-allowed-attr": { enabled: false },
          "aria-valid-attr-value": { enabled: false },
        },
      },
    },
  },
  render: () =>
    column(html\`
      <pl-textarea
        id="area"
        label="Message"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
      ></pl-textarea>
      <p id="hint" style="margin:0">Plain text only.</p>
      <p id="problem" style="margin:0">Write a message.</p>
    \`),
}`,...C.parameters?.docs?.source},description:{story:"A form that validates itself sets `aria-required`, `aria-describedby`, `aria-invalid` and `aria-errormessage` on the host; the field forwards them to its native textarea.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`<pl-textarea label="Message" value="Value"></pl-textarea>\`),
  globals: { dir: "rtl" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`<pl-textarea label="Message" value="Value"></pl-textarea>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...T.parameters?.docs?.source}}}})))()}D();export{h as Default,T as Glass,C as HostAria,x as InForm,g as Labelled,m as Playground,y as Resize,w as Rtl,b as Sizes,_ as States,S as Types,v as Widths,E as __namedExportsOrder,f as default};