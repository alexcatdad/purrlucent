import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n,u as r}from"./lit-DkQ7ggbD.js";import{i,n as a,t as o}from"./glyphs-DrO1xFQn.js";import{r as s,t as c}from"./if-defined-BqYPVYvs.js";import{n as l}from"./button-CwBVBUmn.js";import{t as u}from"./toolbar-WyQprLDM.js";import{n as d,t as f}from"./playground-Dyv60RE3.js";import{t as p}from"./input-DAPhrMlt.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{n(),c(),i(),l(),p(),u(),f(),m={title:`Navigation/Toolbar`,component:`pl-toolbar`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},h=e=>t`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${e}
  </svg>`,g=r`<circle cx="10" cy="10" r="6.5" /><path d="m14.65 14.65 4.5 4.5q1.1 1.1 2.1.35" />`,_=r`<path d="M12 4.75v14.5M4.75 12h14.5" />`,v=r`<circle cx="5" cy="12" r="1.45" /><circle cx="12" cy="12" r="1.45" /><circle cx="19" cy="12" r="1.45" />`,y=[{label:`Search`,icon:g},{label:`Add`,icon:_},{label:`More`,icon:v},{label:`Done`}],b=({disabled:e=[],prominent:n=[3],label:r=`Document actions`,scrolled:i=!1}={})=>{let a=y.map((e,t)=>!!e.icon&&!n.includes(t)),o=a.indexOf(!0),c=y.map((r,i)=>t`<pl-button
        aria-label=${s(r.icon?r.label:void 0)}
        variant=${n.includes(i)?`primary`:`ghost`}
        size=${r.icon?`md`:`xl`}
        ?icon=${!!r.icon}
        ?disabled=${e.includes(i)}
      >
        ${r.icon?h(r.icon):r.label}
      </pl-button>`);return t`<style>
      pl-toolbar svg {
        display: block;
      }
    </style>
    <pl-toolbar
      id="toolbar"
      label=${s(r||void 0)}
      ?scrolled=${i}
    >
      ${c.filter((e,t)=>t<o)}
      <pl-toolbar-group>${c.filter((e,t)=>a[t])}</pl-toolbar-group>
      ${c.filter((e,t)=>t>o&&!a[t])}
    </pl-toolbar>`},x={...d({disableAdd:!1,scrolled:!1},[`pl-press`]),render:({disableAdd:e,scrolled:t})=>b({disabled:e?[1]:[],scrolled:t})},S={render:()=>b()},C={render:()=>b({disabled:[1]})},w={render:()=>b({disabled:[0]})},T={render:()=>b({prominent:[2,3]})},E={render:()=>b({prominent:[0]})},D={render:()=>b({scrolled:!0})},O={render:()=>b({label:``})},k={render:()=>b(),globals:{dir:`rtl`}},A=e=>({render:()=>b({disabled:[1]}),globals:e}),j=A({theme:`dark`}),M=A({theme:`dark`,dir:`rtl`}),N=A({dir:`rtl`}),P=A({material:`glass`,theme:`light`}),F=A({material:`glass`,theme:`light`,dir:`rtl`}),I=A({material:`glass`,theme:`dark`}),L=r`<path d="m9.5 5.5 6 6.5-6 6.5" />`,R=(e,n)=>t`<pl-button aria-label=${e} variant="ghost" icon
    >${h(n)}</pl-button
  >`,z=e=>t`<style>
      pl-toolbar svg {
        display: block;
      }
      /* Back points toward the start of the line and Forward toward the end. */
      pl-toolbar:dir(rtl) [aria-label="Forward"] svg {
        transform: scaleX(-1);
      }
    </style>
    <pl-toolbar id="toolbar" label="Window" size=${e}>
      <pl-toolbar-group>
        <pl-button aria-label="Back" variant="ghost" icon
          >${o}</pl-button
        >${R(`Forward`,L)}
      </pl-toolbar-group>
      <pl-toolbar-title
        >Window Title<span slot="subtitle"
          >Subtitle, edited</span
        ></pl-toolbar-title
      >
      <pl-toolbar-group>
        ${R(`Add`,_)}
        <pl-toolbar-separator></pl-toolbar-separator>
        ${R(`More`,v)}
      </pl-toolbar-group>
      <pl-input
        id="search"
        type="search"
        size=${e}
        label="Search"
        placeholder="Search"
      ></pl-input>
      <pl-button variant="primary" size=${e}>Done</pl-button>
    </pl-toolbar>`,B={render:()=>t`<style>
        pl-toolbar svg {
          display: block;
        }
      </style>
      <pl-toolbar id="toolbar" label="Contract">
        <pl-button
          id="back"
          href="#list"
          aria-label="Back to list"
          variant="ghost"
          icon
          >${o}</pl-button
        >
        <pl-toolbar-title>Contract 42</pl-toolbar-title>
        <pl-toolbar-spacer></pl-toolbar-spacer>
        <pl-button id="add" aria-label="Add" variant="ghost" icon
          >${h(_)}</pl-button
        >
        <pl-button id="open" href="#contracts" variant="primary" size="xl"
          >Open in Contracts</pl-button
        >
      </pl-toolbar>`},V={render:()=>z(`xl`)},H={render:()=>z(`md`)},U={render:()=>t`<style>
        pl-toolbar svg {
          display: block;
        }
      </style>
      <pl-toolbar id="toolbar" label="Window">
        <pl-button aria-label="Back" variant="ghost" icon
          >${o}</pl-button
        >
        <pl-toolbar-spacer></pl-toolbar-spacer>
        <pl-toolbar-title>Window Title</pl-toolbar-title>
        <pl-toolbar-spacer></pl-toolbar-spacer>
        <pl-button aria-label="Close" variant="ghost" icon
          >${a}</pl-button
        >
        <pl-button variant="primary" size="xl">Done</pl-button>
      </pl-toolbar>`},W={render:()=>t`<div style="inline-size: 20rem">
      <pl-toolbar id="toolbar" label="Window">
        <pl-toolbar-title
          >A document title much too long to fit beside the other
          items</pl-toolbar-title
        >
        <pl-button variant="primary" size="xl">Done</pl-button>
      </pl-toolbar>
    </div>`},G={render:()=>z(`xl`),globals:{material:`glass`,theme:`dark`,dir:`rtl`}},K={render:()=>t`<pl-toolbar id="toolbar" label="Find">
      <pl-input
        id="search"
        type="search"
        size="xl"
        label="Search"
        placeholder="Search"
        value="Search term"
      ></pl-input>
      <pl-toolbar-separator></pl-toolbar-separator>
      <pl-button size="xl" variant="primary">Done</pl-button>
    </pl-toolbar>`},q={render:()=>b({disabled:[1]}),globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`rtl`}},J=[`Playground`,`Default`,`DisabledItem`,`DisabledFirstItem`,`TwoProminent`,`ProminentFirst`,`Scrolled`,`NoLabel`,`Rtl`,`SolidDark`,`SolidDarkRtl`,`SolidRtlDisabled`,`GlassLight`,`GlassLightRtl`,`GlassDark`,`Links`,`Chrome`,`Compact`,`Spacers`,`LongTitle`,`ChromeGlassDarkRtl`,`SearchField`,`Glass`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...playground({ disableAdd: false, scrolled: false }, ["pl-press"]),
  render: ({ disableAdd, scrolled }) =>
    render({ disabled: disableAdd ? [1] : [], scrolled }),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ render: () => render() }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => render({ disabled: [1] }),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => render({ disabled: [0] }),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => render({ prominent: [2, 3] }),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => render({ prominent: [0] }),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => render({ scrolled: true }),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ render: () => render({ label: "" }) }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ render: () => render(), globals: { dir: "rtl" } }`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`matrix({ theme: "dark" })`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`matrix({ theme: "dark", dir: "rtl" })`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`matrix({ dir: "rtl" })`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`matrix({ material: "glass", theme: "light" })`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`matrix({
  material: "glass",
  theme: "light",
  dir: "rtl",
})`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`matrix({ material: "glass", theme: "dark" })`,...I.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<style>
        pl-toolbar svg {
          display: block;
        }
      </style>
      <pl-toolbar id="toolbar" label="Contract">
        <pl-button
          id="back"
          href="#list"
          aria-label="Back to list"
          variant="ghost"
          icon
          >\${backGlyph}</pl-button
        >
        <pl-toolbar-title>Contract 42</pl-toolbar-title>
        <pl-toolbar-spacer></pl-toolbar-spacer>
        <pl-button id="add" aria-label="Add" variant="ghost" icon
          >\${icon(plus)}</pl-button
        >
        <pl-button id="open" href="#contracts" variant="primary" size="xl"
          >Open in Contracts</pl-button
        >
      </pl-toolbar>\`,
}`,...B.parameters?.docs?.source},description:{story:"Link buttons (`href`) take part in the arrow keys like any other item.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{ render: () => chrome("xl") }`,...V.parameters?.docs?.source},description:{story:`A title with a subtitle, groups, a separator, a search field and the prominent item.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ render: () => chrome("md") }`,...H.parameters?.docs?.source},description:{story:`The compact bar: md controls, the subtitle beside the title.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<style>
        pl-toolbar svg {
          display: block;
        }
      </style>
      <pl-toolbar id="toolbar" label="Window">
        <pl-button aria-label="Back" variant="ghost" icon
          >\${backGlyph}</pl-button
        >
        <pl-toolbar-spacer></pl-toolbar-spacer>
        <pl-toolbar-title>Window Title</pl-toolbar-title>
        <pl-toolbar-spacer></pl-toolbar-spacer>
        <pl-button aria-label="Close" variant="ghost" icon
          >\${closeGlyph}</pl-button
        >
        <pl-button variant="primary" size="xl">Done</pl-button>
      </pl-toolbar>\`,
}`,...U.parameters?.docs?.source},description:{story:`A spacer gives a leading, a center and a trailing area; the Close item and the prominent item share the trailing one.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style="inline-size: 20rem">
      <pl-toolbar id="toolbar" label="Window">
        <pl-toolbar-title
          >A document title much too long to fit beside the other
          items</pl-toolbar-title
        >
        <pl-button variant="primary" size="xl">Done</pl-button>
      </pl-toolbar>
    </div>\`,
}`,...W.parameters?.docs?.source},description:{story:`A title too long for the bar ends in an ellipsis and keeps its full text as its name.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => chrome("xl"),
  globals: { material: "glass", theme: "dark", dir: "rtl" },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-toolbar id="toolbar" label="Find">
      <pl-input
        id="search"
        type="search"
        size="xl"
        label="Search"
        placeholder="Search"
        value="Search term"
      ></pl-input>
      <pl-toolbar-separator></pl-toolbar-separator>
      <pl-button size="xl" variant="primary">Done</pl-button>
    </pl-toolbar>\`,
}`,...K.parameters?.docs?.source},description:{story:`A search field takes the toolbar's capsule material and is one stop.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => render({ disabled: [1] }),
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "rtl" },
}`,...q.parameters?.docs?.source}}}})))()}Y();export{V as Chrome,G as ChromeGlassDarkRtl,H as Compact,S as Default,w as DisabledFirstItem,C as DisabledItem,q as Glass,I as GlassDark,P as GlassLight,F as GlassLightRtl,B as Links,W as LongTitle,O as NoLabel,x as Playground,E as ProminentFirst,k as Rtl,D as Scrolled,K as SearchField,j as SolidDark,M as SolidDarkRtl,N as SolidRtlDisabled,U as Spacers,T as TwoProminent,J as __namedExportsOrder,m as default};