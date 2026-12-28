import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,n,s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./under-glass-omdZExaG.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";var l;function u(){return(u=e((()=>{i(),l=t`:host{vertical-align:baseline;display:inline-block}:host([hidden]){display:none}kbd{box-sizing:border-box;min-inline-size:calc(var(--pl-leading-normal) + var(--pl-space-1));block-size:calc(var(--pl-leading-normal) + var(--pl-space-1));padding-inline:var(--pl-space-1-5);border:1px solid var(--pl-color-border);border-radius:var(--pl-radius-control-inner);background:var(--pl-color-muted-2);color:var(--pl-color-foreground);font:var(--pl-weight-medium) var(--pl-text-xs) / 1 var(--pl-font-sans);white-space:nowrap;user-select:none;direction:ltr;unicode-bidi:isolate;justify-content:center;align-items:center;display:inline-flex}@media (forced-colors:active){kbd{color:buttontext;background:buttonface;border-color:buttontext}}`})))()}var d;function f(){return(f=e((()=>{i(),u(),d=class extends n{static styles=l;render(){return r`<kbd part="key"><slot></slot></kbd>`}},customElements.define(`pl-kbd`,d)})))()}var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),f(),o(),c(),p={title:`Text/Kbd`,component:`pl-kbd`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},m=`display:flex;align-items:center;gap:var(--pl-space-2);padding:var(--pl-space-4)`,h={...s({shortcut:`⌘K`}),render:({shortcut:e})=>r`<pl-kbd>${e}</pl-kbd>`},g={render:()=>r`<pl-kbd id="key">⌘K</pl-kbd>`},_={render:()=>r`<div style=${m}>
      <pl-kbd id="shortcut">⌃⌥⇧⌘K</pl-kbd>
      <pl-kbd>⌘S</pl-kbd>
      <pl-kbd>Esc</pl-kbd>
    </div>`},v={render:()=>r`<div style=${m}>
      Press <pl-kbd>⌘</pl-kbd><pl-kbd>K</pl-kbd> to search
    </div>`},y={render:()=>r`<div dir="rtl" style=${m}><pl-kbd id="key">⌘K</pl-kbd> بحث</div>`},b={render:()=>a(r`<pl-kbd>⌘K</pl-kbd>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},x=[`Playground`,`Default`,`Shortcut`,`SeparateKeys`,`Rtl`,`Glass`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground({ shortcut: "⌘K" }),
  render: ({ shortcut }) => html\`<pl-kbd>\${shortcut}</pl-kbd>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-kbd id="key">⌘K</pl-kbd>\`,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${row}>
      <pl-kbd id="shortcut">⌃⌥⇧⌘K</pl-kbd>
      <pl-kbd>⌘S</pl-kbd>
      <pl-kbd>Esc</pl-kbd>
    </div>\`,
}`,..._.parameters?.docs?.source},description:{story:`Modifiers in the order Control, Option, Shift, Command, then the key.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style=\${row}>
      Press <pl-kbd>⌘</pl-kbd><pl-kbd>K</pl-kbd> to search
    </div>\`,
}`,...v.parameters?.docs?.source},description:{story:`One element for each key.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div dir="rtl" style=\${row}><pl-kbd id="key">⌘K</pl-kbd> بحث</div>\`,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(html\`<pl-kbd>⌘K</pl-kbd>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...b.parameters?.docs?.source}}}})))()}S();export{g as Default,b as Glass,h as Playground,y as Rtl,v as SeparateKeys,_ as Shortcut,x as __namedExportsOrder,p as default};