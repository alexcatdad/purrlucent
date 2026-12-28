import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./switch-D1-eOa-C.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),a(),t(),{useArgs:o}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:s,fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u={title:`Forms/Switch`,component:`pl-switch`,tags:[`autodocs`],parameters:{controls:{disable:!0},docs:{description:{component:`An on/off setting that takes effect immediately. Supply its accessible name as slotted text or with aria-label.`}}}},d=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,f={args:{label:`Wi-Fi`,checked:!1,disabled:!1,size:`md`,"pl-change":c()},argTypes:{label:{name:`Label`,control:`text`,description:`Text in the default slot.`},checked:{name:`Checked`,control:`boolean`,description:`Current on/off state.`},disabled:{name:`Disabled`,control:`boolean`,description:`Disables interaction.`},size:{name:`Size`,control:`select`,options:[`md`,`lg`,`xl`]},"pl-change":{table:{disable:!0}}},parameters:{controls:{disable:!1,include:[`Label`,`Checked`,`Disabled`,`Size`]},docs:{source:{code:`<pl-switch size="md">Wi-Fi</pl-switch>`}}},render:({label:e,checked:t,disabled:n,size:i,"pl-change":a})=>{let[,s]=o();return r`<pl-switch
      .checked=${t}
      ?disabled=${n}
      size=${i}
      @pl-change=${e=>{a(e.detail),s({checked:e.detail.checked})}}
      >${e}</pl-switch
    >`}},p={render:()=>r`<pl-switch id="switch">Wi-Fi</pl-switch>`},m={render:()=>d([r`<pl-switch>Bluetooth</pl-switch>`,r`<pl-switch checked>Wi-Fi</pl-switch>`,r`<pl-switch disabled>AirDrop</pl-switch>`,r`<pl-switch checked disabled>Hotspot</pl-switch>`,r`<pl-switch aria-label="Notifications"></pl-switch>`])},h={render:()=>d([`md`,`lg`,`xl`].map((e,t)=>r`<pl-switch size=${e} ?checked=${t===1}
            >Size ${e}</pl-switch
          >`))},g={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-switch id="wifi" name="wifi" checked>Wi-Fi</pl-switch>
        <pl-switch id="sync" name="sync" value="yes" required>Sync</pl-switch>
      </fieldset>
    </form>
  `},_={render:()=>r`<pl-switch id="switch">Wi-Fi</pl-switch>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#switch`),n=[];t.addEventListener(`pl-change`,e=>n.push(e.detail.checked)),await t.updateComplete,s(t.getAttribute(`role`)).toBe(`switch`),await l.click(t),t.focus(),await l.keyboard(` `),await l.keyboard(`{Enter}`),s(n).toEqual([!0,!1]),await t.updateComplete,s(t.getAttribute(`aria-checked`)).toBe(`false`)}},v={render:()=>r`<pl-switch checked>Wi-Fi</pl-switch>`,globals:{dir:`rtl`}},y={render:()=>d([r`<pl-switch>Bluetooth</pl-switch>`,r`<pl-switch checked>Wi-Fi</pl-switch>`]),globals:{material:`glass`,theme:`dark`,contrast:`more`}},b=[`Playground`,`Default`,`States`,`Sizes`,`InForm`,`Toggles`,`Rtl`,`Glass`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Wi-Fi",
    checked: false,
    disabled: false,
    size: "md",
    "pl-change": fn(),
  },
  argTypes: {
    label: {
      name: "Label",
      control: "text",
      description: "Text in the default slot.",
    },
    checked: {
      name: "Checked",
      control: "boolean",
      description: "Current on/off state.",
    },
    disabled: {
      name: "Disabled",
      control: "boolean",
      description: "Disables interaction.",
    },
    size: { name: "Size", control: "select", options: ["md", "lg", "xl"] },
    "pl-change": { table: { disable: true } },
  },
  parameters: {
    controls: {
      disable: false,
      include: ["Label", "Checked", "Disabled", "Size"],
    },
    docs: { source: { code: '<pl-switch size="md">Wi-Fi</pl-switch>' } },
  },
  render: ({ label, checked, disabled, size, "pl-change": onChange }) => {
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    return html\`<pl-switch
      .checked=\${checked}
      ?disabled=\${disabled}
      size=\${size}
      @pl-change=\${(event: CustomEvent<{ checked: boolean }>) => {
        onChange(event.detail);
        updateArgs({ checked: event.detail.checked });
      }}
      >\${label}</pl-switch
    >\`;
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-switch id="switch">Wi-Fi</pl-switch>\`,
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:'{\n  render: () =>\n    column([\n      html`<pl-switch>Bluetooth</pl-switch>`,\n      html`<pl-switch checked>Wi-Fi</pl-switch>`,\n      html`<pl-switch disabled>AirDrop</pl-switch>`,\n      html`<pl-switch checked disabled>Hotspot</pl-switch>`,\n      html`<pl-switch aria-label="Notifications"></pl-switch>`,\n    ]),\n}',...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size, i) =>
          html\`<pl-switch size=\${size} ?checked=\${i === 1}
            >Size \${size}</pl-switch
          >\`,
      ),
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-switch id="wifi" name="wifi" checked>Wi-Fi</pl-switch>
        <pl-switch id="sync" name="sync" value="yes" required>Sync</pl-switch>
      </fieldset>
    </form>
  \`,
}`,...g.parameters?.docs?.source},description:{story:`In a form the switch submits like a checkbox and follows reset and fieldset.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-switch id="switch">Wi-Fi</pl-switch>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlSwitch>("#switch")!;
    const changes: boolean[] = [];
    el.addEventListener("pl-change", (event) =>
      changes.push((event as CustomEvent<{ checked: boolean }>).detail.checked),
    );
    await el.updateComplete;
    expect(el.getAttribute("role")).toBe("switch");
    await userEvent.click(el);
    el.focus();
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{Enter}");
    expect(changes).toEqual([true, false]);
    await el.updateComplete;
    expect(el.getAttribute("aria-checked")).toBe("false");
  },
}`,..._.parameters?.docs?.source},description:{story:`Click and Space each toggle once and fire pl-change; Enter does nothing.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-switch checked>Wi-Fi</pl-switch>\`,
  globals: { dir: "rtl" },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-switch>Bluetooth</pl-switch>\`,
      html\`<pl-switch checked>Wi-Fi</pl-switch>\`,
    ]),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...y.parameters?.docs?.source}}}})))()}x();export{p as Default,y as Glass,g as InForm,f as Playground,v as Rtl,h as Sizes,m as States,_ as Toggles,b as __namedExportsOrder,u as default};