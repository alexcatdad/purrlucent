import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{r as a,t as o}from"./if-defined-BqYPVYvs.js";import{n as s}from"./select-DDEvX_ZO.js";import{n as c}from"./button-CwBVBUmn.js";import{n as l,t as u}from"./playground-Dyv60RE3.js";import{t as d}from"./input-DAPhrMlt.js";import{t as f}from"./dialog-CMWehYV6.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),i(),o(),c(),d(),s(),f(),u(),t(),{expect:p,userEvent:m}=__STORYBOOK_MODULE_TEST__,h={title:`Dialogs/Dialog`,component:`pl-dialog`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},g=r`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z"
  />
  <path d="M3 7l9 6l9 -6" />
</svg>`,_=r`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M14 3v4a1 1 0 0 0 1 1h4" />
  <path
    d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
  />
</svg>`,v=(e,t)=>r`<div style="padding:var(--pl-space-4)">
    <pl-button
      id="trigger"
      @click=${e=>e.currentTarget.nextElementSibling.show()}
      >${e}</pl-button
    >${t}
  </div>`,y=(e=!1)=>r`<pl-dialog id="dialog" variant="alert">
    <h2 slot="title">Save this message as a draft?</h2>
    This message has not been sent and contains unsaved changes. You can save it
    as a draft to work on later.
    ${e?r`<pl-button slot="actions" size="lg" default data-close="save"
              >Save</pl-button
            >
            <pl-button slot="actions" size="lg" destructive data-close="discard"
              >Don’t Save</pl-button
            >
            <pl-button slot="actions" size="lg" cancel data-close="cancel"
              >Cancel</pl-button
            >`:r`<pl-button slot="actions" size="lg" cancel data-close="cancel"
              >Cancel</pl-button
            >
            <pl-button slot="actions" size="lg" default data-close="save"
              >Save</pl-button
            >`}
  </pl-dialog>`,b=e=>r`<style>
      .rows {
        display: grid;
        gap: var(--pl-gap-form);
      }
      .row {
        display: grid;
        grid-template-columns: calc(var(--pl-spacing) * 23) minmax(0, 1fr);
        gap: var(--pl-gap-form);
        align-items: center;
      }
      .row > span {
        color: var(--pl-color-muted-foreground);
        text-align: end;
      }
      .row > :is(pl-input, pl-select) {
        inline-size: 100%;
      }
    </style>
    <div class="rows">
      <div class="row">
        <span aria-hidden="true" dir=${a(e)}>Save As:</span>
        <pl-input
          label="Save as"
          value="Untitled"
          dir=${a(e)}
          autofocus
        ></pl-input>
      </div>
      <div class="row">
        <span aria-hidden="true" dir=${a(e)}>Tags:</span>
        <pl-input label="Tags" dir=${a(e)}></pl-input>
      </div>
      <div class="row">
        <span aria-hidden="true" dir=${a(e)}>File Format:</span>
        <pl-select
          label="File format"
          value="Rich Text Document"
          dir=${a(e)}
        >
          <pl-option>Rich Text Document</pl-option>
          <pl-option>Plain Text</pl-option>
        </pl-select>
      </div>
    </div>`,x=e=>r`<pl-dialog id="dialog" variant="sheet">
    ${_}
    <h2 slot="title" dir=${a(e)}>
      Do you want to keep this new document “Untitled”?
    </h2>
    <p slot="description" style="margin:0" dir=${a(e)}>
      You can choose to save your changes, or delete this document immediately.
      You can’t undo this action.
    </p>
    ${b(e)}
    <pl-button slot="actions" destructive data-close="delete">Delete</pl-button>
    <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
    <pl-button slot="actions" default data-close="save">Save</pl-button>
  </pl-dialog>`,S=r`<pl-dialog id="dialog" variant="sheet" dismissible>
  <h2 slot="title">Terms of use</h2>
  ${Array.from({length:24},(e,t)=>r`<p style="margin:0 0 var(--pl-space-3)">
        ${t+1}. The content of this section is long enough that the body of
        the dialog has to scroll while the title and the actions stay in view.
      </p>`)}
  <pl-button slot="actions" cancel data-close="decline">Decline</pl-button>
  <pl-button slot="actions" default data-close="accept">Accept</pl-button>
</pl-dialog>`,C=async({canvasElement:e})=>{await m.click(e.querySelector(`#trigger`));let t=e.querySelector(`#dialog`);await t.updateComplete,p(t.open).toBe(!0)},w={...l({stackedActions:!1},[`pl-cancel`,`pl-close`]),render:({stackedActions:e})=>v(`Show alert`,y(e))},T={render:()=>v(`Show alert`,y())},E={render:()=>v(`Show alert`,y()),play:C},D={render:()=>v(`Show alert`,r`<pl-dialog id="dialog" variant="alert">
        ${g}
        <h2 slot="title">Delete this draft?</h2>
        The draft will be removed from all devices.
        <pl-button slot="actions" size="lg" destructive data-close="delete"
          >Delete</pl-button
        >
        <pl-button slot="actions" size="lg" cancel data-close="cancel"
          >Cancel</pl-button
        >
      </pl-dialog>`),play:C},O={render:()=>v(`Show alert`,y(!0)),play:C},k={render:()=>v(`Show sheet`,x()),play:C},A={render:()=>v(`Show terms`,S),play:C},j={render:()=>v(`Show sheet`,x(`ltr`)),play:C,globals:{dir:`rtl`}},M={render:()=>v(`Show alert`,y()),play:C,globals:{material:`glass`,theme:`dark`,contrast:`more`}},N=e=>r`<p style="margin:0">${e}</p>`,P={render:()=>v(`Show sheet`,r`<pl-dialog id="dialog" variant="sheet" closable>
        <h2 slot="title">Rename file</h2>
        ${N(`The new name applies everywhere.`)}
        <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
        <pl-button slot="actions" default data-close="save">Save</pl-button>
      </pl-dialog>`),play:C},F={render:()=>v(`Show sheet`,r`<pl-dialog id="dialog" variant="sheet" closable>
        <h2 slot="title">Keyboard shortcuts</h2>
        <p slot="description" style="margin:0">
          Shortcuts work anywhere in the app.
        </p>
        ${N(`Press Command-K to search.`)}
        <pl-button slot="actions" data-close="done">Done</pl-button>
      </pl-dialog>`),play:C},I={render:()=>v(`Show sheet`,r`<pl-dialog id="dialog" variant="sheet">
        <h2 slot="title">Translate</h2>
        ${N(`Review the suggested translation before you save it.`)}
        <span slot="actions-start">3 of 12 reviewed</span>
        <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
        <pl-button slot="actions" default data-close="save">Save</pl-button>
      </pl-dialog>`),play:C},L={render:()=>v(`Show sheet`,r`<pl-dialog id="dialog" variant="sheet">
        <h2 slot="title">Filters</h2>
        ${N(`Choose which items the list shows.`)}
        <pl-button slot="actions-start" variant="secondary" data-reset
          >Reset</pl-button
        >
        <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
        <pl-button slot="actions" default data-close="save">Save</pl-button>
      </pl-dialog>`),play:C},R={render:()=>v(`Show sheet`,r`<pl-dialog
        id="dialog"
        variant="sheet"
        description="Changes apply to every project you own."
      >
        <h2 slot="title">Default settings</h2>
        ${N(`Choose the defaults for new projects.`)}
        <pl-button slot="actions" data-close="done">Done</pl-button>
      </pl-dialog>`),play:C},z={render:()=>r`<div style="padding:var(--pl-space-4)">
      <pl-button
        id="trigger"
        @click=${e=>e.currentTarget.nextElementSibling.show()}
        >Show tool</pl-button
      >
      <pl-dialog id="dialog" variant="sheet" nonmodal closable>
        <h2 slot="title">Translation tool</h2>
        ${N(`The page behind stays interactive.`)}
        <pl-button slot="actions" data-close="done">Done</pl-button>
      </pl-dialog>
      <pl-button id="page-button">Page action</pl-button>
      <div
        id="page-layer"
        style="position:fixed;inset:0;z-index:10;pointer-events:none"
      ></div>
    </div>`,play:C},B={render:()=>v(`Show sheet`,x()),play:C,globals:{material:`glass`,theme:`dark`,contrast:`more`}},V=[`Playground`,`Default`,`OpenAlert`,`OpenAlertWithIcon`,`OpenStackedAlert`,`OpenSheet`,`OpenLongContent`,`Rtl`,`Glass`,`OpenClosableWithCancel`,`OpenClosable`,`OpenActionsStart`,`OpenActionsStartButton`,`OpenDescribedByAttribute`,`OpenNonmodal`,`GlassSheet`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...playground({ stackedActions: false }, ["pl-cancel", "pl-close"]),
  render: ({ stackedActions }) => scene("Show alert", draft(stackedActions)),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show alert", draft()),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show alert", draft()),
  play: open,
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show alert",
      html\`<pl-dialog id="dialog" variant="alert">
        \${mail}
        <h2 slot="title">Delete this draft?</h2>
        The draft will be removed from all devices.
        <pl-button slot="actions" size="lg" destructive data-close="delete"
          >Delete</pl-button
        >
        <pl-button slot="actions" size="lg" cancel data-close="cancel"
          >Cancel</pl-button
        >
      </pl-dialog>\`,
    ),
  play: open,
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show alert", draft(true)),
  play: open,
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", save()),
  play: open,
}`,...k.parameters?.docs?.source},description:{story:"A sheet with form rows. `autofocus` on the first field gives it initial focus.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show terms", long),
  play: open,
}`,...A.parameters?.docs?.source},description:{story:`The body scrolls; the title and the actions stay in view.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", save("ltr")),
  play: open,
  globals: { dir: "rtl" },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show alert", draft()),
  play: open,
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show sheet",
      html\`<pl-dialog id="dialog" variant="sheet" closable>
        <h2 slot="title">Rename file</h2>
        \${note("The new name applies everywhere.")}
        <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
        <pl-button slot="actions" default data-close="save">Save</pl-button>
      </pl-dialog>\`,
    ),
  play: open,
}`,...P.parameters?.docs?.source},description:{story:`With a cancel action, the close button clicks it, as Escape does.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show sheet",
      html\`<pl-dialog id="dialog" variant="sheet" closable>
        <h2 slot="title">Keyboard shortcuts</h2>
        <p slot="description" style="margin:0">
          Shortcuts work anywhere in the app.
        </p>
        \${note("Press Command-K to search.")}
        <pl-button slot="actions" data-close="done">Done</pl-button>
      </pl-dialog>\`,
    ),
  play: open,
}`,...F.parameters?.docs?.source},description:{story:"`closable` adds a close button to the header; it cancels like Escape.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show sheet",
      html\`<pl-dialog id="dialog" variant="sheet">
        <h2 slot="title">Translate</h2>
        \${note("Review the suggested translation before you save it.")}
        <span slot="actions-start">3 of 12 reviewed</span>
        <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
        <pl-button slot="actions" default data-close="save">Save</pl-button>
      </pl-dialog>\`,
    ),
  play: open,
}`,...I.parameters?.docs?.source},description:{story:"`actions-start` holds status text at the start of the actions row.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show sheet",
      html\`<pl-dialog id="dialog" variant="sheet">
        <h2 slot="title">Filters</h2>
        \${note("Choose which items the list shows.")}
        <pl-button slot="actions-start" variant="secondary" data-reset
          >Reset</pl-button
        >
        <pl-button slot="actions" cancel data-close="cancel">Cancel</pl-button>
        <pl-button slot="actions" default data-close="save">Save</pl-button>
      </pl-dialog>\`,
    ),
  play: open,
}`,...L.parameters?.docs?.source},description:{story:"A secondary `pl-button` in `actions-start` sits on the left; it is neither the default nor the cancel action.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () =>
    scene(
      "Show sheet",
      html\`<pl-dialog
        id="dialog"
        variant="sheet"
        description="Changes apply to every project you own."
      >
        <h2 slot="title">Default settings</h2>
        \${note("Choose the defaults for new projects.")}
        <pl-button slot="actions" data-close="done">Done</pl-button>
      </pl-dialog>\`,
    ),
  play: open,
}`,...R.parameters?.docs?.source},description:{story:"The `description` attribute describes a dialog that has no description slot.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style="padding:var(--pl-space-4)">
      <pl-button
        id="trigger"
        @click=\${(event: Event) =>
          (
            (event.currentTarget as HTMLElement).nextElementSibling as PlDialog
          ).show()}
        >Show tool</pl-button
      >
      <pl-dialog id="dialog" variant="sheet" nonmodal closable>
        <h2 slot="title">Translation tool</h2>
        \${note("The page behind stays interactive.")}
        <pl-button slot="actions" data-close="done">Done</pl-button>
      </pl-dialog>
      <pl-button id="page-button">Page action</pl-button>
      <div
        id="page-layer"
        style="position:fixed;inset:0;z-index:10;pointer-events:none"
      ></div>
    </div>\`,
  play: open,
}`,...z.parameters?.docs?.source},description:{story:"`nonmodal` keeps the page behind interactive: no scrim, no focus trap.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => scene("Show sheet", save()),
  play: open,
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...B.parameters?.docs?.source}}}})))()}H();export{T as Default,M as Glass,B as GlassSheet,I as OpenActionsStart,L as OpenActionsStartButton,E as OpenAlert,D as OpenAlertWithIcon,F as OpenClosable,P as OpenClosableWithCancel,R as OpenDescribedByAttribute,A as OpenLongContent,z as OpenNonmodal,k as OpenSheet,O as OpenStackedAlert,w as Playground,j as Rtl,V as __namedExportsOrder,h as default};