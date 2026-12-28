import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{t as r}from"./checkbox-6E-W3_Ya.js";import{n as i}from"./button-CwBVBUmn.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{n as s,t as c}from"./isolate-Dw2Yrcnw.js";import{t as l}from"./input-DAPhrMlt.js";import{t as u}from"./field-DizlntCw.js";import{t as d}from"./input-group-CGwj-PBi.js";import{t as f}from"./switch-D1-eOa-C.js";import{t as p}from"./textarea-CWXa_YfV.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),c(),r(),i(),l(),d(),f(),p(),u(),o(),m={title:`Forms/Field`,component:`pl-field`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},h=(e,n=`28rem`)=>t`<div
    style="display:grid;gap:var(--pl-space-4);padding:var(--pl-space-4);max-inline-size:${n}"
  >
    ${e}
  </div>`,g={...a({label:`Email`,description:`We only use it to send your receipt.`,orientation:[`vertical`,`horizontal`,`responsive`]}),render:({label:e,description:n,orientation:r})=>h(t`<pl-field orientation=${r}
        ><label slot="label">${e}</label
        ><pl-input type="email" placeholder="you@example.com"></pl-input
        ><span slot="description">${n}</span></pl-field
      >`)},_={render:()=>h(t`<pl-field id="field">
        <label slot="label" id="label">Email</label>
        <pl-input
          id="control"
          type="email"
          placeholder="you@example.com"
        ></pl-input>
        <span slot="description" id="description"
          >We only use it to send your receipt.</span
        >
      </pl-field>`)},v={render:()=>h(t`<pl-field id="field" invalid>
        <label slot="label" id="label">Invite link</label>
        <pl-input-group>
          <pl-button slot="start" id="addon">Copy</pl-button>
          <pl-input id="control" value="example.test/invite"></pl-input>
        </pl-input-group>
        <span slot="description">Anyone with the link can join.</span>
        <span slot="error">The link has expired.</span>
      </pl-field>`)},y={render:()=>h(t`<pl-field id="field" invalid>
        <label slot="label">Email</label>
        <pl-input id="control" type="email" value="nope"></pl-input>
        <span slot="description">We only use it to send your receipt.</span>
        <span slot="error" id="error"
          >Enter an address such as name@example.com.</span
        >
      </pl-field>`)},b={render:()=>h(t`<pl-field id="field">
        <label slot="label">Notes</label>
        <pl-textarea id="control"></pl-textarea>
        <span slot="description">Visible to your team.</span>
      </pl-field>`)},x={render:()=>h(t`<pl-field id="field">
        <span slot="label" id="label">Display name</span>
        <pl-input id="control"></pl-input>
      </pl-field>`)},S={render:()=>h(t`<pl-field id="field" orientation="horizontal">
        <label slot="label">Display name</label>
        <pl-input id="control"></pl-input>
        <span slot="description">Shown on your profile.</span>
      </pl-field>`,`40rem`)},C={render:()=>h([t`<div id="narrow" style="inline-size:20rem">
          <pl-field orientation="responsive">
            <label slot="label">Display name</label>
            <pl-input></pl-input>
          </pl-field>
        </div>`,t`<div id="wide" style="inline-size:40rem">
          <pl-field orientation="responsive">
            <label slot="label">Display name</label>
            <pl-input></pl-input>
          </pl-field>
        </div>`],`40rem`)},w={render:()=>h([t`<pl-field id="checkbox" orientation="horizontal">
        <label slot="label">Accept the terms</label>
        <pl-checkbox></pl-checkbox>
        <span slot="description">You can read them before you agree.</span>
      </pl-field>`,t`<pl-field id="switch" orientation="horizontal">
        <label slot="label">Notifications</label>
        <pl-switch></pl-switch>
        <span slot="description">Alerts for new replies.</span>
      </pl-field>`])},T={render:()=>h(t`<pl-fieldset id="fieldset">
        <span slot="legend" id="legend">Profile</span>
        <span slot="description" id="description"
          >This appears on your public page.</span
        >
        <pl-field>
          <label slot="label">Name</label>
          <pl-input id="name"></pl-input>
        </pl-field>
        <pl-field orientation="horizontal">
          <label slot="label">Show my email</label>
          <pl-switch id="email"></pl-switch>
        </pl-field>
      </pl-fieldset>`)},E={render:()=>h(t`<pl-fieldset id="fieldset" disabled>
        <span slot="legend">Billing</span>
        <pl-field>
          <label slot="label">Card holder</label>
          <pl-input id="name"></pl-input>
        </pl-field>
        <pl-field orientation="horizontal">
          <label slot="label">Save this card</label>
          <pl-checkbox id="save"></pl-checkbox>
        </pl-field>
      </pl-fieldset>`)},D={render:()=>h(t`<pl-field id="field" orientation="horizontal">
        <label slot="label">Name</label>
        <pl-input id="control"></pl-input>
        <span slot="description"
          >${s(!0,`Shown on your profile.`)}</span
        >
      </pl-field>`,`40rem`),globals:{dir:`rtl`}},O={render:()=>h(t`<pl-field id="field" invalid>
        <label slot="label">Email</label>
        <pl-input type="email" value="nope"></pl-input>
        <span slot="description">We only use it to send your receipt.</span>
        <span slot="error">Enter an address such as name@example.com.</span>
      </pl-field>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},k=[`Playground`,`Default`,`InputGroup`,`Invalid`,`Textarea`,`SpanLabel`,`Horizontal`,`Responsive`,`Toggles`,`Fieldset`,`DisabledFieldset`,`Rtl`,`Glass`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...playground({
    label: "Email",
    description: "We only use it to send your receipt.",
    orientation: ["vertical", "horizontal", "responsive"],
  }),
  render: ({ label, description, orientation }) =>
    column(
      html\`<pl-field orientation=\${orientation}
        ><label slot="label">\${label}</label
        ><pl-input type="email" placeholder="you@example.com"></pl-input
        ><span slot="description">\${description}</span></pl-field
      >\`,
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field">
        <label slot="label" id="label">Email</label>
        <pl-input
          id="control"
          type="email"
          placeholder="you@example.com"
        ></pl-input>
        <span slot="description" id="description"
          >We only use it to send your receipt.</span
        >
      </pl-field>\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field" invalid>
        <label slot="label" id="label">Invite link</label>
        <pl-input-group>
          <pl-button slot="start" id="addon">Copy</pl-button>
          <pl-input id="control" value="example.test/invite"></pl-input>
        </pl-input-group>
        <span slot="description">Anyone with the link can join.</span>
        <span slot="error">The link has expired.</span>
      </pl-field>\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field" invalid>
        <label slot="label">Email</label>
        <pl-input id="control" type="email" value="nope"></pl-input>
        <span slot="description">We only use it to send your receipt.</span>
        <span slot="error" id="error"
          >Enter an address such as name@example.com.</span
        >
      </pl-field>\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field">
        <label slot="label">Notes</label>
        <pl-textarea id="control"></pl-textarea>
        <span slot="description">Visible to your team.</span>
      </pl-field>\`,
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field">
        <span slot="label" id="label">Display name</span>
        <pl-input id="control"></pl-input>
      </pl-field>\`,
    ),
}`,...x.parameters?.docs?.source},description:{story:`The label is not a label element: the field copies its text to the control and still focuses it on click.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field" orientation="horizontal">
        <label slot="label">Display name</label>
        <pl-input id="control"></pl-input>
        <span slot="description">Shown on your profile.</span>
      </pl-field>\`,
      "40rem",
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      [
        html\`<div id="narrow" style="inline-size:20rem">
          <pl-field orientation="responsive">
            <label slot="label">Display name</label>
            <pl-input></pl-input>
          </pl-field>
        </div>\`,
        html\`<div id="wide" style="inline-size:40rem">
          <pl-field orientation="responsive">
            <label slot="label">Display name</label>
            <pl-input></pl-input>
          </pl-field>
        </div>\`,
      ],
      "40rem",
    ),
}`,...C.parameters?.docs?.source},description:{story:`Narrow, the field stacks; at 32rem and wider the label moves beside the control.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-field id="checkbox" orientation="horizontal">
        <label slot="label">Accept the terms</label>
        <pl-checkbox></pl-checkbox>
        <span slot="description">You can read them before you agree.</span>
      </pl-field>\`,
      html\`<pl-field id="switch" orientation="horizontal">
        <label slot="label">Notifications</label>
        <pl-switch></pl-switch>
        <span slot="description">Alerts for new replies.</span>
      </pl-field>\`,
    ]),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-fieldset id="fieldset">
        <span slot="legend" id="legend">Profile</span>
        <span slot="description" id="description"
          >This appears on your public page.</span
        >
        <pl-field>
          <label slot="label">Name</label>
          <pl-input id="name"></pl-input>
        </pl-field>
        <pl-field orientation="horizontal">
          <label slot="label">Show my email</label>
          <pl-switch id="email"></pl-switch>
        </pl-field>
      </pl-fieldset>\`,
    ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-fieldset id="fieldset" disabled>
        <span slot="legend">Billing</span>
        <pl-field>
          <label slot="label">Card holder</label>
          <pl-input id="name"></pl-input>
        </pl-field>
        <pl-field orientation="horizontal">
          <label slot="label">Save this card</label>
          <pl-checkbox id="save"></pl-checkbox>
        </pl-field>
      </pl-fieldset>\`,
    ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field" orientation="horizontal">
        <label slot="label">Name</label>
        <pl-input id="control"></pl-input>
        <span slot="description"
          >\${isolate(true, "Shown on your profile.")}</span
        >
      </pl-field>\`,
      "40rem",
    ),
  globals: { dir: "rtl" },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field" invalid>
        <label slot="label">Email</label>
        <pl-input type="email" value="nope"></pl-input>
        <span slot="description">We only use it to send your receipt.</span>
        <span slot="error">Enter an address such as name@example.com.</span>
      </pl-field>\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...O.parameters?.docs?.source}}}})))()}A();export{_ as Default,E as DisabledFieldset,T as Fieldset,O as Glass,S as Horizontal,v as InputGroup,y as Invalid,g as Playground,C as Responsive,D as Rtl,x as SpanLabel,b as Textarea,w as Toggles,k as __namedExportsOrder,m as default};