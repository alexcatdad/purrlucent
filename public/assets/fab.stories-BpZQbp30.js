import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t,n,s as r,t as i,u as a}from"./lit-DkQ7ggbD.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{n as c,t as l}from"./fab.css-BUriBq_L.js";var u,d;function f(){return(f=e((()=>{i(),c(),u=a`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" aria-hidden="true">
  <path d="M12 5v14M5 12h14" />
</svg>`,d=class extends n{static styles=l;static shadowRootOptions={...n.shadowRootOptions,delegatesFocus:!0};static properties={label:{},extended:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};constructor(){super(),this.label=``,this.extended=!1,this.disabled=!1}#e(){this.disabled||this.dispatchEvent(new CustomEvent(`pl-press`,{bubbles:!0,composed:!0}))}render(){return r`<button
      part="button"
      type="button"
      aria-label=${this.extended?t:this.label||t}
      ?disabled=${this.disabled}
      @click=${this.#e}
    >
      <slot name="icon" aria-hidden="true">${u}</slot>
      ${this.extended?r`<span>${this.label}</span>`:t}
    </button>`}},customElements.define(`pl-fab`,d)})))()}var p,m,h,g,_,v;function y(){return(y=e((()=>{i(),s(),f(),p={title:`Actions/Fab`,component:`pl-fab`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},m={...o({label:`Create note`,extended:!1,disabled:!1},[`pl-press`]),render:({label:e,extended:t,disabled:n})=>r`<pl-fab
      label=${e}
      ?extended=${t}
      ?disabled=${n}
    ></pl-fab>`},h={render:()=>r`<pl-fab label="Create note"></pl-fab>`},g={render:()=>r`<pl-fab label="Create note" extended>
      <svg
        slot="icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 4h14v16H5zM8 9h8M8 13h8" />
      </svg>
    </pl-fab>`},_={render:()=>r`<pl-fab label="Create note" disabled></pl-fab>`},v=[`Playground`,`Default`,`Extended`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Create note", extended: false, disabled: false }, [
    "pl-press",
  ]),
  render: ({ label, extended, disabled }) =>
    html\`<pl-fab
      label=\${label}
      ?extended=\${extended}
      ?disabled=\${disabled}
    ></pl-fab>\`,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-fab label="Create note"></pl-fab>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-fab label="Create note" extended>
      <svg
        slot="icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 4h14v16H5zM8 9h8M8 13h8" />
      </svg>
    </pl-fab>\`,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-fab label="Create note" disabled></pl-fab>\`,
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Default,_ as Disabled,g as Extended,m as Playground,v as __namedExportsOrder,p as default};