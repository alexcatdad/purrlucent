import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{i as r,n as i}from"./iframe-Cod5QeOj.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./under-glass-omdZExaG.js";import{n as c,t as l}from"./playground-Dyv60RE3.js";import{t as u}from"./item-F5k3p4Fn.js";var d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{i(),n(),a(),u(),s(),l(),d={title:`Cards & Lists/Item`,component:`pl-item`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f=e=>t`<div style="max-inline-size:32rem">${e}</div>`,p=t`<svg slot="media" viewBox="0 0 24 24" aria-hidden="true">
  <g
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
  >
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path
      d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2"
    />
  </g>
</svg>`,m={...c({heading:`Quarterly report`,description:`Edited yesterday`}),render:({heading:e,description:n})=>f(t`<pl-item
        >${p}<strong slot="title">${e}</strong
        ><span slot="description">${n}</span></pl-item
      >`)},h={render:()=>f(t`<pl-item pl-texture=${r()}>
        ${p}
        <strong slot="title">Quarterly report</strong>
        <span slot="description">Edited yesterday</span>
        <pl-button slot="actions">Share</pl-button>
      </pl-item>`)},g={render:()=>f(t`<pl-item pl-texture=${r()} href="#report">
        ${p}
        <strong slot="title">Quarterly report</strong>
        <span slot="description">Edited yesterday</span>
        <pl-button slot="actions">Share</pl-button>
      </pl-item>`)},_={render:()=>f(t`<pl-item><span slot="title">Settings</span></pl-item>`)},v={render:()=>f(t`<div role="list">
        ${[`Budget`,`Roadmap`,`Notes`].map(e=>t`<pl-item role="listitem" href="#${e}">
              <span slot="title">${e}</span>
              <span slot="description">Last opened today</span>
            </pl-item>`)}
      </div>`)},y={render:()=>f(t`<pl-item pl-texture=${r()} href="#long">
        ${p}
        <span slot="title"
          >A title that is long enough that it has to wrap onto a second
          line</span
        >
        <span slot="description"
          >A description that is also long enough to wrap, with a veryveryvery
          longwordthatmustbreak inside it</span
        >
        <pl-button slot="actions">Share</pl-button>
      </pl-item>`)},b={render:()=>f(t`<pl-item pl-texture=${r()} href="#report">
        ${p}
        <strong slot="title">Quarterly report</strong>
        <span slot="description">Edited yesterday</span>
        <pl-button slot="actions">Share</pl-button>
      </pl-item>`),globals:{dir:`rtl`}},x={render:()=>o(f(t`<pl-item href="#report">
          ${p}
          <strong slot="title">Quarterly report</strong>
          <span slot="description">Edited yesterday</span>
        </pl-item>`)),globals:{material:`glass`,theme:`dark`,contrast:`more`}},S=[`Playground`,`Default`,`Link`,`TitleOnly`,`List`,`LongText`,`Rtl`,`Glass`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground({
    heading: "Quarterly report",
    description: "Edited yesterday",
  }),
  render: ({ heading, description }) =>
    list(
      html\`<pl-item
        >\${doc}<strong slot="title">\${heading}</strong
        ><span slot="description">\${description}</span></pl-item
      >\`,
    ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    list(
      html\`<pl-item pl-texture=\${previewTexture()}>
        \${doc}
        <strong slot="title">Quarterly report</strong>
        <span slot="description">Edited yesterday</span>
        <pl-button slot="actions">Share</pl-button>
      </pl-item>\`,
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    list(
      html\`<pl-item pl-texture=\${previewTexture()} href="#report">
        \${doc}
        <strong slot="title">Quarterly report</strong>
        <span slot="description">Edited yesterday</span>
        <pl-button slot="actions">Share</pl-button>
      </pl-item>\`,
    ),
}`,...g.parameters?.docs?.source},description:{story:`The whole row is one link; the button stays separate.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    list(html\`<pl-item><span slot="title">Settings</span></pl-item>\`),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    list(
      html\`<div role="list">
        \${["Budget", "Roadmap", "Notes"].map(
          (name) =>
            html\`<pl-item role="listitem" href="#\${name}">
              <span slot="title">\${name}</span>
              <span slot="description">Last opened today</span>
            </pl-item>\`,
        )}
      </div>\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    list(
      html\`<pl-item pl-texture=\${previewTexture()} href="#long">
        \${doc}
        <span slot="title"
          >A title that is long enough that it has to wrap onto a second
          line</span
        >
        <span slot="description"
          >A description that is also long enough to wrap, with a veryveryvery
          longwordthatmustbreak inside it</span
        >
        <pl-button slot="actions">Share</pl-button>
      </pl-item>\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    list(
      html\`<pl-item pl-texture=\${previewTexture()} href="#report">
        \${doc}
        <strong slot="title">Quarterly report</strong>
        <span slot="description">Edited yesterday</span>
        <pl-button slot="actions">Share</pl-button>
      </pl-item>\`,
    ),
  globals: { dir: "rtl" },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      list(
        html\`<pl-item href="#report">
          \${doc}
          <strong slot="title">Quarterly report</strong>
          <span slot="description">Edited yesterday</span>
        </pl-item>\`,
      ),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...x.parameters?.docs?.source}}}})))()}C();export{h as Default,x as Glass,g as Link,v as List,y as LongText,m as Playground,b as Rtl,_ as TitleOnly,S as __namedExportsOrder,d as default};