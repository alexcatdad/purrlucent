import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{n as r,t as i}from"./under-glass-omdZExaG.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{t as s}from"./badge-BKpKczn5.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),s(),i(),o(),c={title:`Text/Badge`,component:`pl-badge`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},l=`display:flex;align-items:center;gap:var(--pl-space-3);padding:var(--pl-space-4)`,u={...a({label:`Draft`,variant:[`neutral`,`accent`,`success`,`warning`,`destructive`],appearance:[`solid`,`soft`,`outline`],dot:!1}),render:({label:e,variant:n,appearance:r,dot:i})=>t`<pl-badge variant=${n} appearance=${r} ?dot=${i}
      >${e}</pl-badge
    >`},d={render:()=>t`<pl-badge id="badge">3</pl-badge>`},f={render:()=>t`<div style=${l}>
      <pl-badge id="neutral">Draft</pl-badge>
      <pl-badge id="accent" variant="accent">New</pl-badge>
      <pl-badge id="success" variant="success">Done</pl-badge>
      <pl-badge id="warning" variant="warning">Behind</pl-badge>
      <pl-badge id="destructive" variant="destructive">Failed</pl-badge>
    </div>`},p={render:()=>t`<div style=${l}>
      <pl-badge dot>Idle</pl-badge>
      <pl-badge dot variant="accent">Collecting</pl-badge>
      <pl-badge dot variant="success">Up to date</pl-badge>
      <pl-badge dot variant="warning">Behind</pl-badge>
      <pl-badge dot variant="destructive">Needs you</pl-badge>
    </div>`},m={render:()=>t`<div
      style="display:grid;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      ${[`solid`,`soft`,`outline`].map(e=>t`<div style=${l.replace(`padding:var(--pl-space-4)`,``)}>
            <pl-badge id="${e}-neutral" appearance=${e}
              >Draft</pl-badge
            >
            <pl-badge
              id="${e}-accent"
              variant="accent"
              appearance=${e}
              >New</pl-badge
            >
            <pl-badge
              id="${e}-success"
              variant="success"
              appearance=${e}
              >Done</pl-badge
            >
            <pl-badge
              id="${e}-warning"
              variant="warning"
              appearance=${e}
              >Behind</pl-badge
            >
            <pl-badge
              id="${e}-destructive"
              variant="destructive"
              appearance=${e}
              >Failed</pl-badge
            >
          </div>`)}
    </div>`},h={render:()=>t`<div style=${l}>
      <pl-badge id="one">1</pl-badge>
      <pl-badge id="many" variant="accent">128</pl-badge>
    </div>`},g={render:()=>t`<div dir="rtl" style=${l}>
      صندوق الوارد <pl-badge id="badge" variant="accent">3</pl-badge>
    </div>`},_={render:()=>r(t`<div style=${l}>
        <pl-badge>Draft</pl-badge>
        <pl-badge variant="accent">New</pl-badge>
        <pl-badge variant="destructive">Failed</pl-badge>
      </div>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},v=[`Playground`,`Default`,`Variants`,`Status`,`Appearances`,`Counts`,`Rtl`,`Glass`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...playground({
    label: "Draft",
    variant: ["neutral", "accent", "success", "warning", "destructive"],
    appearance: ["solid", "soft", "outline"],
    dot: false,
  }),
  render: ({ label, variant, appearance, dot }) =>
    html\`<pl-badge variant=\${variant} appearance=\${appearance} ?dot=\${dot}
      >\${label}</pl-badge
    >\`,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-badge id="badge">3</pl-badge>\`,
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${row}>
      <pl-badge id="neutral">Draft</pl-badge>
      <pl-badge id="accent" variant="accent">New</pl-badge>
      <pl-badge id="success" variant="success">Done</pl-badge>
      <pl-badge id="warning" variant="warning">Behind</pl-badge>
      <pl-badge id="destructive" variant="destructive">Failed</pl-badge>
    </div>\`,
}`,...f.parameters?.docs?.source},description:{story:`The text always says the status; the color only adds to it.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${row}>
      <pl-badge dot>Idle</pl-badge>
      <pl-badge dot variant="accent">Collecting</pl-badge>
      <pl-badge dot variant="success">Up to date</pl-badge>
      <pl-badge dot variant="warning">Behind</pl-badge>
      <pl-badge dot variant="destructive">Needs you</pl-badge>
    </div>\`,
}`,...p.parameters?.docs?.source},description:{story:"`dot` makes a status pill: the neutral fill, with the variant coloring a dot.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      style="display:grid;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      \${(["solid", "soft", "outline"] as const).map(
        (appearance) =>
          html\`<div style=\${row.replace("padding:var(--pl-space-4)", "")}>
            <pl-badge id="\${appearance}-neutral" appearance=\${appearance}
              >Draft</pl-badge
            >
            <pl-badge
              id="\${appearance}-accent"
              variant="accent"
              appearance=\${appearance}
              >New</pl-badge
            >
            <pl-badge
              id="\${appearance}-success"
              variant="success"
              appearance=\${appearance}
              >Done</pl-badge
            >
            <pl-badge
              id="\${appearance}-warning"
              variant="warning"
              appearance=\${appearance}
              >Behind</pl-badge
            >
            <pl-badge
              id="\${appearance}-destructive"
              variant="destructive"
              appearance=\${appearance}
              >Failed</pl-badge
            >
          </div>\`,
      )}
    </div>\`,
}`,...m.parameters?.docs?.source},description:{story:"`appearance` sets how a variant is drawn: solid (default), soft or outline.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${row}>
      <pl-badge id="one">1</pl-badge>
      <pl-badge id="many" variant="accent">128</pl-badge>
    </div>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div dir="rtl" style=\${row}>
      صندوق الوارد <pl-badge id="badge" variant="accent">3</pl-badge>
    </div>\`,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      html\`<div style=\${row}>
        <pl-badge>Draft</pl-badge>
        <pl-badge variant="accent">New</pl-badge>
        <pl-badge variant="destructive">Failed</pl-badge>
      </div>\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Appearances,h as Counts,d as Default,_ as Glass,u as Playground,g as Rtl,p as Status,f as Variants,v as __namedExportsOrder,c as default};