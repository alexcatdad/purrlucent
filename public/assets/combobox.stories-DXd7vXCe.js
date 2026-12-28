import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./combobox-BHUvjIp1.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{n as c,t as l}from"./widths-Cz8BV31J.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),i(),a(),l(),s(),t(),{expect:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Forms/Combobox`,component:`pl-combobox`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=r`
  <pl-option>McIntosh</pl-option>
  <pl-option>Fuji</pl-option>
  <pl-option>Gala</pl-option>
  <pl-option>Granny Smith</pl-option>
  <pl-option disabled>Honeycrisp</pl-option>
  <pl-option>Ambrosia</pl-option>
`,m=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,h=async e=>{let t=e.querySelector(`#combo`);return await t.updateComplete,{el:t,input:t.shadowRoot.querySelector(`input`)}},g={...o({label:`Apple variety`,placeholder:`Choose a variety`,disabled:!1},[`pl-input`,`pl-change`]),render:({label:e,placeholder:t,disabled:n})=>m(r`<pl-combobox
        label=${e}
        placeholder=${t}
        ?disabled=${n}
        >${p}</pl-combobox
      >`)},_={render:()=>m(r`<pl-combobox id="combo" label="Apple variety"
        >${p}</pl-combobox
      >`)},v={render:()=>m(r`<pl-combobox id="combo" label="Apple variety" value="Fuji"
        >${p}</pl-combobox
      >`)},y={render:()=>m(r`<pl-combobox label="Apple variety" placeholder="Search varieties"
        >${p}</pl-combobox
      >`)},b={render:()=>c((e,t)=>r`<pl-combobox
          style=${e}
          label=${t}
          placeholder="Search varieties"
          >${p}</pl-combobox
        >`)},x={render:()=>m(r`<pl-combobox value="Fuji"
        ><span slot="label">Apple variety</span>${p}</pl-combobox
      >`)},S={render:()=>m([`md`,`lg`,`xl`].map(e=>r`<pl-combobox
            label="Apple variety, ${e}"
            size=${e}
            value="Fuji"
            >${p}</pl-combobox
          >`))},C={render:()=>m([r`<pl-combobox label="Apple variety" value="Fuji" disabled
        >${p}</pl-combobox
      >`,r`<pl-combobox
        label="Apple variety, empty"
        placeholder="Search varieties"
        disabled
        >${p}</pl-combobox
      >`])},w={render:()=>m(r`<pl-combobox
        id="combo"
        label="Apple variety"
        placeholder="Pick or type your own"
        allow-custom
        >${p}</pl-combobox
      >`)},T={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-combobox id="apple" name="apple" label="Apple variety">
          <pl-option value="mc">McIntosh</pl-option>
          <pl-option value="fuji" selected>Fuji</pl-option>
          <pl-option value="gala">Gala</pl-option>
        </pl-combobox>
        <pl-combobox
          id="pick"
          name="pick"
          label="Required pick"
          placeholder="Choose"
          required
        >
          <pl-option value="a">Alpha</pl-option>
          <pl-option value="b">Beta</pl-option>
        </pl-combobox>
      </fieldset>
    </form>
  `},E={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset id="fieldset" style="border:0;padding:0;margin:0">
        <pl-combobox
          id="combo"
          name="variety"
          placeholder="Search varieties"
          multiple
          required
        >
          <span slot="label">Apple varieties</span>
          <pl-option value="fuji" selected>Fuji</pl-option>
          <pl-option value="gala">Gala</pl-option>
          <pl-option value="granny-smith" selected>Granny Smith</pl-option>
          <pl-option value="honeycrisp" disabled>Honeycrisp</pl-option>
        </pl-combobox>
      </fieldset>
    </form>
  `},D={render:()=>m(r`<pl-combobox id="combo" label="Apple variety" value="Fuji"
        >${p}</pl-combobox
      >`),play:async({canvasElement:e})=>{let{el:t}=await h(e);await d.click(t.shadowRoot.querySelector(`[part=button]`)),await t.updateComplete,u(t.open).toBe(!0)}},O={render:()=>m(r`<pl-combobox id="combo" label="Apple variety"
        >${p}</pl-combobox
      >`),play:async({canvasElement:e})=>{let{el:t,input:n}=await h(e);await d.type(n,`a`),await t.updateComplete,u(t.open).toBe(!0)}},k={render:()=>m(r`<pl-combobox id="combo" label="Apple variety"
        >${p}</pl-combobox
      >`),play:async({canvasElement:e})=>{let{el:t,input:n}=await h(e);await d.type(n,`zzz`),await t.updateComplete,u(t.shadowRoot.querySelector(`[part=empty]`)).not.toBeNull()}},A=[`Amsterdam`,`Berlin`,`Lisbon`,`Oslo`,`Vienna`],j=e=>{let t=e.currentTarget,{text:n}=e.detail;t.replaceChildren(...A.filter(e=>e.toLowerCase().includes(n.toLowerCase())).map(e=>Object.assign(document.createElement(`pl-option`),{textContent:e})))},M={render:()=>m(r`<pl-combobox
        id="combo"
        label="City"
        manual-filter
        @pl-input=${j}
        >${A.map(e=>r`<pl-option>${e}</pl-option>`)}</pl-combobox
      >`)},N={render:()=>m(r`<pl-combobox
        id="combo"
        label="City"
        manual-filter
        busy
        action-label
      ></pl-combobox>`)},P={render:()=>m(r`<pl-combobox id="combo" label="Apple variety" action-label
        >${p}</pl-combobox
      >`)},F={render:()=>m(r`<pl-combobox id="combo" label="Apple variety"
        >${p}<pl-option action>Add a variety…</pl-option></pl-combobox
      >`)},I={render:()=>m(r`<pl-combobox label="Apple variety" value="Fuji"
        >${p}</pl-combobox
      >`),globals:{dir:`rtl`}},L={render:()=>m(r`<pl-combobox label="Apple variety" value="Fuji"
        >${p}</pl-combobox
      >`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},R=[`Playground`,`Default`,`Preselected`,`Placeholder`,`Widths`,`Labelled`,`Sizes`,`Disabled`,`AllowCustom`,`InForm`,`Multiple`,`Open`,`Filtered`,`NoResults`,`ManualFilter`,`Busy`,`ActionLabel`,`ActionOption`,`Rtl`,`Glass`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Apple variety",
      placeholder: "Choose a variety",
      disabled: false,
    },
    ["pl-input", "pl-change"],
  ),
  render: ({ label, placeholder, disabled }) =>
    column(
      html\`<pl-combobox
        label=\${label}
        placeholder=\${placeholder}
        ?disabled=\${disabled}
        >\${apples}</pl-combobox
      >\`,
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox id="combo" label="Apple variety"
        >\${apples}</pl-combobox
      >\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox id="combo" label="Apple variety" value="Fuji"
        >\${apples}</pl-combobox
      >\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox label="Apple variety" placeholder="Search varieties"
        >\${apples}</pl-combobox
      >\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    widths(
      (style, label) =>
        html\`<pl-combobox
          style=\${style}
          label=\${label}
          placeholder="Search varieties"
          >\${apples}</pl-combobox
        >\`,
    ),
}`,...b.parameters?.docs?.source},description:{story:"The width is the host's `inline-size`: small, medium, large and full.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox value="Fuji"
        ><span slot="label">Apple variety</span>\${apples}</pl-combobox
      >\`,
    ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-combobox
            label="Apple variety, \${size}"
            size=\${size}
            value="Fuji"
            >\${apples}</pl-combobox
          >\`,
      ),
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-combobox label="Apple variety" value="Fuji" disabled
        >\${apples}</pl-combobox
      >\`,
      html\`<pl-combobox
        label="Apple variety, empty"
        placeholder="Search varieties"
        disabled
        >\${apples}</pl-combobox
      >\`,
    ]),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox
        id="combo"
        label="Apple variety"
        placeholder="Pick or type your own"
        allow-custom
        >\${apples}</pl-combobox
      >\`,
    ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-combobox id="apple" name="apple" label="Apple variety">
          <pl-option value="mc">McIntosh</pl-option>
          <pl-option value="fuji" selected>Fuji</pl-option>
          <pl-option value="gala">Gala</pl-option>
        </pl-combobox>
        <pl-combobox
          id="pick"
          name="pick"
          label="Required pick"
          placeholder="Choose"
          required
        >
          <pl-option value="a">Alpha</pl-option>
          <pl-option value="b">Beta</pl-option>
        </pl-combobox>
      </fieldset>
    </form>
  \`,
}`,...T.parameters?.docs?.source},description:{story:`In a form the combobox submits its value like a text field and follows reset and fieldset.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset id="fieldset" style="border:0;padding:0;margin:0">
        <pl-combobox
          id="combo"
          name="variety"
          placeholder="Search varieties"
          multiple
          required
        >
          <span slot="label">Apple varieties</span>
          <pl-option value="fuji" selected>Fuji</pl-option>
          <pl-option value="gala">Gala</pl-option>
          <pl-option value="granny-smith" selected>Granny Smith</pl-option>
          <pl-option value="honeycrisp" disabled>Honeycrisp</pl-option>
        </pl-combobox>
      </fieldset>
    </form>
  \`,
}`,...E.parameters?.docs?.source},description:{story:`Search and choose several options. A form submits the selected values under the same name.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox id="combo" label="Apple variety" value="Fuji"
        >\${apples}</pl-combobox
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const { el } = await field(canvasElement);
    await userEvent.click(el.shadowRoot!.querySelector("[part=button]")!);
    await el.updateComplete;
    expect(el.open).toBe(true);
  },
}`,...D.parameters?.docs?.source},description:{story:`Opens the whole list so the open look is covered by the contrast and spacing checks.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox id="combo" label="Apple variety"
        >\${apples}</pl-combobox
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const { el, input } = await field(canvasElement);
    await userEvent.type(input, "a");
    await el.updateComplete;
    expect(el.open).toBe(true);
  },
}`,...O.parameters?.docs?.source},description:{story:`Typing narrows the list to the options that match.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox id="combo" label="Apple variety"
        >\${apples}</pl-combobox
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const { el, input } = await field(canvasElement);
    await userEvent.type(input, "zzz");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("[part=empty]")).not.toBeNull();
  },
}`,...k.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox
        id="combo"
        label="City"
        manual-filter
        @pl-input=\${search}
        >\${places.map((place) => html\`<pl-option>\${place}</pl-option>\`)}</pl-combobox
      >\`,
    ),
}`,...M.parameters?.docs?.source},description:{story:"With `manual-filter` the field leaves the list to the app, which replaces the options on each `pl-input`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox
        id="combo"
        label="City"
        manual-filter
        busy
        action-label
      ></pl-combobox>\`,
    ),
}`,...N.parameters?.docs?.source},description:{story:'While the app\'s lookup runs, `busy` keeps the "No results" row away; the action row still shows.',...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox id="combo" label="Apple variety" action-label
        >\${apples}</pl-combobox
      >\`,
    ),
}`,...P.parameters?.docs?.source},description:{story:"`action-label` adds a row that offers the typed text; choosing it fires `pl-action`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox id="combo" label="Apple variety"
        >\${apples}<pl-option action>Add a variety…</pl-option></pl-combobox
      >\`,
    ),
}`,...F.parameters?.docs?.source},description:{story:"A slotted `pl-option` with `action` is always listed and fires `pl-action` instead of choosing a value.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox label="Apple variety" value="Fuji"
        >\${apples}</pl-combobox
      >\`,
    ),
  globals: { dir: "rtl" },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-combobox label="Apple variety" value="Fuji"
        >\${apples}</pl-combobox
      >\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...L.parameters?.docs?.source}}}})))()}z();export{P as ActionLabel,F as ActionOption,w as AllowCustom,N as Busy,_ as Default,C as Disabled,O as Filtered,L as Glass,T as InForm,x as Labelled,M as ManualFilter,E as Multiple,k as NoResults,D as Open,y as Placeholder,g as Playground,v as Preselected,I as Rtl,S as Sizes,b as Widths,R as __namedExportsOrder,f as default};