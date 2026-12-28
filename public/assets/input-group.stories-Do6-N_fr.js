import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i,u as a}from"./lit-DkQ7ggbD.js";import{n as o}from"./button-CwBVBUmn.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";import{t as l}from"./input-DAPhrMlt.js";import{n as u,t as d}from"./widths-Cz8BV31J.js";import{t as f}from"./input-group-CGwj-PBi.js";import{t as p}from"./textarea-CWXa_YfV.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),o(),l(),p(),f(),d(),c(),t(),{userEvent:m}=__STORYBOOK_MODULE_TEST__,h={title:`Forms/Input Group`,component:`pl-input-group`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},g=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,_=a`<svg slot="start" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a3.5 3.5 0 0 0 5 0l4 -4a3.5 3.5 0 0 0 -5 -5l-.5 .5" /><path d="M14 10a3.5 3.5 0 0 0 -5 0l-4 4a3.5 3.5 0 0 0 5 5l.5 -.5" /></svg>`,v={...s({prefix:`$`,suffix:`USD`},[`pl-input`,`pl-change`]),render:({prefix:e,suffix:t})=>g(r`<pl-input-group
        ><span slot="start">${e}</span><pl-input>Amount</pl-input
        ><span slot="end">${t}</span></pl-input-group
      >`)},y={render:()=>g(r`<pl-input-group id="group">
        <span slot="start">$</span>
        <pl-input id="input">Amount</pl-input>
        <span slot="end">USD</span>
      </pl-input-group>`)},b={render:()=>g([r`<pl-input-group>
        ${_}
        <pl-input>Website</pl-input>
      </pl-input-group>`,r`<pl-input-group>
        <span slot="start">https://</span>
        <pl-input>Domain</pl-input>
        <span slot="end">.com</span>
      </pl-input-group>`,r`<pl-input-group>
        <pl-input type="search" label="Search" placeholder="Search"></pl-input>
        <pl-button slot="end" variant="primary">Go</pl-button>
      </pl-input-group>`,r`<pl-input-group>
        <pl-button slot="start">Copy</pl-button>
        <pl-input label="Invite link" value="example.test/invite"></pl-input>
      </pl-input-group>`])},x={render:()=>u((e,t)=>r`<pl-input-group style=${e}>
          <span slot="start">$</span>
          <pl-input placeholder=${t}>${t}</pl-input>
        </pl-input-group>`)},S={render:()=>g([`md`,`lg`,`xl`].map(e=>r`<pl-input-group>
            <span slot="start">$</span>
            <pl-input
              size=${e}
              label="Size ${e}"
              value="Size ${e}"
            ></pl-input>
            <span slot="end">USD</span>
          </pl-input-group>`))},C={render:()=>g(r`<pl-input-group id="group">
        ${_}
        <pl-textarea label="Notes" placeholder="Notes"></pl-textarea>
      </pl-input-group>`)},w={render:()=>g([r`<pl-input-group>
        <span slot="start">$</span>
        <pl-input label="Disabled" value="10" disabled></pl-input>
        <span slot="end">USD</span>
      </pl-input-group>`,r`<pl-input-group id="invalid">
        <span slot="start">@</span>
        <pl-input
          id="email"
          label="Invalid"
          type="email"
          value="nope"
        ></pl-input>
      </pl-input-group>`]),play:async({canvasElement:e})=>{let t=e.querySelector(`#email`);await t.updateComplete,t.focus(),await m.tab(),await t.updateComplete}},T={render:()=>g(r`<pl-input-group>
        <pl-input aria-describedby="unit">Weight</pl-input>
        <span slot="end" id="unit">kilograms</span>
      </pl-input-group>`)},E={render:()=>g([r`<pl-input-group>
        <span slot="start">$</span>
        <pl-input label="Amount" value="10"></pl-input>
        <span slot="end">USD</span>
      </pl-input-group>`,r`<pl-input-group>
        <pl-input label="Search" value="Value"></pl-input>
        <pl-button slot="end">Go</pl-button>
      </pl-input-group>`]),globals:{dir:`rtl`}},D={render:()=>g(r`<pl-input-group>
        <span slot="start">$</span>
        <pl-input label="Amount" value="10"></pl-input>
        <span slot="end">USD</span>
      </pl-input-group>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},O=[`Playground`,`Default`,`Addons`,`Widths`,`Sizes`,`Textarea`,`States`,`Described`,`Rtl`,`Glass`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...playground({ prefix: "$", suffix: "USD" }, ["pl-input", "pl-change"]),
  render: ({ prefix, suffix }) =>
    column(
      html\`<pl-input-group
        ><span slot="start">\${prefix}</span><pl-input>Amount</pl-input
        ><span slot="end">\${suffix}</span></pl-input-group
      >\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-input-group id="group">
        <span slot="start">$</span>
        <pl-input id="input">Amount</pl-input>
        <span slot="end">USD</span>
      </pl-input-group>\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input-group>
        \${link}
        <pl-input>Website</pl-input>
      </pl-input-group>\`,
      html\`<pl-input-group>
        <span slot="start">https://</span>
        <pl-input>Domain</pl-input>
        <span slot="end">.com</span>
      </pl-input-group>\`,
      html\`<pl-input-group>
        <pl-input type="search" label="Search" placeholder="Search"></pl-input>
        <pl-button slot="end" variant="primary">Go</pl-button>
      </pl-input-group>\`,
      html\`<pl-input-group>
        <pl-button slot="start">Copy</pl-button>
        <pl-input label="Invite link" value="example.test/invite"></pl-input>
      </pl-input-group>\`,
    ]),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    widths(
      (style, label) =>
        html\`<pl-input-group style=\${style}>
          <span slot="start">$</span>
          <pl-input placeholder=\${label}>\${label}</pl-input>
        </pl-input-group>\`,
    ),
}`,...x.parameters?.docs?.source},description:{story:"The width is the group's `inline-size`; the field takes what the addons leave.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-input-group>
            <span slot="start">$</span>
            <pl-input
              size=\${size}
              label="Size \${size}"
              value="Size \${size}"
            ></pl-input>
            <span slot="end">USD</span>
          </pl-input-group>\`,
      ),
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-input-group id="group">
        \${link}
        <pl-textarea label="Notes" placeholder="Notes"></pl-textarea>
      </pl-input-group>\`,
    ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input-group>
        <span slot="start">$</span>
        <pl-input label="Disabled" value="10" disabled></pl-input>
        <span slot="end">USD</span>
      </pl-input-group>\`,
      html\`<pl-input-group id="invalid">
        <span slot="start">@</span>
        <pl-input
          id="email"
          label="Invalid"
          type="email"
          value="nope"
        ></pl-input>
      </pl-input-group>\`,
    ]),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlInput>("#email")!;
    await el.updateComplete;
    el.focus();
    await userEvent.tab();
    await el.updateComplete;
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-input-group>
        <pl-input aria-describedby="unit">Weight</pl-input>
        <span slot="end" id="unit">kilograms</span>
      </pl-input-group>\`,
    ),
}`,...T.parameters?.docs?.source},description:{story:"The field's `aria-describedby` names an addon, so the control reads it as its description.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-input-group>
        <span slot="start">$</span>
        <pl-input label="Amount" value="10"></pl-input>
        <span slot="end">USD</span>
      </pl-input-group>\`,
      html\`<pl-input-group>
        <pl-input label="Search" value="Value"></pl-input>
        <pl-button slot="end">Go</pl-button>
      </pl-input-group>\`,
    ]),
  globals: { dir: "rtl" },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-input-group>
        <span slot="start">$</span>
        <pl-input label="Amount" value="10"></pl-input>
        <span slot="end">USD</span>
      </pl-input-group>\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...D.parameters?.docs?.source}}}})))()}k();export{b as Addons,y as Default,T as Described,D as Glass,v as Playground,E as Rtl,S as Sizes,w as States,C as Textarea,x as Widths,O as __namedExportsOrder,h as default};