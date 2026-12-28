import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{t as r}from"./spinner-CRv1mkLS.js";import{n as i,t as a}from"./playground-Dyv60RE3.js";import{t as o}from"./marker-Cin1H91G.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),r(),o(),a(),s={title:`Text/Marker`,component:`pl-marker`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},c=e=>t`<div style="max-inline-size:24rem">${e}</div>`,l=t`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M5 12l5 5l10 -10" />
</svg>`,u={...i({label:`Explored 4 files`,variant:[`default`,`border`,`separator`],shimmer:!1}),render:({label:e,variant:n,shimmer:r})=>c(t`<pl-marker variant=${n} ?shimmer=${r}
        >${l}${e}</pl-marker
      >`)},d={render:()=>c(t`<pl-marker>${l}Explored 4 files</pl-marker>`)},f={render:()=>c(t`<pl-marker role="status">
        <pl-spinner slot="icon" size="sm" label="Working"></pl-spinner>
        Searching the codebase
      </pl-marker>`)},p={render:()=>c(t`<pl-marker variant="border"
        >${l}Switched to the review model</pl-marker
      >`)},m={render:()=>c(t`<pl-marker variant="separator">Today</pl-marker>`)},h={render:()=>c(t`<pl-marker shimmer role="status">
        <pl-spinner slot="icon" size="sm" label="Working"></pl-spinner>
        Thinking…
      </pl-marker>`)},g={render:()=>c(t`<pl-marker href="#files">${l}Explored 4 files</pl-marker>`)},_={render:()=>c(t`<pl-marker interactive>${l}Explored 4 files</pl-marker>`)},v={render:()=>t`<div style="max-inline-size:20rem">
      <pl-marker>
        ${l}A status that is long enough that it has to wrap, with a
        veryveryveryverylongwordthatmustbreak inside it
      </pl-marker>
      <pl-marker href="#long" variant="border">
        ${l}A link that is long enough that it has to wrap, with a
        veryveryveryverylongwordthatmustbreak inside it
      </pl-marker>
    </div>`},y={render:()=>c(t`<pl-marker>${l}Explored 4 files</pl-marker>`),globals:{dir:`rtl`}},b=[`Playground`,`Default`,`Status`,`Border`,`Separator`,`Shimmer`,`Link`,`Button`,`LongText`,`Rtl`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...playground({
    label: "Explored 4 files",
    variant: ["default", "border", "separator"],
    shimmer: false,
  }),
  render: ({ label, variant, shimmer }) =>
    wrap(
      html\`<pl-marker variant=\${variant} ?shimmer=\${shimmer}
        >\${check}\${label}</pl-marker
      >\`,
    ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{\n  render: () => wrap(html`<pl-marker>${check}Explored 4 files</pl-marker>`),\n}",...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () =>
    wrap(
      html\`<pl-marker role="status">
        <pl-spinner slot="icon" size="sm" label="Working"></pl-spinner>
        Searching the codebase
      </pl-marker>\`,
    ),
}`,...f.parameters?.docs?.source},description:{story:'An app sets `role="status"` on a row that reports live progress.',...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () =>
    wrap(
      html\`<pl-marker variant="border"
        >\${check}Switched to the review model</pl-marker
      >\`,
    ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => wrap(html\`<pl-marker variant="separator">Today</pl-marker>\`),
}`,...m.parameters?.docs?.source},description:{story:`The label is plain text between two rules; it has no separator role, so it is read.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    wrap(
      html\`<pl-marker shimmer role="status">
        <pl-spinner slot="icon" size="sm" label="Working"></pl-spinner>
        Thinking…
      </pl-marker>\`,
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    wrap(html\`<pl-marker href="#files">\${check}Explored 4 files</pl-marker>\`),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    wrap(html\`<pl-marker interactive>\${check}Explored 4 files</pl-marker>\`),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style="max-inline-size:20rem">
      <pl-marker>
        \${check}A status that is long enough that it has to wrap, with a
        veryveryveryverylongwordthatmustbreak inside it
      </pl-marker>
      <pl-marker href="#long" variant="border">
        \${check}A link that is long enough that it has to wrap, with a
        veryveryveryverylongwordthatmustbreak inside it
      </pl-marker>
    </div>\`,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => wrap(html\`<pl-marker>\${check}Explored 4 files</pl-marker>\`),
  globals: { dir: "rtl" },
}`,...y.parameters?.docs?.source}}}})))()}x();export{p as Border,_ as Button,d as Default,g as Link,v as LongText,u as Playground,y as Rtl,m as Separator,h as Shimmer,f as Status,b as __namedExportsOrder,s as default};