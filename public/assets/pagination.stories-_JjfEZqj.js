import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./pagination-DEr730jW.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),a(),s(),t(),{expect:c,userEvent:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d={title:`Navigation/Pagination`,component:`pl-pagination`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f=()=>r`
  <pl-pagination id="control" page="1" total="5"></pl-pagination>
`,p=()=>r`
  <pl-pagination id="control" page="10" total="20"></pl-pagination>
`,m=async e=>{let t=e.querySelector(`#control`);return await t.updateComplete,t},h={...o({total:[10,3,20]},[`pl-change`]),render:({total:e})=>r`<pl-pagination label="Results" total=${e}></pl-pagination>`},g={render:f},_={render:p},v={render:p,globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},y={render:p,globals:{theme:`light`}},b={render:p,globals:{theme:`dark`}},x={render:p,globals:{contrast:`more`}},S={render:()=>r`
    <pl-pagination id="control" page="20" total="20"></pl-pagination>
  `},C={render:()=>r`
    <pl-pagination
      id="control"
      page="3"
      total="12"
      href-template="#/posts?page={page}"
    ></pl-pagination>
  `},w={render:p,globals:{dir:`rtl`}},T={render:f,play:async({canvasElement:e})=>{let t=await m(e);c(t.page).toBe(1),[...t.shadowRoot.querySelectorAll(`[part="page"]`)].find(e=>e.textContent?.trim()===`2`).focus(),await l.keyboard(`{Enter}`),await u(()=>c(t.page).toBe(2))}},E=[`Playground`,`Default`,`Many`,`Glass`,`Light`,`Dark`,`MoreContrast`,`LastPage`,`Links`,`Rtl`,`Keyboard`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground({ total: [10, 3, 20] }, ["pl-change"]),
  render: ({ total }) =>
    html\`<pl-pagination label="Results" total=\${total}></pl-pagination>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ render: long }`,..._.parameters?.docs?.source},description:{story:`More pages than fit: the first and last stay, and the middle gives way to ellipses.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: long,
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: long, globals: { theme: "light" } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render: long, globals: { theme: "dark" } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: long,
  globals: { contrast: "more" },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-pagination id="control" page="20" total="20"></pl-pagination>
  \`,
}`,...S.parameters?.docs?.source},description:{story:`At the last page Next is disabled.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-pagination
      id="control"
      page="3"
      total="12"
      href-template="#/posts?page={page}"
    ></pl-pagination>
  \`,
}`,...C.parameters?.docs?.source},description:{story:"With `href-template` the pages are links, so each has an address.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ render: long, globals: { dir: "rtl" } }`,...w.parameters?.docs?.source},description:{story:`Under right-to-left the row mirrors and the arrows swap sides.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    expect(el.page).toBe(1);
    // Tab does not reliably reach a control inside a shadow root here: focus it.
    const pages = [
      ...el.shadowRoot!.querySelectorAll<HTMLElement>('[part="page"]'),
    ];
    pages.find((p) => p.textContent?.trim() === "2")!.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(el.page).toBe(2));
  },
}`,...T.parameters?.docs?.source},description:{story:`Focus a page and press Enter: the page changes.`,...T.parameters?.docs?.description}}}})))()}D();export{b as Dark,g as Default,v as Glass,T as Keyboard,S as LastPage,y as Light,C as Links,_ as Many,x as MoreContrast,h as Playground,w as Rtl,E as __namedExportsOrder,d as default};