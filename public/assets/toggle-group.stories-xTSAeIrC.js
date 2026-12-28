import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{t as s}from"./toggle-group-BAkm_s8a.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),i(),s(),o(),t(),{expect:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u={title:`Actions/Toggle Group`,component:`pl-toggle-group`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},d=(e,t)=>r`
  <pl-toggle-group
    id="control"
    label="Calendar range"
    ?fit-content=${e}
    ?disabled=${t}
  >
    <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
    <pl-toggle-group-item value="week">Week</pl-toggle-group-item>
    <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
  </pl-toggle-group>
`,f=async e=>{let t=e.querySelector(`#control`);return await t.updateComplete,t},p=()=>d(!1,!1),m={...a({fitContent:!1,disabled:!1},[`pl-change`]),render:({fitContent:e,disabled:t})=>d(e,t)},h={render:p},g={render:()=>r`
    <div style="max-inline-size: 20rem; padding: var(--pl-space-4)">
      <pl-toggle-group id="control" label="Source" fit-content>
        <pl-toggle-group-item value="all">All 4.1k</pl-toggle-group-item>
        <pl-toggle-group-item value="tapas">Tapas 1.2k</pl-toggle-group-item>
        <pl-toggle-group-item value="webtoon">Webtoon 980</pl-toggle-group-item>
        <pl-toggle-group-item value="tappytoon"
          >Tappytoon 640</pl-toggle-group-item
        >
        <pl-toggle-group-item value="toomics">Toomics 410</pl-toggle-group-item>
        <pl-toggle-group-item value="other">Other 12</pl-toggle-group-item>
      </pl-toggle-group>
    </div>
  `},_={render:()=>r`
    <pl-toggle-group id="control" label="Calendar range">
      <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
      <pl-toggle-group-item value="week">Week</pl-toggle-group-item>
      <pl-toggle-group-item value="month" selected>Month</pl-toggle-group-item>
    </pl-toggle-group>
  `},v={render:p,globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},y={render:p,globals:{theme:`light`}},b={render:p,globals:{theme:`dark`}},x={render:p,globals:{contrast:`more`}},S={render:()=>r`
    <pl-toggle-group id="control" label="Calendar range" disabled>
      <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
      <pl-toggle-group-item value="week" selected>Week</pl-toggle-group-item>
      <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
    </pl-toggle-group>
  `},C={render:()=>r`
    <pl-toggle-group id="control" label="Calendar range">
      <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
      <pl-toggle-group-item value="week" disabled>Week</pl-toggle-group-item>
      <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
    </pl-toggle-group>
  `},w={render:()=>r`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset id="fieldset" style="border:0;padding:0;margin:0">
        <pl-toggle-group id="control" name="range" label="Calendar range">
          <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
          <pl-toggle-group-item value="week" selected
            >Week</pl-toggle-group-item
          >
          <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
        </pl-toggle-group>
      </fieldset>
    </form>
  `},T=e=>r`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d=${e} />
  </svg>`,E={render:()=>r`
    <pl-toggle-group id="control" label="Text alignment">
      <pl-toggle-group-item value="left" aria-label="Align left"
        >${T(`M4 6h16M4 12h10M4 18h14`)}</pl-toggle-group-item
      >
      <pl-toggle-group-item value="center" aria-label="Align center"
        >${T(`M4 6h16M7 12h10M5 18h14`)}</pl-toggle-group-item
      >
      <pl-toggle-group-item value="right" aria-label="Align right"
        >${T(`M4 6h16M10 12h10M6 18h14`)}</pl-toggle-group-item
      >
    </pl-toggle-group>
  `},D={render:p,globals:{dir:`rtl`}},O={render:p,play:async({canvasElement:e})=>{let t=await f(e);c(t.value).toBe(`day`),await l.tab(),await l.keyboard(`{ArrowRight}`),await t.updateComplete,c(t.value).toBe(`week`),c(t.querySelector(`[value=week]`)).toHaveFocus()}},k={render:p,globals:{dir:`rtl`},play:async({canvasElement:e})=>{let t=await f(e);await l.tab(),await l.keyboard(`{ArrowLeft}`),await t.updateComplete,c(t.value).toBe(`week`)}},A={render:p,play:async({canvasElement:e})=>{let t=await f(e),n=[];t.addEventListener(`pl-change`,e=>e.preventDefault()),t.addEventListener(`input`,()=>n.push(`input`)),t.addEventListener(`change`,()=>n.push(`change`)),await l.click(t.querySelector(`[value=week]`)),await t.updateComplete,c(t.value).toBe(`day`),c(n).toEqual([])}},j=[`Playground`,`Default`,`FitContent`,`Preselected`,`Glass`,`Light`,`Dark`,`MoreContrast`,`Disabled`,`DisabledItem`,`InForm`,`Icons`,`Rtl`,`Keyboard`,`KeyboardRtl`,`Cancelable`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground({ fitContent: false, disabled: false }, ["pl-change"]),
  render: ({ fitContent, disabled }) => toggleGroup(fitContent, disabled),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="max-inline-size: 20rem; padding: var(--pl-space-4)">
      <pl-toggle-group id="control" label="Source" fit-content>
        <pl-toggle-group-item value="all">All 4.1k</pl-toggle-group-item>
        <pl-toggle-group-item value="tapas">Tapas 1.2k</pl-toggle-group-item>
        <pl-toggle-group-item value="webtoon">Webtoon 980</pl-toggle-group-item>
        <pl-toggle-group-item value="tappytoon"
          >Tappytoon 640</pl-toggle-group-item
        >
        <pl-toggle-group-item value="toomics">Toomics 410</pl-toggle-group-item>
        <pl-toggle-group-item value="other">Other 12</pl-toggle-group-item>
      </pl-toggle-group>
    </div>
  \`,
}`,...g.parameters?.docs?.source},description:{story:"`fit-content`: items as wide as their text; on a narrow screen the group scrolls sideways.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-toggle-group id="control" label="Calendar range">
      <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
      <pl-toggle-group-item value="week">Week</pl-toggle-group-item>
      <pl-toggle-group-item value="month" selected>Month</pl-toggle-group-item>
    </pl-toggle-group>
  \`,
}`,..._.parameters?.docs?.source},description:{story:"A segment marked `selected` is the starting selection.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render,
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "light" } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render, globals: { contrast: "more" } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-toggle-group id="control" label="Calendar range" disabled>
      <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
      <pl-toggle-group-item value="week" selected>Week</pl-toggle-group-item>
      <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
    </pl-toggle-group>
  \`,
}`,...S.parameters?.docs?.source},description:{story:`A disabled control keeps its selection visible and gives no feedback.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-toggle-group id="control" label="Calendar range">
      <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
      <pl-toggle-group-item value="week" disabled>Week</pl-toggle-group-item>
      <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
    </pl-toggle-group>
  \`,
}`,...C.parameters?.docs?.source},description:{story:`One segment is unavailable: it takes no focus and cannot be selected.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset id="fieldset" style="border:0;padding:0;margin:0">
        <pl-toggle-group id="control" name="range" label="Calendar range">
          <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
          <pl-toggle-group-item value="week" selected
            >Week</pl-toggle-group-item
          >
          <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
        </pl-toggle-group>
      </fieldset>
    </form>
  \`,
}`,...w.parameters?.docs?.source},description:{story:`In a form the group submits its value and follows reset and fieldset.`,...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-toggle-group id="control" label="Text alignment">
      <pl-toggle-group-item value="left" aria-label="Align left"
        >\${icon("M4 6h16M4 12h10M4 18h14")}</pl-toggle-group-item
      >
      <pl-toggle-group-item value="center" aria-label="Align center"
        >\${icon("M4 6h16M7 12h10M5 18h14")}</pl-toggle-group-item
      >
      <pl-toggle-group-item value="right" aria-label="Align right"
        >\${icon("M4 6h16M10 12h10M6 18h14")}</pl-toggle-group-item
      >
    </pl-toggle-group>
  \`,
}`,...E.parameters?.docs?.source},description:{story:"Icon-only segments: each item has an `aria-label`, and the svg is hidden.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ render, globals: { dir: "rtl" } }`,...D.parameters?.docs?.source},description:{story:`Under right-to-left the group mirrors.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    expect(el.value).toBe("day");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await el.updateComplete;
    expect(el.value).toBe("week");
    expect(el.querySelector("[value=week]")).toHaveFocus();
  },
}`,...O.parameters?.docs?.source},description:{story:`Tab enters on the selected segment, and ArrowRight selects the next.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render,
  globals: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowLeft}");
    await el.updateComplete;
    expect(el.value).toBe("week");
  },
}`,...k.parameters?.docs?.source},description:{story:`Under right-to-left, the arrow keys follow the visual direction.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    const native: string[] = [];
    el.addEventListener("pl-change", (event) => event.preventDefault());
    el.addEventListener("input", () => native.push("input"));
    el.addEventListener("change", () => native.push("change"));
    await userEvent.click(el.querySelector("[value=week]")!);
    await el.updateComplete;
    expect(el.value).toBe("day");
    expect(native).toEqual([]);
  },
}`,...A.parameters?.docs?.source},description:{story:`A listener that calls preventDefault on pl-change keeps the selection and fires no input or change.`,...A.parameters?.docs?.description}}}})))()}M();export{A as Cancelable,b as Dark,h as Default,S as Disabled,C as DisabledItem,g as FitContent,v as Glass,E as Icons,w as InForm,O as Keyboard,k as KeyboardRtl,y as Light,x as MoreContrast,m as Playground,_ as Preselected,D as Rtl,j as __namedExportsOrder,u as default};