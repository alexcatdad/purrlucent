import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{n as c,t as l}from"./isolate-Dw2Yrcnw.js";import{n as u}from"./menu-DO6RM3qu.js";import{t as d}from"./context-menu-BQNttbtj.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),i(),l(),a(),u(),d(),s(),t(),{expect:f,userEvent:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h={title:`Menus/Context Menu`,component:`pl-context-menu`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},g=e=>r`<div
    style="display:grid;justify-items:start;padding:var(--pl-space-4);min-block-size:calc(var(--pl-spacing) * 90)"
  >
    ${e}
  </div>`,_=(e=!1,t=!1)=>r`
  <pl-context-menu id="context">
    <div
      id="area"
      style="box-sizing:border-box;display:grid;justify-items:start;gap:var(--pl-space-3);inline-size:min(100%, calc(var(--pl-spacing) * 90));padding:var(--pl-space-4);border:1px dashed var(--pl-color-muted-foreground);border-radius:var(--pl-radius-control);color:var(--pl-color-foreground);font:var(--pl-text-sm) var(--pl-font-sans)"
    >
      <pl-button>Report.pdf</pl-button>
      <span
        >${c(t,`Right-click, long-press or press Shift+F10.`)}</span
      >
    </div>
    <pl-menu slot="menu" label="File actions">
      <pl-menu-item>Open</pl-menu-item>
      <pl-menu-item ?disabled=${e}>Rename</pl-menu-item>
      <pl-menu-item id="share">
        Share
        <pl-menu slot="submenu" label="Share">
          <pl-menu-item>Mail</pl-menu-item>
          <pl-menu-item>Copy Link</pl-menu-item>
        </pl-menu>
      </pl-menu-item>
      <pl-menu-separator></pl-menu-separator>
      <pl-menu-item destructive ?disabled=${e}
        >Move to Trash</pl-menu-item
      >
    </pl-menu>
  </pl-context-menu>
`,v=e=>Promise.all([...document.getAnimations(),...[...e.querySelectorAll(`pl-menu`)].flatMap(e=>e.shadowRoot?.getAnimations()??[])].map(e=>e.finished)),y=async e=>{let t=e.querySelector(`pl-context-menu > pl-menu`);await t.updateComplete;let n=e.querySelector(`#area`),r=n.getBoundingClientRect();n.dispatchEvent(new MouseEvent(`contextmenu`,{bubbles:!0,composed:!0,cancelable:!0,clientX:r.left+r.width/4,clientY:r.bottom-1})),await m(()=>f(t.open).toBe(!0)),await t.updateComplete,await v(e)},b={...o({disableEditing:!1},[`pl-open`,`pl-close`,`pl-select`]),render:({disableEditing:e})=>g(_(e))},x={render:()=>g(_())},S={render:()=>g(_()),play:async({canvasElement:e})=>{await y(e)}},C={render:()=>g(_(!0)),play:async({canvasElement:e})=>{await y(e)}},w={render:()=>g(_()),play:async({canvasElement:e})=>{await y(e),e.querySelector(`#share`).focus();let t=getComputedStyle(e).direction===`rtl`;await p.keyboard(t?`{ArrowLeft}`:`{ArrowRight}`),await p.keyboard(`{ArrowDown}`),await v(e)}},T={render:()=>g(_(!1,!0)),globals:{dir:`rtl`},play:async({canvasElement:e})=>{await y(e)}},E={render:()=>g(_()),globals:{material:`glass`,theme:`dark`,contrast:`more`},play:async({canvasElement:e})=>{await y(e)}},D=[`Playground`,`Default`,`Open`,`Disabled`,`Submenu`,`Rtl`,`Glass`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...playground({ disableEditing: false }, [
    "pl-open",
    "pl-close",
    "pl-select",
  ]),
  render: ({ disableEditing }) => stage(region(disableEditing)),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render: () => stage(region()) }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => stage(region()),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...S.parameters?.docs?.source},description:{story:`The menu opens at the pointer; its first item is focused.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => stage(region(true)),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...C.parameters?.docs?.source},description:{story:`Items that cannot be chosen are dimmed and skipped by the keyboard.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => stage(region()),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
    canvasElement.querySelector<HTMLElement>("#share")!.focus();
    const rtl = getComputedStyle(canvasElement).direction === "rtl";
    await userEvent.keyboard(rtl ? "{ArrowLeft}" : "{ArrowRight}");
    await userEvent.keyboard("{ArrowDown}");
    await settled(canvasElement);
  },
}`,...w.parameters?.docs?.source},description:{story:`The Share row opens its submenu beside it, with its second item highlighted.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => stage(region(false, true)),
  globals: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => stage(region()),
  globals: { material: "glass", theme: "dark", contrast: "more" },
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...E.parameters?.docs?.source}}}})))()}O();export{x as Default,C as Disabled,E as Glass,S as Open,b as Playground,T as Rtl,w as Submenu,D as __namedExportsOrder,h as default};