import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{n as r}from"./button-CwBVBUmn.js";import{n as i,t as a}from"./under-glass-omdZExaG.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{n as c,t as l}from"./isolate-Dw2Yrcnw.js";import{t as u}from"./empty-DmfiOnNX.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),r(),u(),l(),a(),s(),d={title:`Feedback/Empty`,component:`pl-empty`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f=t`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2"
  />
</svg>`,p=(e=!1)=>t`<pl-empty>
    ${f}
    <strong slot="title">No projects</strong>
    <span slot="description"
      >${c(e,`Projects you create appear here. Create one to get started.`)}</span
    >
    <pl-button slot="action" variant="primary" size="lg"
      >Create project</pl-button
    >
  </pl-empty>`,m={...o({heading:`No results`,description:`Try a different search.`}),render:({heading:e,description:n})=>t`<pl-empty
      ><strong slot="title">${e}</strong
      ><span slot="description">${n}</span></pl-empty
    >`},h={render:()=>p()},g={render:()=>t`<pl-empty><strong slot="title">No results</strong></pl-empty>`},_={render:()=>t`<pl-empty>
      <strong slot="title">No messages</strong>
      <span slot="description">Messages you receive appear here.</span>
    </pl-empty>`},v={render:()=>p(!0),globals:{dir:`rtl`}},y={render:()=>i(p()),globals:{material:`glass`,theme:`dark`,contrast:`more`}},b=[`Playground`,`Default`,`TitleOnly`,`WithoutIcon`,`Rtl`,`Glass`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground({
    heading: "No results",
    description: "Try a different search.",
  }),
  render: ({ heading, description }) =>
    html\`<pl-empty
      ><strong slot="title">\${heading}</strong
      ><span slot="description">\${description}</span></pl-empty
    >\`,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render: () => full() }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-empty><strong slot="title">No results</strong></pl-empty>\`,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-empty>
      <strong slot="title">No messages</strong>
      <span slot="description">Messages you receive appear here.</span>
    </pl-empty>\`,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => full(true),
  globals: { dir: "rtl" },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(full()),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...y.parameters?.docs?.source}}}})))()}x();export{h as Default,y as Glass,m as Playground,v as Rtl,g as TitleOnly,_ as WithoutIcon,b as __namedExportsOrder,d as default};