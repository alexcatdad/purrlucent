import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./checkbox-6E-W3_Ya.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{t as c}from"./field-DizlntCw.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),c(),a(),s(),t(),{useArgs:l}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Forms/Checkbox`,component:`pl-checkbox`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,m={...o({label:`Recents`,checked:!1,size:[`md`,`lg`,`xl`],disabled:!1},[`pl-change`]),render:({label:e,checked:t,size:n,disabled:i})=>{let[,a]=l();return r`<pl-checkbox
      .checked=${t}
      @pl-change=${e=>a({checked:e.detail.checked})}
      size=${n}
      ?disabled=${i}
      >${e}</pl-checkbox
    >`}},h={render:()=>r`<pl-checkbox id="box">Recents</pl-checkbox>`},g={render:()=>p([r`<pl-checkbox>Shared</pl-checkbox>`,r`<pl-checkbox checked>Recents</pl-checkbox>`,r`<pl-checkbox indeterminate>Tags</pl-checkbox>`,r`<pl-checkbox disabled>Network</pl-checkbox>`,r`<pl-checkbox checked disabled>Favorites</pl-checkbox>`,r`<pl-checkbox indeterminate disabled>Locations</pl-checkbox>`,r`<pl-checkbox aria-label="Select all"></pl-checkbox>`,r`<pl-checkbox readonly checked>Read only</pl-checkbox>`,r`<pl-field orientation="horizontal" invalid>
        <label slot="label">Accept the terms</label>
        <pl-checkbox required></pl-checkbox>
        <span slot="error">Accept the terms to continue.</span>
      </pl-field>`])},_={render:()=>p([`md`,`lg`,`xl`].map(e=>r`<div style="display:flex;gap:var(--pl-space-6)">
            <pl-checkbox size=${e}>${e} off</pl-checkbox>
            <pl-checkbox size=${e} checked>${e} on</pl-checkbox>
            <pl-checkbox size=${e} indeterminate>${e} mixed</pl-checkbox>
          </div>`))},v={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-checkbox id="news" name="news" checked>Newsletter</pl-checkbox>
        <pl-checkbox id="terms" name="terms" value="yes" required
          >Accept the terms</pl-checkbox
        >
      </fieldset>
    </form>
  `},y={render:()=>r`<pl-checkbox id="box" indeterminate>Recents</pl-checkbox>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#box`),n=[];t.addEventListener(`pl-change`,e=>n.push(e.detail.checked)),await t.updateComplete,u(t.getAttribute(`role`)).toBe(`checkbox`),u(t.getAttribute(`aria-checked`)).toBe(`mixed`),await d.click(t),await t.updateComplete,u(t.getAttribute(`aria-checked`)).toBe(`true`),t.focus(),await d.keyboard(` `),await d.keyboard(`{Enter}`),u(n).toEqual([!0,!1])}},b={render:()=>p([r`<pl-checkbox checked>Recents</pl-checkbox>`,r`<pl-checkbox indeterminate>Tags</pl-checkbox>`]),globals:{dir:`rtl`}},x={render:()=>p([r`<pl-checkbox>Shared</pl-checkbox>`,r`<pl-checkbox checked>Recents</pl-checkbox>`,r`<pl-checkbox indeterminate>Tags</pl-checkbox>`,r`<pl-checkbox disabled checked>Network</pl-checkbox>`]),globals:{material:`glass`,theme:`dark`,contrast:`more`}},S=[`Playground`,`Default`,`States`,`Sizes`,`InForm`,`Toggles`,`Rtl`,`Glass`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Recents",
      checked: false,
      size: ["md", "lg", "xl"],
      disabled: false,
    },
    ["pl-change"],
  ),
  render: ({ label, checked, size, disabled }) => {
    const [, updateArgs] = useArgs();
    return html\`<pl-checkbox
      .checked=\${checked}
      @pl-change=\${(event: CustomEvent<{ checked: boolean }>) => updateArgs({ checked: event.detail.checked })}
      size=\${size}
      ?disabled=\${disabled}
      >\${label}</pl-checkbox
    >\`;
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-checkbox id="box">Recents</pl-checkbox>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:'{\n  render: () =>\n    column([\n      html`<pl-checkbox>Shared</pl-checkbox>`,\n      html`<pl-checkbox checked>Recents</pl-checkbox>`,\n      html`<pl-checkbox indeterminate>Tags</pl-checkbox>`,\n      html`<pl-checkbox disabled>Network</pl-checkbox>`,\n      html`<pl-checkbox checked disabled>Favorites</pl-checkbox>`,\n      html`<pl-checkbox indeterminate disabled>Locations</pl-checkbox>`,\n      html`<pl-checkbox aria-label="Select all"></pl-checkbox>`,\n      html`<pl-checkbox readonly checked>Read only</pl-checkbox>`,\n      html`<pl-field orientation="horizontal" invalid>\n        <label slot="label">Accept the terms</label>\n        <pl-checkbox required></pl-checkbox>\n        <span slot="error">Accept the terms to continue.</span>\n      </pl-field>`,\n    ]),\n}',...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size) =>
          html\`<div style="display:flex;gap:var(--pl-space-6)">
            <pl-checkbox size=\${size}>\${size} off</pl-checkbox>
            <pl-checkbox size=\${size} checked>\${size} on</pl-checkbox>
            <pl-checkbox size=\${size} indeterminate>\${size} mixed</pl-checkbox>
          </div>\`,
      ),
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-checkbox id="news" name="news" checked>Newsletter</pl-checkbox>
        <pl-checkbox id="terms" name="terms" value="yes" required
          >Accept the terms</pl-checkbox
        >
      </fieldset>
    </form>
  \`,
}`,...v.parameters?.docs?.source},description:{story:`In a form the checkbox submits like a native one and follows reset and fieldset.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-checkbox id="box" indeterminate>Recents</pl-checkbox>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlCheckbox>("#box")!;
    const changes: boolean[] = [];
    el.addEventListener("pl-change", (event) =>
      changes.push((event as CustomEvent<{ checked: boolean }>).detail.checked),
    );
    await el.updateComplete;
    expect(el.getAttribute("role")).toBe("checkbox");
    expect(el.getAttribute("aria-checked")).toBe("mixed");
    await userEvent.click(el);
    await el.updateComplete;
    expect(el.getAttribute("aria-checked")).toBe("true");
    el.focus();
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{Enter}");
    expect(changes).toEqual([true, false]);
  },
}`,...y.parameters?.docs?.source},description:{story:`Click and Space each toggle once and fire pl-change; Enter does nothing; a click clears mixed.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-checkbox checked>Recents</pl-checkbox>\`,
      html\`<pl-checkbox indeterminate>Tags</pl-checkbox>\`,
    ]),
  globals: { dir: "rtl" },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-checkbox>Shared</pl-checkbox>\`,
      html\`<pl-checkbox checked>Recents</pl-checkbox>\`,
      html\`<pl-checkbox indeterminate>Tags</pl-checkbox>\`,
      html\`<pl-checkbox disabled checked>Network</pl-checkbox>\`,
    ]),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...x.parameters?.docs?.source}}}})))()}C();export{h as Default,x as Glass,v as InForm,m as Playground,b as Rtl,_ as Sizes,g as States,y as Toggles,S as __namedExportsOrder,f as default};