import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{t as s}from"./radio-group-Jx_PsoEU.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),s(),o(),t(),{expect:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u={title:`Forms/Radio Group`,component:`pl-radio-group`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},d=`padding:var(--pl-space-4)`,f=(e,t)=>r`
  <pl-radio-group
    id="control"
    label="Open folders in"
    orientation=${e}
    ?disabled=${t}
    style=${d}
  >
    <pl-radio value="tabs">Tabs</pl-radio>
    <pl-radio value="windows">New windows</pl-radio>
    <pl-radio value="split">Split view</pl-radio>
  </pl-radio-group>
`,p=async e=>{let t=e.querySelector(`#control`);return await t.updateComplete,t},m=()=>f(`vertical`,!1),h={...a({orientation:[`vertical`,`horizontal`],disabled:!1},[`pl-change`]),render:({orientation:e,disabled:t})=>f(e,t)},g={render:m},_={render:()=>r`
    <pl-radio-group id="control" label="Open folders in" style=${d}>
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
      <pl-radio value="split" disabled>Split view</pl-radio>
    </pl-radio-group>
  `},v={render:()=>r`
    <pl-radio-group
      id="control"
      label="Open folders in"
      orientation="horizontal"
      style=${d}
    >
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
      <pl-radio value="split">Split view</pl-radio>
    </pl-radio-group>
  `},y={render:()=>r`
    <div style="display:flex;gap:var(--pl-space-8);${d}">
      ${[`md`,`lg`,`xl`].map(e=>r`
          <pl-radio-group label="Size ${e}">
            <pl-radio size=${e} value="a">${e} off</pl-radio>
            <pl-radio size=${e} value="b" checked>${e} on</pl-radio>
            <pl-radio size=${e} value="c" disabled
              >${e} disabled</pl-radio
            >
          </pl-radio-group>
        `)}
    </div>
  `},b={render:()=>r`
    <pl-radio-group id="control" label="Open folders in" disabled style=${d}>
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
    </pl-radio-group>
  `},x={render:()=>r`
    <form id="form" style=${d}>
      <fieldset id="fieldset" style="border:0;padding:0;margin:0">
        <pl-radio-group
          id="control"
          name="open"
          label="Open folders in"
          required
        >
          <pl-radio value="tabs">Tabs</pl-radio>
          <pl-radio value="windows" checked>New windows</pl-radio>
        </pl-radio-group>
        <pl-radio-group id="other" name="size" label="Size" required>
          <pl-radio value="s">Small</pl-radio>
          <pl-radio value="l">Large</pl-radio>
        </pl-radio-group>
      </fieldset>
    </form>
  `},S={render:m,globals:{dir:`rtl`}},C={render:()=>r`
    <pl-radio-group label="Open folders in" style=${d}>
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
      <pl-radio value="split" disabled>Split view</pl-radio>
    </pl-radio-group>
  `,globals:{material:`glass`,theme:`dark`,contrast:`more`}},w={render:m,play:async({canvasElement:e})=>{let t=await p(e);c(t.value).toBe(``),await l.tab(),c(t.querySelector(`[value=tabs]`)).toHaveFocus(),await l.keyboard(`{ArrowDown}`),await t.updateComplete,c(t.value).toBe(`windows`),await l.keyboard(`{ArrowLeft}{ArrowLeft}`),await t.updateComplete,c(t.value).toBe(`split`)}},T={render:m,globals:{dir:`rtl`},play:async({canvasElement:e})=>{let t=await p(e);await l.tab(),await l.keyboard(`{ArrowLeft}`),await t.updateComplete,c(t.value).toBe(`windows`)}},E=[`Playground`,`Default`,`Preselected`,`Horizontal`,`Sizes`,`Disabled`,`InForm`,`Rtl`,`Glass`,`Keyboard`,`KeyboardRtl`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground({ orientation: ["vertical", "horizontal"], disabled: false }, [
    "pl-change",
  ]),
  render: ({ orientation, disabled }) => radioGroup(orientation, disabled),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-radio-group id="control" label="Open folders in" style=\${pad}>
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
      <pl-radio value="split" disabled>Split view</pl-radio>
    </pl-radio-group>
  \`,
}`,..._.parameters?.docs?.source},description:{story:"A radio marked `checked` is the starting choice.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-radio-group
      id="control"
      label="Open folders in"
      orientation="horizontal"
      style=\${pad}
    >
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
      <pl-radio value="split">Split view</pl-radio>
    </pl-radio-group>
  \`,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display:flex;gap:var(--pl-space-8);\${pad}">
      \${(["md", "lg", "xl"] as const).map(
        (size) => html\`
          <pl-radio-group label="Size \${size}">
            <pl-radio size=\${size} value="a">\${size} off</pl-radio>
            <pl-radio size=\${size} value="b" checked>\${size} on</pl-radio>
            <pl-radio size=\${size} value="c" disabled
              >\${size} disabled</pl-radio
            >
          </pl-radio-group>
        \`,
      )}
    </div>
  \`,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-radio-group id="control" label="Open folders in" disabled style=\${pad}>
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
    </pl-radio-group>
  \`,
}`,...b.parameters?.docs?.source},description:{story:`A disabled group keeps its choice visible and gives no feedback.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style=\${pad}>
      <fieldset id="fieldset" style="border:0;padding:0;margin:0">
        <pl-radio-group
          id="control"
          name="open"
          label="Open folders in"
          required
        >
          <pl-radio value="tabs">Tabs</pl-radio>
          <pl-radio value="windows" checked>New windows</pl-radio>
        </pl-radio-group>
        <pl-radio-group id="other" name="size" label="Size" required>
          <pl-radio value="s">Small</pl-radio>
          <pl-radio value="l">Large</pl-radio>
        </pl-radio-group>
      </fieldset>
    </form>
  \`,
}`,...x.parameters?.docs?.source},description:{story:`The group submits name=value, resets to the checked radio and follows a fieldset.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ render, globals: { dir: "rtl" } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-radio-group label="Open folders in" style=\${pad}>
      <pl-radio value="tabs" checked>Tabs</pl-radio>
      <pl-radio value="windows">New windows</pl-radio>
      <pl-radio value="split" disabled>Split view</pl-radio>
    </pl-radio-group>
  \`,
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    expect(el.value).toBe("");
    await userEvent.tab();
    expect(el.querySelector("[value=tabs]")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await el.updateComplete;
    expect(el.value).toBe("windows");
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await el.updateComplete;
    expect(el.value).toBe("split");
  },
}`,...w.parameters?.docs?.source},description:{story:`Tab enters on the first radio; the arrows move and choose, and wrap.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render,
  globals: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowLeft}");
    await el.updateComplete;
    expect(el.value).toBe("windows");
  },
}`,...T.parameters?.docs?.source},description:{story:`Under right-to-left, the arrow keys follow the visual direction.`,...T.parameters?.docs?.description}}}})))()}D();export{g as Default,b as Disabled,C as Glass,v as Horizontal,x as InForm,w as Keyboard,T as KeyboardRtl,h as Playground,_ as Preselected,S as Rtl,y as Sizes,E as __namedExportsOrder,u as default};