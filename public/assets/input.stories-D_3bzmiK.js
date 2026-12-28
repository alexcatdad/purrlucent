import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{t as c}from"./input-DAPhrMlt.js";import{n as l,t as u}from"./widths-Cz8BV31J.js";import{t as d}from"./dialog-CMWehYV6.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),i(),c(),a(),d(),u(),s(),t(),{expect:f,userEvent:p}=__STORYBOOK_MODULE_TEST__,m={title:`Forms/Input`,component:`pl-input`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},h=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,g={...o({label:`Name`,placeholder:`Enter your name`,size:[`md`,`lg`,`xl`],disabled:!1},[`pl-input`,`pl-change`]),render:({label:e,placeholder:t,size:n,disabled:i})=>r`<pl-input
      label=${e}
      placeholder=${t}
      size=${n}
      ?disabled=${i}
    ></pl-input>`},_={render:()=>r`<pl-input id="input" label="Name" placeholder="Name"></pl-input>`},v={render:()=>h(r`<pl-input id="input" value="Ada">Name</pl-input>`)},y={render:()=>h([`sm`,`md`,`lg`,`xl`].map(e=>r`<pl-input
            size=${e}
            label="Size ${e}"
            value="Size ${e}"
          ></pl-input>`))},b={render:()=>l((e,t)=>r`<pl-input
          style=${e}
          label=${t}
          placeholder=${t}
        ></pl-input>`)},x={render:()=>h([r`<pl-input label="Empty"></pl-input>`,r`<pl-input label="Placeholder" placeholder="Placeholder"></pl-input>`,r`<pl-input label="Value" value="Value"></pl-input>`,r`<pl-input label="Disabled" value="Value" disabled></pl-input>`,r`<pl-input label="Read only" value="Value" readonly></pl-input>`,r`<pl-input
        id="invalid"
        label="Invalid"
        type="email"
        value="nope"
      ></pl-input>`]),play:async({canvasElement:e})=>{let t=e.querySelector(`#invalid`);await t.updateComplete,t.focus(),await p.tab(),await t.updateComplete}},S={render:()=>h([r`<pl-input
        type="search"
        label="Search"
        placeholder="Search"
      ></pl-input>`,r`<pl-input
        type="search"
        label="Search with text"
        value="Value"
      ></pl-input>`,r`<pl-input
        type="search"
        label="Search disabled"
        value="Value"
        disabled
      ></pl-input>`])},C={render:()=>h([r`<pl-input type="password" label="Password"></pl-input>`,r`<pl-input
        type="password"
        label="Password filled"
        value="synthetic"
      ></pl-input>`])},w={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-input id="name" name="name" value="Ada">Name</pl-input>
        <pl-input id="email" name="email" type="email" required>Email</pl-input>
        <pl-input id="find" name="q" type="search" label="Find"></pl-input>
      </fieldset>
    </form>
  `},T={render:()=>r`<pl-input id="input" type="search" label="Search"></pl-input>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#input`),n=[];t.addEventListener(`pl-input`,e=>n.push(e.detail.value)),await t.updateComplete,t.focus(),await p.keyboard(`ab`),f(n).toEqual([`a`,`ab`]),await p.keyboard(`{Escape}`),f(t.value).toBe(``)}},E={render:()=>h([r`<pl-input label="Name" value="Value"></pl-input>`,r`<pl-input type="search" label="Search" value="Value"></pl-input>`]),globals:{dir:`rtl`}},D={render:()=>h([r`<pl-input label="Name" value="Value"></pl-input>`,r`<pl-input
        type="search"
        label="Search"
        placeholder="Search"
      ></pl-input>`]),globals:{material:`glass`,theme:`dark`,contrast:`more`}},O={parameters:{a11y:{options:{rules:{"aria-allowed-attr":{enabled:!1},"aria-valid-attr-value":{enabled:!1}}}}},render:()=>h(r`
      <pl-input
        id="input"
        label="Email"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
      ></pl-input>
      <p id="hint" style="margin:0">We only use it to send the receipt.</p>
      <p id="problem" style="margin:0">Enter an email address.</p>
    `)},k={render:()=>r`
    <pl-button
      @click=${e=>e.currentTarget.nextElementSibling.show()}
      >Rename…</pl-button
    >
    <pl-dialog id="dialog" variant="sheet" label="Rename">
      <form id="form" novalidate>
        <pl-input id="first" label="Name" value="Untitled"></pl-input>
        <pl-input id="second" label="Tag"></pl-input>
      </form>
      <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
      <pl-button slot="actions" default data-close="rename">Rename</pl-button>
    </pl-dialog>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(`#dialog`);await t.updateComplete,t.show(),await t.updateComplete}},A=[`Playground`,`Default`,`Labelled`,`Sizes`,`Widths`,`States`,`Search`,`Password`,`InForm`,`Types`,`Rtl`,`Glass`,`HostAria`,`InDialog`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Name",
      placeholder: "Enter your name",
      size: ["md", "lg", "xl"],
      disabled: false,
    },
    ["pl-input", "pl-change"],
  ),
  render: ({ label, placeholder, size, disabled }) =>
    html\`<pl-input
      label=\${label}
      placeholder=\${placeholder}
      size=\${size}
      ?disabled=\${disabled}
    ></pl-input>\`,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-input id="input" label="Name" placeholder="Name"></pl-input>\`,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => column(html\`<pl-input id="input" value="Ada">Name</pl-input>\`),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["sm", "md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-input
            size=\${size}
            label="Size \${size}"
            value="Size \${size}"
          ></pl-input>\`,
      ),
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    widths(
      (style, label) =>
        html\`<pl-input
          style=\${style}
          label=\${label}
          placeholder=\${label}
        ></pl-input>\`,
    ),
}`,...b.parameters?.docs?.source},description:{story:"The width is the host's `inline-size`: small, medium, large and full.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input label="Empty"></pl-input>\`,
      html\`<pl-input label="Placeholder" placeholder="Placeholder"></pl-input>\`,
      html\`<pl-input label="Value" value="Value"></pl-input>\`,
      html\`<pl-input label="Disabled" value="Value" disabled></pl-input>\`,
      html\`<pl-input label="Read only" value="Value" readonly></pl-input>\`,
      html\`<pl-input
        id="invalid"
        label="Invalid"
        type="email"
        value="nope"
      ></pl-input>\`,
    ]),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlInput>("#invalid")!;
    await el.updateComplete;
    el.focus();
    await userEvent.tab();
    await el.updateComplete;
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input
        type="search"
        label="Search"
        placeholder="Search"
      ></pl-input>\`,
      html\`<pl-input
        type="search"
        label="Search with text"
        value="Value"
      ></pl-input>\`,
      html\`<pl-input
        type="search"
        label="Search disabled"
        value="Value"
        disabled
      ></pl-input>\`,
    ]),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input type="password" label="Password"></pl-input>\`,
      html\`<pl-input
        type="password"
        label="Password filled"
        value="synthetic"
      ></pl-input>\`,
    ]),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-input id="name" name="name" value="Ada">Name</pl-input>
        <pl-input id="email" name="email" type="email" required>Email</pl-input>
        <pl-input id="find" name="q" type="search" label="Find"></pl-input>
      </fieldset>
    </form>
  \`,
}`,...w.parameters?.docs?.source},description:{story:`In a form the field submits its value and follows reset, fieldset and validity.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-input id="input" type="search" label="Search"></pl-input>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlInput>("#input")!;
    const values: string[] = [];
    el.addEventListener("pl-input", (event) =>
      values.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    await el.updateComplete;
    el.focus();
    await userEvent.keyboard("ab");
    expect(values).toEqual(["a", "ab"]);
    await userEvent.keyboard("{Escape}");
    expect(el.value).toBe("");
  },
}`,...T.parameters?.docs?.source},description:{story:`Typing fires pl-input per edit; the search field clears with its button and Escape.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input label="Name" value="Value"></pl-input>\`,
      html\`<pl-input type="search" label="Search" value="Value"></pl-input>\`,
    ]),
  globals: { dir: "rtl" },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input label="Name" value="Value"></pl-input>\`,
      html\`<pl-input
        type="search"
        label="Search"
        placeholder="Search"
      ></pl-input>\`,
    ]),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
      <pl-input
        id="input"
        label="Email"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
      ></pl-input>
      <p id="hint" style="margin:0">We only use it to send the receipt.</p>
      <p id="problem" style="margin:0">Enter an email address.</p>
    \`),
}`,...O.parameters?.docs?.source},description:{story:"A form that validates itself sets `aria-required`, `aria-describedby`, `aria-invalid` and `aria-errormessage` on the host; the field forwards them to its native input.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-button
      @click=\${(event: Event) =>
        (
          (event.currentTarget as HTMLElement).nextElementSibling as PlDialog
        ).show()}
      >Rename…</pl-button
    >
    <pl-dialog id="dialog" variant="sheet" label="Rename">
      <form id="form" novalidate>
        <pl-input id="first" label="Name" value="Untitled"></pl-input>
        <pl-input id="second" label="Tag"></pl-input>
      </form>
      <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
      <pl-button slot="actions" default data-close="rename">Rename</pl-button>
    </pl-dialog>
  \`,
  play: async ({ canvasElement }) => {
    const dialog = canvasElement.querySelector<PlDialog>("#dialog")!;
    await dialog.updateComplete;
    dialog.show();
    await dialog.updateComplete;
  },
}`,...k.parameters?.docs?.source},description:{story:`Return in a field of a form without a submit button presses the dialog's default action.`,...k.parameters?.docs?.description}}}})))()}j();export{_ as Default,D as Glass,O as HostAria,k as InDialog,w as InForm,v as Labelled,C as Password,g as Playground,E as Rtl,S as Search,y as Sizes,x as States,T as Types,b as Widths,A as __namedExportsOrder,m as default};