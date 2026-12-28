import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,s as n,t as r}from"./lit-DkQ7ggbD.js";import{n as i,t as a}from"./playground-Dyv60RE3.js";import{n as o,t as s}from"./native-temporal-picker-Nl8HdPkj.js";var c;function l(){return(l=e((()=>{r(),o(),c=class extends s{inputType=`time`;static styles=[...s.styles,t`
      :host {
        inline-size: calc(var(--pl-spacing) * 56);
      }
    `]},customElements.define(`pl-time-picker`,c)})))()}var u,d,f,p;function m(){return(m=e((()=>{r(),a(),l(),u={title:`Forms/Time Picker`,component:`pl-time-picker`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},d={...i({label:`Start time`,size:[`sm`,`md`,`lg`,`xl`]},[`pl-input`,`pl-change`]),render:({label:e,size:t})=>n`<pl-time-picker size=${t} value="09:30">${e}</pl-time-picker>`},f={render:()=>n`
    <form id="form">
      <fieldset id="schedule">
        <legend>Schedule</legend>
        <pl-time-picker
          id="picker"
          name="start"
          value="09:30"
          min="09:00"
          max="17:30"
          step="1800"
          required
          >Start time</pl-time-picker
        >
      </fieldset>
      <button type="reset">Reset schedule</button>
    </form>
  `},p=[`Playground`,`InForm`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Start time", size: ["sm", "md", "lg", "xl"] }, [
    "pl-input",
    "pl-change",
  ]),
  render: ({ label, size }) =>
    html\`<pl-time-picker size=\${size} value="09:30">\${label}</pl-time-picker>\`,
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form">
      <fieldset id="schedule">
        <legend>Schedule</legend>
        <pl-time-picker
          id="picker"
          name="start"
          value="09:30"
          min="09:00"
          max="17:30"
          step="1800"
          required
          >Start time</pl-time-picker
        >
      </fieldset>
      <button type="reset">Reset schedule</button>
    </form>
  \`,
}`,...f.parameters?.docs?.source},description:{story:`Times are required and available at half-hour intervals during business hours.`,...f.parameters?.docs?.description}}}})))()}m();export{f as InForm,d as Playground,p as __namedExportsOrder,u as default};