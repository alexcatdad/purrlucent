import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s}from"./button-CwBVBUmn.js";import{n as c,t as l}from"./playground-Dyv60RE3.js";var u;function d(){return(d=e((()=>{o(),u=r`:host{--_sep:calc(var(--pl-spacing) * 5);flex-direction:row;max-inline-size:100%;display:inline-flex}:host([hidden]){display:none}:host([orientation=vertical]){flex-direction:column}:host{isolation:isolate;border-radius:var(--pl-radius-control);box-shadow:var(--pl-elevation-control);position:relative}:host:before{content:"";z-index:1;border-radius:inherit;box-shadow:inset 0 0 0 1px var(--_group-rim-feedback,transparent), var(--pl-material-edge);pointer-events:none;position:absolute;inset:0}@media (hover:hover){:host(:hover):before{--_group-rim-feedback:color-mix(in srgb, var(--pl-material-highlight) 35%, transparent)}}:host(:active):before{--_group-rim-feedback:color-mix(in srgb, var(--pl-material-highlight) 55%, transparent)}::slotted(pl-button){--_button-edge:0 0 transparent;box-shadow:none;border-radius:0}:host(:not([orientation=vertical])) ::slotted(pl-button:first-child){border-start-start-radius:var(--pl-radius-control);border-end-start-radius:var(--pl-radius-control)}:host(:not([orientation=vertical])) ::slotted(pl-button:last-child){border-start-end-radius:var(--pl-radius-control);border-end-end-radius:var(--pl-radius-control)}:host([orientation=vertical]) ::slotted(pl-button:first-child){border-start-start-radius:var(--pl-radius-control);border-start-end-radius:var(--pl-radius-control)}:host([orientation=vertical]) ::slotted(pl-button:last-child){border-end-end-radius:var(--pl-radius-control);border-end-start-radius:var(--pl-radius-control)}::slotted(pl-button:focus-visible){z-index:1}:host(:not([orientation=vertical])) ::slotted(pl-button:not(:first-child)):after{content:"";inset-block:calc((100% - var(--_sep)) / 2);background-color:var(--pl-color-border);inline-size:1px;position:absolute;inset-inline-start:-.5px}:host([orientation=vertical]) ::slotted(pl-button:not(:first-child)):after{content:"";inset-inline:calc((100% - var(--_sep)) / 2);background-color:var(--pl-color-border);block-size:1px;position:absolute;inset-block-start:-.5px}@media (forced-colors:active){:host(:not([orientation=vertical])) ::slotted(pl-button:not(:first-child)){margin-inline-start:-1px}:host([orientation=vertical]) ::slotted(pl-button:not(:first-child)){margin-block-start:-1px}::slotted(pl-button):after{display:none}}`})))()}var f;function p(){return(p=e((()=>{o(),d(),f=class extends i{static styles=[u];static properties={label:{type:String},orientation:{reflect:!0}};#e=!1;constructor(){super(),this.label=``,this.orientation=`horizontal`}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`group`)}updated(){this.label?(this.setAttribute(`aria-label`,this.label),this.#e=!0):this.#e&&=(this.removeAttribute(`aria-label`),!1)}render(){return a`<slot></slot>`}},customElements.define(`pl-button-group`,f)})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),o(),s(),p(),l(),t(),{expect:m,userEvent:h}=__STORYBOOK_MODULE_TEST__,g={title:`Actions/Button Group`,component:`pl-button-group`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},_=e=>a`
  <pl-button-group
    id="control"
    label="Document actions"
    orientation=${e}
  >
    <pl-button>Cut</pl-button>
    <pl-button>Copy</pl-button>
    <pl-button>Paste</pl-button>
  </pl-button-group>
`,v=`padding:var(--pl-space-4)`,y=()=>_(`horizontal`),b={...c({orientation:[`horizontal`,`vertical`]},[`pl-press`]),render:({orientation:e})=>_(e)},x={render:y},S={render:y,globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},C={render:y,globals:{theme:`light`}},w={render:y,globals:{theme:`dark`}},T={render:y,globals:{contrast:`more`}},E={render:()=>a`
    <pl-button-group id="control" label="Zoom" orientation="vertical">
      <pl-button>Zoom in</pl-button>
      <pl-button>Zoom out</pl-button>
      <pl-button>Actual size</pl-button>
    </pl-button-group>
  `},D={render:()=>a`
    <div
      style="display:flex;flex-direction:column;gap:var(--pl-space-4);${v}"
    >
      ${[`md`,`lg`,`xl`].map(e=>a`
          <pl-button-group label="Document actions, ${e}">
            <pl-button size=${e}>Cut</pl-button>
            <pl-button size=${e}>Copy</pl-button>
            <pl-button size=${e}>Paste</pl-button>
          </pl-button-group>
        `)}
    </div>
  `},O={render:()=>a`
    <pl-button-group id="control" label="Document actions">
      <pl-button>Cut</pl-button>
      <pl-button disabled>Copy</pl-button>
      <pl-button>Paste</pl-button>
    </pl-button-group>
  `},k=e=>a`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d=${e} />
  </svg>`,A={render:()=>a`
    <pl-button-group id="control" label="Text alignment">
      <pl-button icon aria-label="Align left"
        >${k(`M4 6h16M4 12h10M4 18h14`)}</pl-button
      >
      <pl-button icon aria-label="Align center"
        >${k(`M4 6h16M7 12h10M5 18h14`)}</pl-button
      >
      <pl-button icon aria-label="Align right"
        >${k(`M4 6h16M10 12h10M6 18h14`)}</pl-button
      >
    </pl-button-group>
  `},j={render:y,globals:{dir:`rtl`}},M={render:y,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`pl-button`)],n=[];for(let e of t)e.addEventListener(`pl-press`,()=>n.push(e.textContent??``));await h.tab(),m(t[0]).toHaveFocus(),await h.keyboard(`{Enter}`),await h.tab(),m(t[1]).toHaveFocus(),await h.keyboard(` `),m(n).toEqual([`Cut`,`Copy`])}},N=[`Playground`,`Default`,`Glass`,`Light`,`Dark`,`MoreContrast`,`Vertical`,`Sizes`,`DisabledButton`,`Icons`,`Rtl`,`Keyboard`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...playground({ orientation: ["horizontal", "vertical"] }, ["pl-press"]),
  render: ({ orientation }) => buttonGroup(orientation),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render,
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "light" } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ render, globals: { contrast: "more" } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-button-group id="control" label="Zoom" orientation="vertical">
      <pl-button>Zoom in</pl-button>
      <pl-button>Zoom out</pl-button>
      <pl-button>Actual size</pl-button>
    </pl-button-group>
  \`,
}`,...E.parameters?.docs?.source},description:{story:`A vertical group stacks the buttons and rounds the top and bottom ends.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      style="display:flex;flex-direction:column;gap:var(--pl-space-4);\${pad}"
    >
      \${(["md", "lg", "xl"] as const).map(
        (size) => html\`
          <pl-button-group label="Document actions, \${size}">
            <pl-button size=\${size}>Cut</pl-button>
            <pl-button size=\${size}>Copy</pl-button>
            <pl-button size=\${size}>Paste</pl-button>
          </pl-button-group>
        \`,
      )}
    </div>
  \`,
}`,...D.parameters?.docs?.source},description:{story:`Buttons of equal weight share one size and one variant.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-button-group id="control" label="Document actions">
      <pl-button>Cut</pl-button>
      <pl-button disabled>Copy</pl-button>
      <pl-button>Paste</pl-button>
    </pl-button-group>
  \`,
}`,...O.parameters?.docs?.source},description:{story:`One button is unavailable: it keeps its place and gives no feedback.`,...O.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-button-group id="control" label="Text alignment">
      <pl-button icon aria-label="Align left"
        >\${icon("M4 6h16M4 12h10M4 18h14")}</pl-button
      >
      <pl-button icon aria-label="Align center"
        >\${icon("M4 6h16M7 12h10M5 18h14")}</pl-button
      >
      <pl-button icon aria-label="Align right"
        >\${icon("M4 6h16M10 12h10M6 18h14")}</pl-button
      >
    </pl-button-group>
  \`,
}`,...A.parameters?.docs?.source},description:{story:"Icon buttons: each has an `aria-label`, and the svg is hidden.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ render, globals: { dir: "rtl" } }`,...j.parameters?.docs?.source},description:{story:`Under right-to-left the group mirrors: the first button is on the right.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const buttons = [...canvasElement.querySelectorAll("pl-button")];
    const presses: string[] = [];
    for (const button of buttons)
      button.addEventListener("pl-press", () =>
        presses.push(button.textContent ?? ""),
      );
    await userEvent.tab();
    expect(buttons[0]).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    expect(buttons[1]).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(presses).toEqual(["Cut", "Copy"]);
  },
}`,...M.parameters?.docs?.source},description:{story:`Every button is its own tab stop and presses on its own.`,...M.parameters?.docs?.description}}}})))()}P();export{w as Dark,x as Default,O as DisabledButton,S as Glass,A as Icons,M as Keyboard,C as Light,T as MoreContrast,b as Playground,j as Rtl,D as Sizes,E as Vertical,N as __namedExportsOrder,g as default};