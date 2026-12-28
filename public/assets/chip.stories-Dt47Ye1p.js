import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{i as o,n as s}from"./glyphs-DrO1xFQn.js";import{i as c,n as l}from"./locale-CKvC9sI2.js";import{n as u}from"./button-CwBVBUmn.js";import{n as d,t as f}from"./playground-Dyv60RE3.js";var p;function m(){return(m=e((()=>{a(),p=t`:host{vertical-align:middle;border-radius:var(--pl-radius-full);background-color:var(--pl-color-secondary);max-inline-size:100%;color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:inline-flex}:host([hidden]){display:none}:host([selectable][selected]){background-color:var(--pl-color-selected);color:var(--pl-color-selected-foreground)}:host([disabled]){background-color:var(--pl-color-secondary-disabled);color:var(--pl-color-disabled-foreground)}[part]{box-sizing:border-box;min-block-size:var(--pl-size-hit-min);border-radius:inherit;color:inherit;font:inherit;background:0 0;border:0;justify-content:center;align-items:center;margin:0;display:inline-flex}[part=label]{padding:var(--pl-space-1) var(--pl-pad-control);overflow-wrap:anywhere}:host([removable]) [part=label]{padding-inline-end:var(--pl-space-1)}button{min-inline-size:var(--pl-size-hit-min);cursor:var(--pl-cursor-interactive)}button:disabled{cursor:var(--pl-cursor-disabled)}@media (hover:hover){button:enabled:hover{background-color:color-mix(in srgb, currentColor 8%, transparent)}}button:enabled:active{background-color:color-mix(in srgb, currentColor 14%, transparent)}button:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}[part=remove]{flex:none;padding:0}[part=remove] svg{inline-size:var(--pl-icon-sm);block-size:var(--pl-icon-sm)}@media (prefers-contrast:more){:host{box-shadow:var(--pl-boundary)}}@media (forced-colors:active){:host{color:buttontext;background-color:buttonface;border:1px solid buttontext}:host([selectable][selected]:not([disabled])){forced-color-adjust:none;color:highlighttext;background-color:highlight;border-color:highlight}:host([disabled]){color:graytext;border-color:graytext}button:focus-visible{outline-color:highlight}}`})))()}var h;function g(){return(g=e((()=>{a(),o(),l(),m(),h=class extends r{static styles=p;static properties={selectable:{type:Boolean,reflect:!0},selected:{type:Boolean,reflect:!0},removable:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};#e=new MutationObserver(()=>this.requestUpdate());constructor(){super(),this.selectable=!1,this.selected=!1,this.removable=!1,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.#e.observe(this,{childList:!0,characterData:!0,subtree:!0}),this.requestUpdate()}disconnectedCallback(){this.#e.disconnect(),super.disconnectedCallback()}#t(){if(this.disabled)return;let e=!this.selected;this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{selected:e},bubbles:!0,composed:!0,cancelable:!0}))&&(this.selected=e)}#n(){this.disabled||this.dispatchEvent(new CustomEvent(`pl-remove`,{bubbles:!0,composed:!0}))}render(){let e=i`<slot></slot>`;return i`${this.selectable?i`<button
            part="label"
            type="button"
            aria-pressed=${String(this.selected)}
            ?disabled=${this.disabled}
            @click=${this.#t}
          >
            ${e}
          </button>`:i`<span part="label">${e}</span>`}${this.removable?i`<button
            part="remove"
            type="button"
            aria-label=${c(this).removeOption.replace(`{label}`,()=>this.textContent.trim())}
            ?disabled=${this.disabled}
            @click=${this.#n}
          >
            ${s}
          </button>`:n}`}},customElements.define(`pl-chip`,h)})))()}var _,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),f(),u(),g(),_={title:`Actions/Chip`,component:`pl-chip`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},v=`display:flex;flex-wrap:wrap;align-items:center;gap:var(--pl-space-3);padding:var(--pl-space-4)`,y={...d({label:`Design`,selectable:!0,selected:!1,removable:!1,disabled:!1},[`pl-change`,`pl-remove`]),render:({label:e,selectable:t,selected:n,removable:r,disabled:a})=>i`<pl-chip
      ?selectable=${t}
      ?selected=${n}
      ?removable=${r}
      ?disabled=${a}
      >${e}</pl-chip
    >`},b={render:()=>i`<div style=${v}>
      <pl-chip>Draft</pl-chip>
      <pl-chip selectable>Design</pl-chip>
      <pl-chip selectable selected>Engineering</pl-chip>
      <pl-chip selectable removable disabled>Operations</pl-chip>
    </div>`},x=e=>{let t=e.target,n=t.nextElementSibling;t.remove(),(n?.shadowRoot?.querySelector(`[part="remove"]`)??n)?.focus()},S={render:()=>i`<div style=${v} @pl-remove=${x}>
      <pl-chip selectable selected removable>Design</pl-chip>
      <pl-chip removable>Engineering</pl-chip>
      <pl-button>Apply filters</pl-button>
    </div>`},C=[`Playground`,`Default`,`Removable`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Design",
      selectable: true,
      selected: false,
      removable: false,
      disabled: false,
    },
    ["pl-change", "pl-remove"],
  ),
  render: ({ label, selectable, selected, removable, disabled }) =>
    html\`<pl-chip
      ?selectable=\${selectable}
      ?selected=\${selected}
      ?removable=\${removable}
      ?disabled=\${disabled}
      >\${label}</pl-chip
    >\`,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${row}>
      <pl-chip>Draft</pl-chip>
      <pl-chip selectable>Design</pl-chip>
      <pl-chip selectable selected>Engineering</pl-chip>
      <pl-chip selectable removable disabled>Operations</pl-chip>
    </div>\`,
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${row} @pl-remove=\${removeChip}>
      <pl-chip selectable selected removable>Design</pl-chip>
      <pl-chip removable>Engineering</pl-chip>
      <pl-button>Apply filters</pl-button>
    </div>\`,
}`,...S.parameters?.docs?.source},description:{story:`Applications handle removal and keep focus near the removed chip.`,...S.parameters?.docs?.description}}}})))()}w();export{b as Default,y as Playground,S as Removable,C as __namedExportsOrder,_ as default};