import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./banner-drvRRUjl.js";import{n as o}from"./button-CwBVBUmn.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";import{n as l,t as u}from"./isolate-Dw2Yrcnw.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),u(),o(),a(),c(),t(),{expect:d,userEvent:f}=__STORYBOOK_MODULE_TEST__,p={title:`Feedback/Banner`,component:`pl-banner`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},m=r`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"
  />
  <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
</svg>`,h=(e,t=!1)=>r`<div
    style="display:grid;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
    <p style="margin:0">${l(t,`Content below the banners.`)}</p>
  </div>`,g=(e=!1)=>r`<pl-banner id="banner" open>
    ${m}
    <strong slot="title">${l(e,`Design review`)}</strong>
    ${l(e,`Starts in 10 minutes in the large meeting room on the second floor.`)}
  </pl-banner>`,_={...s({heading:`Changes saved`,tone:[`info`,`success`,`warning`,`destructive`],showIcon:!0},[`pl-close`]),render:({heading:e,tone:t,showIcon:n})=>h(r`<pl-banner open tone=${t} ?no-icon=${!n}
        ><strong slot="title">${e}</strong>Your document is available
        offline.</pl-banner
      >`)},v={render:()=>h(g())},y={render:()=>h([g(),r`<pl-banner open tone="destructive">
        ${m}
        <strong slot="title">The message could not be sent</strong>
        Check the network connection and try again.
      </pl-banner>`])},b={render:()=>h(r`<pl-banner open>
        ${m}
        <strong slot="title">Update available</strong>
        A new version is ready to install.
        <pl-button slot="actions" size="lg">Later</pl-button>
        <pl-button slot="actions" size="lg" variant="primary"
          >Install</pl-button
        >
      </pl-banner>`)},x={render:()=>h([r`<pl-banner open>
        <strong slot="title">Saved</strong>
        Your changes are saved.
      </pl-banner>`,r`<pl-banner open tone="success">
        <strong slot="title">Queued again</strong>
        12 episodes are queued again.
      </pl-banner>`,r`<pl-banner open tone="warning">
        <strong slot="title">Falling behind</strong>
        3 series are more than a day behind.
      </pl-banner>`,r`<pl-banner open tone="destructive">
        <strong slot="title">Not saved</strong>
        Your changes could not be saved.
      </pl-banner>`])},S={render:()=>h(r`<pl-banner id="persistent" open tone="destructive" no-close>
        <strong slot="title">Server unreachable</strong>
        Retrying every 10 seconds.
      </pl-banner>`)},C={render:()=>h([r`<pl-banner open no-icon>
        <strong slot="title">Saved</strong>
        Your changes are saved.
      </pl-banner>`,r`<pl-banner open no-icon tone="destructive">
        <strong slot="title">Not saved</strong>
        Your changes could not be saved.
      </pl-banner>`])},w={render:()=>h(r`<pl-banner id="banner">
        ${m} Not shown until opened.
      </pl-banner>`)},T={render:()=>h(g()),play:async({canvasElement:e})=>{let t=e.querySelector(`#banner`);await t.updateComplete,await f.click(t.shadowRoot.querySelector(`[part=close]`)),d(t.open).toBe(!1)}},E={render:()=>h(g(!0),!0),globals:{dir:`rtl`}},D={render:()=>h(g()),globals:{material:`glass`,theme:`dark`,contrast:`more`}},O=[`Playground`,`Default`,`Tones`,`WithActions`,`ToneIcons`,`Persistent`,`WithoutIcon`,`Closed`,`Dismissed`,`Rtl`,`Glass`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      heading: "Changes saved",
      tone: ["info", "success", "warning", "destructive"],
      showIcon: true,
    },
    ["pl-close"],
  ),
  render: ({ heading, tone, showIcon }) =>
    column(
      html\`<pl-banner open tone=\${tone} ?no-icon=\${!showIcon}
        ><strong slot="title">\${heading}</strong>Your document is available
        offline.</pl-banner
      >\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => column(review()),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      review(),
      html\`<pl-banner open tone="destructive">
        \${bell}
        <strong slot="title">The message could not be sent</strong>
        Check the network connection and try again.
      </pl-banner>\`,
    ]),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-banner open>
        \${bell}
        <strong slot="title">Update available</strong>
        A new version is ready to install.
        <pl-button slot="actions" size="lg">Later</pl-button>
        <pl-button slot="actions" size="lg" variant="primary"
          >Install</pl-button
        >
      </pl-banner>\`,
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-banner open>
        <strong slot="title">Saved</strong>
        Your changes are saved.
      </pl-banner>\`,
      html\`<pl-banner open tone="success">
        <strong slot="title">Queued again</strong>
        12 episodes are queued again.
      </pl-banner>\`,
      html\`<pl-banner open tone="warning">
        <strong slot="title">Falling behind</strong>
        3 series are more than a day behind.
      </pl-banner>\`,
      html\`<pl-banner open tone="destructive">
        <strong slot="title">Not saved</strong>
        Your changes could not be saved.
      </pl-banner>\`,
    ]),
}`,...x.parameters?.docs?.source},description:{story:`No slotted icon: each tone draws its own.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-banner id="persistent" open tone="destructive" no-close>
        <strong slot="title">Server unreachable</strong>
        Retrying every 10 seconds.
      </pl-banner>\`,
    ),
}`,...S.parameters?.docs?.source},description:{story:"`no-close` keeps a banner up until its cause is gone.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-banner open no-icon>
        <strong slot="title">Saved</strong>
        Your changes are saved.
      </pl-banner>\`,
      html\`<pl-banner open no-icon tone="destructive">
        <strong slot="title">Not saved</strong>
        Your changes could not be saved.
      </pl-banner>\`,
    ]),
}`,...C.parameters?.docs?.source},description:{story:"`no-icon` hides the icon, the tone's own included.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-banner id="banner">
        \${bell} Not shown until opened.
      </pl-banner>\`,
    ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => column(review()),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlBanner>("#banner")!;
    await el.updateComplete;
    await userEvent.click(el.shadowRoot!.querySelector("[part=close]")!);
    expect(el.open).toBe(false);
  },
}`,...T.parameters?.docs?.source},description:{story:`The close button hides the banner.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => column(review(true), true),
  globals: { dir: "rtl" },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => column(review()),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...D.parameters?.docs?.source}}}})))()}k();export{w as Closed,v as Default,T as Dismissed,D as Glass,S as Persistent,_ as Playground,E as Rtl,x as ToneIcons,y as Tones,b as WithActions,C as WithoutIcon,O as __namedExportsOrder,p as default};