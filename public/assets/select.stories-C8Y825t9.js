import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./select-DDEvX_ZO.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{n as c,t as l}from"./widths-Cz8BV31J.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),a(),l(),s(),t(),{expect:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Forms/Select`,component:`pl-select`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=r`
  <pl-option>McIntosh</pl-option>
  <pl-option>Fuji</pl-option>
  <pl-option>Gala</pl-option>
  <pl-option disabled>Honeycrisp</pl-option>
`,m=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,h={...o({label:`Apple variety`,placeholder:`Choose a variety`,disabled:!1},[`pl-change`]),render:({label:e,placeholder:t,disabled:n})=>m(r`<pl-select
        label=${e}
        placeholder=${t}
        ?disabled=${n}
        >${p}</pl-select
      >`)},g={render:()=>m(r`<pl-select
        id="select"
        label="Apple variety"
        placeholder="Choose a variety"
        >${p}</pl-select
      >`)},_={render:()=>m(r`<pl-select label="Apple variety">
        <pl-option>McIntosh</pl-option>
        <pl-option selected>Fuji</pl-option>
        <pl-option>Gala</pl-option>
      </pl-select>`)},v={render:()=>m(r`<pl-select label="Apple variety" placeholder="Choose a variety"
        >${p}</pl-select
      >`)},y={render:()=>c((e,t)=>r`<pl-select
          style=${e}
          label=${t}
          placeholder="Choose a variety"
          >${p}</pl-select
        >`)},b={render:()=>m(r`<pl-select value="Fuji"
        ><span slot="label">Apple variety</span>${p}</pl-select
      >`)},x={render:()=>m([`sm`,`md`,`lg`,`xl`].map(e=>r`<pl-select label="Apple variety, ${e}" size=${e}>
            <pl-option selected>McIntosh</pl-option>
            <pl-option>Fuji</pl-option>
          </pl-select>`))},S={render:()=>m([r`<pl-select label="Apple variety" disabled>
        <pl-option selected>McIntosh</pl-option>
      </pl-select>`,r`<pl-select
        label="Apple variety, empty"
        disabled
        placeholder="Choose"
      >
        <pl-option>McIntosh</pl-option>
      </pl-select>`])},C={render:()=>m(r`<pl-select id="select" label="Number" value="12">
        ${Array.from({length:40},(e,t)=>r`<pl-option>${t+1}</pl-option>`)}
      </pl-select>`)},w={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-select id="apple" name="apple" label="Apple variety">
          <pl-option value="mc">McIntosh</pl-option>
          <pl-option value="fuji" selected>Fuji</pl-option>
          <pl-option value="gala">Gala</pl-option>
        </pl-select>
        <pl-select
          id="pick"
          name="pick"
          label="Required pick"
          placeholder="Choose"
          required
        >
          <pl-option value="a">Alpha</pl-option>
          <pl-option value="b">Beta</pl-option>
        </pl-select>
      </fieldset>
    </form>
  `},T={render:()=>m(r`<pl-select id="select" label="Apple variety" value="Fuji"
        >${p}</pl-select
      >`),play:async({canvasElement:e})=>{let t=e.querySelector(`#select`);await t.updateComplete,await d.click(t.shadowRoot.querySelector(`[part=trigger]`)),await t.updateComplete,u(t.open).toBe(!0)}},E={render:()=>m(r`<pl-select label="Apple variety" value="Fuji">${p}</pl-select>`),globals:{dir:`rtl`}},D={render:()=>m(r`<pl-select label="Apple variety" value="Fuji">${p}</pl-select>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},O=[`Playground`,`Default`,`Preselected`,`Placeholder`,`Widths`,`Labelled`,`Sizes`,`Disabled`,`LongList`,`InForm`,`Open`,`Rtl`,`Glass`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Apple variety",
      placeholder: "Choose a variety",
      disabled: false,
    },
    ["pl-change"],
  ),
  render: ({ label, placeholder, disabled }) =>
    column(
      html\`<pl-select
        label=\${label}
        placeholder=\${placeholder}
        ?disabled=\${disabled}
        >\${apples}</pl-select
      >\`,
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select
        id="select"
        label="Apple variety"
        placeholder="Choose a variety"
        >\${apples}</pl-select
      >\`,
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select label="Apple variety">
        <pl-option>McIntosh</pl-option>
        <pl-option selected>Fuji</pl-option>
        <pl-option>Gala</pl-option>
      </pl-select>\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select label="Apple variety" placeholder="Choose a variety"
        >\${apples}</pl-select
      >\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    widths(
      (style, label) =>
        html\`<pl-select
          style=\${style}
          label=\${label}
          placeholder="Choose a variety"
          >\${apples}</pl-select
        >\`,
    ),
}`,...y.parameters?.docs?.source},description:{story:"The width is the host's `inline-size`: small, medium, large and full.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select value="Fuji"
        ><span slot="label">Apple variety</span>\${apples}</pl-select
      >\`,
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["sm", "md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-select label="Apple variety, \${size}" size=\${size}>
            <pl-option selected>McIntosh</pl-option>
            <pl-option>Fuji</pl-option>
          </pl-select>\`,
      ),
    ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-select label="Apple variety" disabled>
        <pl-option selected>McIntosh</pl-option>
      </pl-select>\`,
      html\`<pl-select
        label="Apple variety, empty"
        disabled
        placeholder="Choose"
      >
        <pl-option>McIntosh</pl-option>
      </pl-select>\`,
    ]),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select id="select" label="Number" value="12">
        \${Array.from(
          { length: 40 },
          (_, i) => html\`<pl-option>\${i + 1}</pl-option>\`,
        )}
      </pl-select>\`,
    ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-select id="apple" name="apple" label="Apple variety">
          <pl-option value="mc">McIntosh</pl-option>
          <pl-option value="fuji" selected>Fuji</pl-option>
          <pl-option value="gala">Gala</pl-option>
        </pl-select>
        <pl-select
          id="pick"
          name="pick"
          label="Required pick"
          placeholder="Choose"
          required
        >
          <pl-option value="a">Alpha</pl-option>
          <pl-option value="b">Beta</pl-option>
        </pl-select>
      </fieldset>
    </form>
  \`,
}`,...w.parameters?.docs?.source},description:{story:`In a form the select submits like a native one and follows reset and fieldset.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select id="select" label="Apple variety" value="Fuji"
        >\${apples}</pl-select
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlSelect>("#select")!;
    await el.updateComplete;
    await userEvent.click(el.shadowRoot!.querySelector("[part=trigger]")!);
    await el.updateComplete;
    expect(el.open).toBe(true);
  },
}`,...T.parameters?.docs?.source},description:{story:`Opens the list so the open look is covered by the contrast and spacing checks.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select label="Apple variety" value="Fuji">\${apples}</pl-select>\`,
    ),
  globals: { dir: "rtl" },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-select label="Apple variety" value="Fuji">\${apples}</pl-select>\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...D.parameters?.docs?.source}}}})))()}k();export{g as Default,S as Disabled,D as Glass,w as InForm,b as Labelled,C as LongList,T as Open,v as Placeholder,h as Playground,_ as Preselected,E as Rtl,x as Sizes,y as Widths,O as __namedExportsOrder,f as default};