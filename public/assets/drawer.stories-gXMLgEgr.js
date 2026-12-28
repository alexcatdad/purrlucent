import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{i as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{n as o}from"./button-CwBVBUmn.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";import{n as l,t as u}from"./isolate-Dw2Yrcnw.js";import{t as d}from"./dialog-CMWehYV6.js";import{t as f}from"./drawer-DqjjNMJo.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),a(),u(),o(),d(),f(),c(),t(),{expect:p,userEvent:m}=__STORYBOOK_MODULE_TEST__,h={title:`Dialogs/Drawer`,component:`pl-drawer`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},g=(e,t)=>i`<div style="padding:var(--pl-space-4)">
    <pl-button
      id="trigger"
      @click=${e=>e.currentTarget.nextElementSibling.show()}
      >${e}</pl-button
    >${t}
  </div>`,_=i`<pl-button slot="footer" data-close="cancel"
    >Cancel</pl-button
  >
  <pl-button slot="footer" variant="primary" data-close="share"
    >Share</pl-button
  >`,v=i`<h2 slot="title">Share this photo</h2>
  <p slot="description" style="margin:0">
    Anyone with the link can see it. You can stop sharing at any time.
  </p>`,y=e=>i`<p style="margin:0 0 var(--pl-space-3)">
    ${e}. The content of this section is long enough that the body of the drawer
    has to scroll while the grabber, the title and the actions stay in view.
  </p>`,b=i`<pl-drawer id="drawer">
  ${v}
  <p style="margin:0">
    The photo is shared at its original size, with its location removed.
  </p>
  ${_}
</pl-drawer>`,x=e=>i`<pl-drawer
    id="drawer"
    detents="medium large"
    detent=${e??r}
    dismissible
  >
    ${v} ${Array.from({length:12},(e,t)=>y(t+1))}
    ${_}
  </pl-drawer>`,S=(e,t=!1)=>i`<pl-drawer id="drawer" side=${e} dismissible>
    <h2 slot="title">Inspector</h2>
    <p slot="description" style="margin:0">
      ${l(t,`Details of the selected photo.`)}
    </p>
    <p style="margin:0">
      ${l(t,`Taken on 4 June 2026, 12 megapixels.`)}
    </p>
    <pl-button slot="footer" data-close="done">Done</pl-button>
  </pl-drawer>`,C=async({canvasElement:e})=>{await m.click(e.querySelector(`#trigger`));let t=e.querySelector(`#drawer`);await t.updateComplete,p(t.open).toBe(!0)},w={...s({side:[`bottom`,`start`,`end`],dismissible:!0},[`pl-open`,`pl-close`,`pl-cancel`]),render:({side:e,dismissible:t})=>g(`Show drawer`,i`<pl-drawer side=${e} ?dismissible=${t}
        >${v}
        <p>Choose how to share this photo.</p>
        ${_}</pl-drawer
      >`)},T={render:()=>g(`Show sheet`,b)},E={render:()=>g(`Show sheet`,b),play:C},D={render:()=>g(`Show sheet`,x()),play:C},O={render:()=>g(`Show sheet`,x(`large`)),play:C},k={render:()=>g(`Show terms`,i`<pl-drawer id="drawer" dismissible>
        <h2 slot="title">Terms of use</h2>
        ${Array.from({length:24},(e,t)=>y(t+1))}
        <pl-button slot="footer" data-close="decline">Decline</pl-button>
        <pl-button slot="footer" variant="primary" data-close="accept"
          >Accept</pl-button
        >
      </pl-drawer>`),play:C},A={render:()=>g(`Show sheet`,i`<pl-drawer
        id="drawer"
        description="Sharing can be turned off at any time."
      >
        <h2 slot="title">Share this photo</h2>
        <p style="margin:0">The photo is shared at its original size.</p>
        ${_}
      </pl-drawer>`),play:C},j={render:()=>g(`Show sheet`,i`<pl-drawer id="drawer">
        <h2 slot="title">Share this photo</h2>
        <pl-button
          id="inner-trigger"
          @click=${e=>e.currentTarget.nextElementSibling.show()}
          >Remove photo</pl-button
        >
        <pl-dialog id="inner-dialog" variant="alert">
          <h2 slot="title">Remove this photo?</h2>
          It will be removed from the album.
          <pl-button slot="actions" size="lg" data-close="cancel"
            >Cancel</pl-button
          >
          <pl-button slot="actions" size="lg" data-close="remove"
            >Remove</pl-button
          >
        </pl-dialog>
      </pl-drawer>`),play:C},M={render:()=>g(`Show inspector`,S(`start`)),play:C},N={render:()=>g(`Show inspector`,S(`end`)),play:C},P={render:()=>g(`Show inspector`,S(`start`,!0)),play:C,globals:{dir:`rtl`}},F={render:()=>g(`Show sheet`,x()),play:C,globals:{material:`glass`,theme:`dark`,contrast:`more`}},I={render:()=>g(`Show inspector`,S(`end`)),play:C,globals:{material:`glass`,theme:`dark`,contrast:`more`}},L=[`Playground`,`Default`,`OpenBottom`,`OpenDetents`,`OpenLargeDetent`,`OpenLongContent`,`OpenDescribedByAttribute`,`OpenWithDialog`,`OpenStart`,`OpenEnd`,`Rtl`,`Glass`,`GlassPanel`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...playground({ side: ["bottom", "start", "end"], dismissible: true }, [
    "pl-open",
    "pl-close",
    "pl-cancel",
  ]),
  render: ({ side, dismissible }) =>
    scene(
      "Show drawer",
      html\`<pl-drawer side=\${side} ?dismissible=\${dismissible}
        >\${heading}
        <p>Choose how to share this photo.</p>
        \${footer}</pl-drawer
      >\`,
    ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", bottom),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", bottom),
  play: open,
}`,...E.parameters?.docs?.source},description:{story:`A bottom sheet as tall as its content. The grabber closes it.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", detents()),
  play: open,
}`,...D.parameters?.docs?.source},description:{story:`Detents: medium (half the screen) and large. The grabber grows, then closes.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", detents("large")),
  play: open,
}`,...O.parameters?.docs?.source},description:{story:`Starts at the large detent.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show terms",
      html\`<pl-drawer id="drawer" dismissible>
        <h2 slot="title">Terms of use</h2>
        \${Array.from({ length: 24 }, (_, i) => paragraph(i + 1))}
        <pl-button slot="footer" data-close="decline">Decline</pl-button>
        <pl-button slot="footer" variant="primary" data-close="accept"
          >Accept</pl-button
        >
      </pl-drawer>\`,
    ),
  play: open,
}`,...k.parameters?.docs?.source},description:{story:`The body scrolls; the grabber, title and actions stay in view.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show sheet",
      html\`<pl-drawer
        id="drawer"
        description="Sharing can be turned off at any time."
      >
        <h2 slot="title">Share this photo</h2>
        <p style="margin:0">The photo is shared at its original size.</p>
        \${footer}
      </pl-drawer>\`,
    ),
  play: open,
}`,...A.parameters?.docs?.source},description:{story:"The `description` attribute describes a drawer that has no description slot.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show sheet",
      html\`<pl-drawer id="drawer">
        <h2 slot="title">Share this photo</h2>
        <pl-button
          id="inner-trigger"
          @click=\${(event: Event) =>
            (
              (event.currentTarget as HTMLElement)
                .nextElementSibling as PlDialog
            ).show()}
          >Remove photo</pl-button
        >
        <pl-dialog id="inner-dialog" variant="alert">
          <h2 slot="title">Remove this photo?</h2>
          It will be removed from the album.
          <pl-button slot="actions" size="lg" data-close="cancel"
            >Cancel</pl-button
          >
          <pl-button slot="actions" size="lg" data-close="remove"
            >Remove</pl-button
          >
        </pl-dialog>
      </pl-drawer>\`,
    ),
  play: open,
}`,...j.parameters?.docs?.source},description:{story:`A dialog opened from inside the open drawer: Escape closes the dialog first.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show inspector", panel("start")),
  play: open,
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show inspector", panel("end")),
  play: open,
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show inspector", panel("start", true)),
  play: open,
  globals: { dir: "rtl" },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", detents()),
  play: open,
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show inspector", panel("end")),
  play: open,
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...I.parameters?.docs?.source}}}})))()}R();export{T as Default,F as Glass,I as GlassPanel,E as OpenBottom,A as OpenDescribedByAttribute,D as OpenDetents,N as OpenEnd,O as OpenLargeDetent,k as OpenLongContent,M as OpenStart,j as OpenWithDialog,w as Playground,P as Rtl,L as __namedExportsOrder,h as default};