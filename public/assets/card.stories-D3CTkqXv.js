import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{i as r,n as i}from"./iframe-Cod5QeOj.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./under-glass-omdZExaG.js";import{n as c,t as l}from"./playground-Dyv60RE3.js";import{n as u,t as d}from"./isolate-Dw2Yrcnw.js";import{t as f}from"./card-Ct3ZPRDt.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{i(),n(),a(),f(),d(),s(),l(),p={title:`Cards & Lists/Card`,component:`pl-card`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},m=e=>t`<div style="padding:var(--pl-space-4);max-inline-size:28rem">
    ${e}
  </div>`,h=(e=!1)=>t`<pl-card pl-texture=${r()}>
    <strong slot="title">Team plan</strong>
    <span slot="description">${u(e,`Billed every month.`)}</span>
    <pl-button slot="actions">Edit</pl-button>
    ${u(e,`Five members share this plan. Each member can create projects and invite guests.`)}
    <pl-button slot="footer">Cancel plan</pl-button>
    <pl-button slot="footer" variant="primary">Add member</pl-button>
  </pl-card>`,g={...c({heading:`Team plan`,description:`Billed every month.`,content:`Five members share this plan.`}),render:({heading:e,description:n,content:r})=>m(t`<pl-card
        ><strong slot="title">${e}</strong
        ><span slot="description">${n}</span>${r}</pl-card
      >`)},_={render:()=>m(h())},v={render:()=>m(t`<pl-card>Storage is used for projects and backups.</pl-card>`)},y={render:()=>m(t`<pl-card>
        <strong slot="title">Notifications</strong>
        <span slot="description">Choose what you hear about.</span>
      </pl-card>`)},b={render:()=>m(h(!0)),globals:{dir:`rtl`}},x={render:()=>o(m(h())),globals:{material:`glass`,theme:`dark`,contrast:`more`}},S=[`Playground`,`Default`,`ContentOnly`,`HeaderOnly`,`Rtl`,`Glass`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...playground({
    heading: "Team plan",
    description: "Billed every month.",
    content: "Five members share this plan.",
  }),
  render: ({ heading, description, content }) =>
    frame(
      html\`<pl-card
        ><strong slot="title">\${heading}</strong
        ><span slot="description">\${description}</span>\${content}</pl-card
      >\`,
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ render: () => frame(full()) }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(html\`<pl-card>Storage is used for projects and backups.</pl-card>\`),
}`,...v.parameters?.docs?.source},description:{story:`Sections with nothing in them are hidden and add no padding.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-card>
        <strong slot="title">Notifications</strong>
        <span slot="description">Choose what you hear about.</span>
      </pl-card>\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => frame(full(true)),
  globals: { dir: "rtl" },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(frame(full())),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...x.parameters?.docs?.source},description:{story:`The card is a content surface, so glass leaves it solid.`,...x.parameters?.docs?.description}}}})))()}C();export{v as ContentOnly,_ as Default,x as Glass,y as HeaderOnly,g as Playground,b as Rtl,S as __namedExportsOrder,p as default};