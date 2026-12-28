import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{n as r}from"./button-CwBVBUmn.js";import{n as i,t as a}from"./playground-Dyv60RE3.js";import{t as o}from"./prompt-input-DsTh8GL7.js";var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),r(),o(),a(),s={title:`AI & Chat/Prompt Input`,component:`pl-prompt-input`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},c=e=>t`<div
    style="display:grid;gap:var(--pl-space-3);padding:var(--pl-space-4);max-inline-size:calc(var(--pl-spacing) * 150)"
  >
    ${e}
  </div>`,l=t`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M12 5v14" />
  <path d="M5 12h14" />
</svg>`,u={...i({placeholder:`Ask anything`,busy:!1,disabled:!1},[`pl-input`,`pl-change`,`pl-submit`,`pl-stop`]),render:({placeholder:e,busy:n,disabled:r})=>c(t`<pl-prompt-input
        placeholder=${e}
        ?busy=${n}
        ?disabled=${r}
      ></pl-prompt-input>`)},d={render:()=>c(t`<pl-prompt-input
        id="prompt"
        placeholder="Ask anything"
      ></pl-prompt-input>`)},f={render:()=>c(t`<pl-prompt-input id="prompt" placeholder="Ask anything">
        <pl-button slot="start" icon variant="ghost" aria-label="Attach"
          >${l}</pl-button
        >
        <pl-button slot="end" variant="ghost">Model</pl-button>
      </pl-prompt-input>`)},p={render:()=>c(t`<pl-prompt-input
        id="prompt"
        value=${`Summarize the release notes:
- Fixes
- Features
- Breaking changes`}
      ></pl-prompt-input>`)},m={render:()=>c(t`<pl-prompt-input
        id="prompt"
        busy
        value="And the next one?"
      ></pl-prompt-input>`)},h={render:()=>c(t`<pl-prompt-input
        id="prompt"
        disabled
        value="Not now"
      ></pl-prompt-input>`)},g={render:()=>c(t`<form id="form">
        <pl-prompt-input
          id="prompt"
          name="message"
          required
          value="Draft"
        ></pl-prompt-input>
      </form>`)},_={render:()=>c(t`<pl-prompt-input id="prompt" placeholder="Ask anything">
        <pl-button slot="start" icon variant="ghost" aria-label="Attach"
          >${l}</pl-button
        >
        <pl-button slot="end" variant="ghost">Model</pl-button>
      </pl-prompt-input>`),globals:{dir:`rtl`}},v={render:()=>c(t`<pl-prompt-input
        id="prompt"
        placeholder="Ask anything"
      ></pl-prompt-input>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},y=[`Playground`,`Default`,`Tools`,`Multiline`,`Busy`,`Disabled`,`Form`,`Rtl`,`Glass`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...playground({ placeholder: "Ask anything", busy: false, disabled: false }, [
    "pl-input",
    "pl-change",
    "pl-submit",
    "pl-stop",
  ]),
  render: ({ placeholder, busy, disabled }) =>
    column(
      html\`<pl-prompt-input
        placeholder=\${placeholder}
        ?busy=\${busy}
        ?disabled=\${disabled}
      ></pl-prompt-input>\`,
    ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-prompt-input
        id="prompt"
        placeholder="Ask anything"
      ></pl-prompt-input>\`,
    ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-prompt-input id="prompt" placeholder="Ask anything">
        <pl-button slot="start" icon variant="ghost" aria-label="Attach"
          >\${plus}</pl-button
        >
        <pl-button slot="end" variant="ghost">Model</pl-button>
      </pl-prompt-input>\`,
    ),
}`,...f.parameters?.docs?.source},description:{story:`Tools sit before the field and before the send button, beside its last line.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-prompt-input
        id="prompt"
        value=\${"Summarize the release notes:\\n- Fixes\\n- Features\\n- Breaking changes"}
      ></pl-prompt-input>\`,
    ),
}`,...p.parameters?.docs?.source},description:{story:`The field grows with its text, up to about eight lines. Shift+Enter adds a line.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-prompt-input
        id="prompt"
        busy
        value="And the next one?"
      ></pl-prompt-input>\`,
    ),
}`,...m.parameters?.docs?.source},description:{story:`While a reply streams, Send becomes Stop and Enter sends nothing.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-prompt-input
        id="prompt"
        disabled
        value="Not now"
      ></pl-prompt-input>\`,
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<form id="form">
        <pl-prompt-input
          id="prompt"
          name="message"
          required
          value="Draft"
        ></pl-prompt-input>
      </form>\`,
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-prompt-input id="prompt" placeholder="Ask anything">
        <pl-button slot="start" icon variant="ghost" aria-label="Attach"
          >\${plus}</pl-button
        >
        <pl-button slot="end" variant="ghost">Model</pl-button>
      </pl-prompt-input>\`,
    ),
  globals: { dir: "rtl" },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-prompt-input
        id="prompt"
        placeholder="Ask anything"
      ></pl-prompt-input>\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...v.parameters?.docs?.source}}}})))()}b();export{m as Busy,d as Default,h as Disabled,g as Form,v as Glass,p as Multiline,u as Playground,_ as Rtl,f as Tools,y as __namedExportsOrder,s as default};