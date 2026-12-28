import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,s as n,t as r}from"./lit-DkQ7ggbD.js";import{n as i,t as a}from"./playground-Dyv60RE3.js";import{n as o,t as s}from"./native-temporal-picker-Nl8HdPkj.js";var c;function l(){return(l=e((()=>{r(),o(),c=class extends s{inputType=`datetime-local`;static styles=[...s.styles,t`
      :host {
        inline-size: calc(var(--pl-spacing) * 76);
      }
    `]},customElements.define(`pl-date-time-picker`,c)})))()}var u,d,f,p;function m(){return(m=e((()=>{r(),a(),l(),u={title:`Forms/Date Time Picker`,component:`pl-date-time-picker`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},d={...i({label:`Appointment`,size:[`sm`,`md`,`lg`,`xl`]},[`pl-input`,`pl-change`]),render:({label:e,size:t})=>n`<pl-date-time-picker size=${t} value="2026-11-18T09:30"
      >${e}</pl-date-time-picker
    >`},f={render:()=>n`
    <form id="form">
      <label for="picker">Appointment</label>
      <pl-date-time-picker
        id="picker"
        name="appointment"
        value="2026-11-18T09:30"
        min="2026-11-18T09:00"
        max="2026-11-20T17:30"
        step="1800"
        required
      ></pl-date-time-picker>
      <button type="reset">Reset appointment</button>
    </form>
  `},p=[`Playground`,`InForm`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Appointment", size: ["sm", "md", "lg", "xl"] }, [
    "pl-input",
    "pl-change",
  ]),
  render: ({ label, size }) =>
    html\`<pl-date-time-picker size=\${size} value="2026-11-18T09:30"
      >\${label}</pl-date-time-picker
    >\`,
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form">
      <label for="picker">Appointment</label>
      <pl-date-time-picker
        id="picker"
        name="appointment"
        value="2026-11-18T09:30"
        min="2026-11-18T09:00"
        max="2026-11-20T17:30"
        step="1800"
        required
      ></pl-date-time-picker>
      <button type="reset">Reset appointment</button>
    </form>
  \`,
}`,...f.parameters?.docs?.source},description:{story:`A required local date and time within the appointment window.`,...f.parameters?.docs?.description}}}})))()}m();export{f as InForm,d as Playground,p as __namedExportsOrder,u as default};