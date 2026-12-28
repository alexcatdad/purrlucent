import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./under-glass-omdZExaG.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";import{t as l}from"./resizable-cLY4XJVH.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),l(),o(),c(),t(),{expect:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Containers/Resizable`,component:`pl-resizable`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=e=>r`<div
    style="box-sizing:border-box;padding:var(--pl-space-4);inline-size:min(100%,calc(var(--pl-spacing) * 150))"
  >
    ${e}
  </div>`,m=`block-size:calc(var(--pl-spacing) * 40)`,h=e=>r`<div style="padding:var(--pl-pad-panel);overflow-wrap:anywhere">
    ${e}
  </div>`,g={...s({orientation:[`horizontal`,`vertical`]},[`pl-resize`]),render:({orientation:e})=>p(r`<pl-resizable orientation=${e} style=${m}
        ><pl-resizable-panel size="30" min="15"
          >${h(`Library`)}</pl-resizable-panel
        ><pl-resizable-handle label="Resize library"></pl-resizable-handle
        ><pl-resizable-panel min="15"
          >${h(`Document`)}</pl-resizable-panel
        ></pl-resizable
      >`)},_={render:()=>p(r`<pl-resizable id="group" style=${m}>
        <pl-resizable-panel size="30" min="15"
          >${h(`Library`)}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize library"></pl-resizable-handle>
        <pl-resizable-panel min="15">${h(`Document`)}</pl-resizable-panel>
      </pl-resizable>`)},v={render:()=>p(r`<pl-resizable id="group" orientation="vertical" style=${m}>
        <pl-resizable-panel size="40" min="15"
          >${h(`Editor`)}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize editor"></pl-resizable-handle>
        <pl-resizable-panel min="15">${h(`Console`)}</pl-resizable-panel>
      </pl-resizable>`)},y={render:()=>p(r`<pl-resizable id="group" style=${m}>
        <pl-resizable-panel size="25" min="15"
          >${h(`Folders`)}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize folders"></pl-resizable-handle>
        <pl-resizable-panel min="20">${h(`Messages`)}</pl-resizable-panel>
        <pl-resizable-handle label="Resize messages"></pl-resizable-handle>
        <pl-resizable-panel size="30" min="15"
          >${h(`Message`)}</pl-resizable-panel
        >
      </pl-resizable>`)},b={render:()=>p(r`<pl-resizable id="group" style=${m}>
        <pl-resizable-panel size="30" min="20" max="60"
          >${h(`20 to 60`)}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize panel"></pl-resizable-handle>
        <pl-resizable-panel min="20">${h(`At least 20`)}</pl-resizable-panel>
      </pl-resizable>`)},x={render:()=>p(r`<pl-resizable id="group" style=${m}>
        <pl-resizable-panel id="library" size="25" min="15" collapsible
          >${h(`Library`)}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize library"></pl-resizable-handle>
        <pl-resizable-panel min="15">${h(`Document`)}</pl-resizable-panel>
      </pl-resizable>`)},S={render:()=>p(r`<pl-resizable id="group" style=${m}>
        <pl-resizable-panel size="30">${h(`Fixed`)}</pl-resizable-panel>
        <pl-resizable-handle
          label="Resize fixed"
          disabled
        ></pl-resizable-handle>
        <pl-resizable-panel>${h(`Rest`)}</pl-resizable-panel>
      </pl-resizable>`)},C={render:()=>p(r`<pl-resizable id="group" style=${m}>
        <pl-resizable-panel size="30" min="15"
          >${h(`Library`)}</pl-resizable-panel
        >
        <pl-resizable-handle
          id="handle"
          label="Resize library"
        ></pl-resizable-handle>
        <pl-resizable-panel min="15">${h(`Document`)}</pl-resizable-panel>
      </pl-resizable>`),play:async({canvasElement:e})=>{let t=e.querySelector(`#group`),n=e.querySelector(`#handle`);await t.updateComplete,u(n.getAttribute(`role`)).toBe(`separator`),n.focus(),await d.keyboard(`{ArrowRight}{ArrowRight}{ArrowLeft}`),u(t.sizes).toEqual([31,69]),await d.keyboard(`{End}`),u(t.sizes).toEqual([85,15]),await d.keyboard(`{Home}`),u(t.sizes).toEqual([15,85])}},w={render:()=>p(r`<pl-resizable id="group" style=${m}>
        <pl-resizable-panel size="30" min="15"
          >${h(`Library`)}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize library"></pl-resizable-handle>
        <pl-resizable-panel min="15">${h(`Document`)}</pl-resizable-panel>
      </pl-resizable>`),globals:{dir:`rtl`}},T={render:()=>a(p(r`<pl-resizable id="group" style=${m}>
          <pl-resizable-panel size="30" min="15"
            >${h(`Library`)}</pl-resizable-panel
          >
          <pl-resizable-handle label="Resize library"></pl-resizable-handle>
          <pl-resizable-panel min="15">${h(`Document`)}</pl-resizable-panel>
        </pl-resizable>`)),globals:{material:`glass`,theme:`dark`,contrast:`more`}},E=[`Playground`,`Default`,`Vertical`,`ThreePanels`,`Limits`,`Collapsible`,`Disabled`,`Keyboard`,`Rtl`,`Glass`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...playground({ orientation: ["horizontal", "vertical"] }, ["pl-resize"]),
  render: ({ orientation }) =>
    frame(
      html\`<pl-resizable orientation=\${orientation} style=\${groupStyle}
        ><pl-resizable-panel size="30" min="15"
          >\${pane("Library")}</pl-resizable-panel
        ><pl-resizable-handle label="Resize library"></pl-resizable-handle
        ><pl-resizable-panel min="15"
          >\${pane("Document")}</pl-resizable-panel
        ></pl-resizable
      >\`,
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" style=\${groupStyle}>
        <pl-resizable-panel size="30" min="15"
          >\${pane("Library")}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize library"></pl-resizable-handle>
        <pl-resizable-panel min="15">\${pane("Document")}</pl-resizable-panel>
      </pl-resizable>\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" orientation="vertical" style=\${groupStyle}>
        <pl-resizable-panel size="40" min="15"
          >\${pane("Editor")}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize editor"></pl-resizable-handle>
        <pl-resizable-panel min="15">\${pane("Console")}</pl-resizable-panel>
      </pl-resizable>\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" style=\${groupStyle}>
        <pl-resizable-panel size="25" min="15"
          >\${pane("Folders")}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize folders"></pl-resizable-handle>
        <pl-resizable-panel min="20">\${pane("Messages")}</pl-resizable-panel>
        <pl-resizable-handle label="Resize messages"></pl-resizable-handle>
        <pl-resizable-panel size="30" min="15"
          >\${pane("Message")}</pl-resizable-panel
        >
      </pl-resizable>\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" style=\${groupStyle}>
        <pl-resizable-panel size="30" min="20" max="60"
          >\${pane("20 to 60")}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize panel"></pl-resizable-handle>
        <pl-resizable-panel min="20">\${pane("At least 20")}</pl-resizable-panel>
      </pl-resizable>\`,
    ),
}`,...b.parameters?.docs?.source},description:{story:`Each panel keeps to its own minimum and maximum.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" style=\${groupStyle}>
        <pl-resizable-panel id="library" size="25" min="15" collapsible
          >\${pane("Library")}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize library"></pl-resizable-handle>
        <pl-resizable-panel min="15">\${pane("Document")}</pl-resizable-panel>
      </pl-resizable>\`,
    ),
}`,...x.parameters?.docs?.source},description:{story:`Enter on the divider collapses the library; Enter again restores it.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" style=\${groupStyle}>
        <pl-resizable-panel size="30">\${pane("Fixed")}</pl-resizable-panel>
        <pl-resizable-handle
          label="Resize fixed"
          disabled
        ></pl-resizable-handle>
        <pl-resizable-panel>\${pane("Rest")}</pl-resizable-panel>
      </pl-resizable>\`,
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" style=\${groupStyle}>
        <pl-resizable-panel size="30" min="15"
          >\${pane("Library")}</pl-resizable-panel
        >
        <pl-resizable-handle
          id="handle"
          label="Resize library"
        ></pl-resizable-handle>
        <pl-resizable-panel min="15">\${pane("Document")}</pl-resizable-panel>
      </pl-resizable>\`,
    ),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector<PlResizable>("#group")!;
    const handle = canvasElement.querySelector<HTMLElement>("#handle")!;
    await group.updateComplete;
    expect(handle.getAttribute("role")).toBe("separator");
    handle.focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowLeft}");
    expect(group.sizes).toEqual([31, 69]);
    await userEvent.keyboard("{End}");
    expect(group.sizes).toEqual([85, 15]);
    await userEvent.keyboard("{Home}");
    expect(group.sizes).toEqual([15, 85]);
  },
}`,...C.parameters?.docs?.source},description:{story:`Arrow keys move the divider by one percent; Home and End go to its limits.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-resizable id="group" style=\${groupStyle}>
        <pl-resizable-panel size="30" min="15"
          >\${pane("Library")}</pl-resizable-panel
        >
        <pl-resizable-handle label="Resize library"></pl-resizable-handle>
        <pl-resizable-panel min="15">\${pane("Document")}</pl-resizable-panel>
      </pl-resizable>\`,
    ),
  globals: { dir: "rtl" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      frame(
        html\`<pl-resizable id="group" style=\${groupStyle}>
          <pl-resizable-panel size="30" min="15"
            >\${pane("Library")}</pl-resizable-panel
          >
          <pl-resizable-handle label="Resize library"></pl-resizable-handle>
          <pl-resizable-panel min="15">\${pane("Document")}</pl-resizable-panel>
        </pl-resizable>\`,
      ),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...T.parameters?.docs?.source}}}})))()}D();export{x as Collapsible,_ as Default,S as Disabled,T as Glass,C as Keyboard,b as Limits,g as Playground,w as Rtl,y as ThreePanels,v as Vertical,E as __namedExportsOrder,f as default};