import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./button-CwBVBUmn.js";import{t as o}from"./popover-oJ_FS-AS.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),a(),o(),c(),t(),{expect:l,userEvent:u}=__STORYBOOK_MODULE_TEST__,d={title:`Dialogs/Popover`,component:`pl-popover`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f=r`<strong style="display:block">Sharing</strong>
  <p style="margin:var(--pl-space-1) 0 var(--pl-space-3)">
    Anyone with the link can view.
  </p>
  <pl-button size="md">Copy link</pl-button>`,p=e=>r`<div
    style="display:grid;justify-items:center;padding:calc(var(--pl-spacing) * 45) var(--pl-space-10)"
  >
    ${e}
  </div>`,m=e=>r`<pl-popover
    id=${e.id??`popover`}
    label=${e.label??`Sharing`}
    placement=${e.placement??`bottom`}
    align=${e.align??`center`}
    ?open=${e.open??!1}
  >
    <pl-button
      slot="trigger"
      style=${e.align?`inline-size:calc(var(--pl-spacing) * 60)`:``}
      >Show popover</pl-button
    >
    ${f}
  </pl-popover>`,h={...s({placement:[`bottom`,`top`,`start`,`end`],align:[`center`,`start`,`end`]},[`pl-toggle`]),render:({placement:e,align:t})=>p(m({placement:e,align:t}))},g={render:()=>p(m({}))},_=e=>({render:()=>p(m({placement:e})),play:async({canvasElement:e})=>{let t=e.querySelector(`#popover`);await t.updateComplete,await u.click(t.querySelector(`pl-button`)),await t.updateComplete,l(t.open).toBe(!0)}}),v=_(`bottom`),y=_(`top`),b=_(`start`),x=_(`end`),S={render:()=>p(m({align:`start`,open:!0}))},C={render:()=>p(m({align:`end`,open:!0}))},w={render:()=>p(m({align:`start`,open:!0})),globals:{dir:`rtl`}},T={render:()=>p(r`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 60) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        ${[`top`,`bottom`,`start`,`end`].map(e=>m({id:e,placement:e,open:!0,label:`Sharing, ${e}`}))}
      </div>`)},E={render:()=>p(m({placement:`start`,open:!0})),globals:{dir:`rtl`}},D={render:()=>p(m({open:!0})),globals:{material:`glass`,theme:`dark`,contrast:`more`}},O=[`Playground`,`Default`,`Open`,`OpenTop`,`OpenStart`,`OpenEnd`,`AlignStart`,`AlignEnd`,`AlignStartRtl`,`Placements`,`Rtl`,`Glass`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      placement: ["bottom", "top", "start", "end"],
      align: ["center", "start", "end"],
    },
    ["pl-toggle"],
  ),
  render: ({ placement, align }) => stage(popover({ placement, align })),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => stage(popover({})),
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`opened("bottom")`,...v.parameters?.docs?.source},description:{story:`Opens below the trigger.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`opened("top")`,...y.parameters?.docs?.source},description:{story:`Opens above the trigger.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`opened("start")`,...b.parameters?.docs?.source},description:{story:`Opens at the start side of the trigger.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`opened("end")`,...x.parameters?.docs?.source},description:{story:`Opens at the end side of the trigger.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => stage(popover({ align: "start", open: true })),
}`,...S.parameters?.docs?.source},description:{story:`The panel lines up with the start edge of a wide trigger instead of its middle.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => stage(popover({ align: "end", open: true })),
}`,...C.parameters?.docs?.source},description:{story:`The panel lines up with the end edge of a wide trigger.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => stage(popover({ align: "start", open: true })),
  globals: { dir: "rtl" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    stage(
      html\`<div
        style="display:grid;grid-template-columns:repeat(2,max-content);gap:calc(var(--pl-spacing) * 60) calc(var(--pl-spacing) * 70);justify-content:center"
      >
        \${(["top", "bottom", "start", "end"] as const).map((placement) =>
          popover({
            id: placement,
            placement,
            open: true,
            label: \`Sharing, \${placement}\`,
          }),
        )}
      </div>\`,
    ),
}`,...T.parameters?.docs?.source},description:{story:`One popover per side, all open. Opening one later closes the others.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => stage(popover({ placement: "start", open: true })),
  globals: { dir: "rtl" },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => stage(popover({ open: true })),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...D.parameters?.docs?.source}}}})))()}k();export{C as AlignEnd,S as AlignStart,w as AlignStartRtl,g as Default,D as Glass,v as Open,x as OpenEnd,b as OpenStart,y as OpenTop,T as Placements,h as Playground,E as Rtl,O as __namedExportsOrder,d as default};