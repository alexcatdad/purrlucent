import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,n,s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./under-glass-omdZExaG.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";var l;function u(){return(u=e((()=>{i(),l=t`:host{--_ratio:1;aspect-ratio:var(--_ratio);display:block;overflow:hidden}:host([hidden]){display:none}::slotted(*){box-sizing:border-box;object-fit:cover;block-size:100%;inline-size:100%;display:block}`})))()}var d,f;function p(){return(p=e((()=>{i(),u(),d=/^\s*\d*\.?\d+\s*(\/\s*\d*\.?\d+\s*)?$/,f=class extends n{static styles=l;static properties={ratio:{}};constructor(){super(),this.ratio=`1`}updated(e){if(!e.has(`ratio`))return;let t=d.test(this.ratio)&&this.ratio.split(`/`).every(e=>Number.parseFloat(e)>0);this.style.setProperty(`--_ratio`,t?this.ratio.trim():`1`)}render(){return r`<slot></slot>`}},customElements.define(`pl-aspect-ratio`,f)})))()}var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{i(),p(),o(),c(),m={title:`Containers/Aspect Ratio`,component:`pl-aspect-ratio`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},h=e=>r`<div
    role="img"
    aria-label=${e}
    style="background:var(--pl-color-track)"
  ></div>`,g=e=>r`<div
    style="display:grid;gap:var(--pl-space-3);padding:var(--pl-space-4);inline-size:calc(var(--pl-spacing) * 60)"
  >
    ${e}
  </div>`,_={...s({ratio:[`16/9`,`4/3`,`1`,`3/4`,`21/9`]}),render:({ratio:e})=>g(r`<pl-aspect-ratio ratio=${e}
        >${h(`Cat on a sofa`)}</pl-aspect-ratio
      >`)},v={render:()=>g(r`<pl-aspect-ratio id="box" ratio="16/9"
        >${h(`Cat on a sofa`)}</pl-aspect-ratio
      >`)},y={render:()=>g([`1`,`4/3`,`16/9`,`21/9`,`3/4`].map(e=>r`<pl-aspect-ratio ratio=${e}
            >${h(`Picture ${e}`)}</pl-aspect-ratio
          >`))},b={render:()=>g(r`<pl-aspect-ratio id="box" ratio="2"
        >${h(`Cat on a sofa`)}</pl-aspect-ratio
      >`)},x={render:()=>g(r`<pl-aspect-ratio ratio="16/9"
        >${h(`Cat on a sofa`)}</pl-aspect-ratio
      >`),globals:{dir:`rtl`}},S={render:()=>a(g(r`<pl-aspect-ratio ratio="16/9"
          >${h(`Cat on a sofa`)}</pl-aspect-ratio
        >`)),globals:{material:`glass`,theme:`dark`,contrast:`more`}},C=[`Playground`,`Default`,`Ratios`,`Updates`,`Rtl`,`Glass`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...playground({ ratio: ["16/9", "4/3", "1", "3/4", "21/9"] }),
  render: ({ ratio }) =>
    column(
      html\`<pl-aspect-ratio ratio=\${ratio}
        >\${picture("Cat on a sofa")}</pl-aspect-ratio
      >\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-aspect-ratio id="box" ratio="16/9"
        >\${picture("Cat on a sofa")}</pl-aspect-ratio
      >\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      ["1", "4/3", "16/9", "21/9", "3/4"].map(
        (ratio) =>
          html\`<pl-aspect-ratio ratio=\${ratio}
            >\${picture(\`Picture \${ratio}\`)}</pl-aspect-ratio
          >\`,
      ),
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-aspect-ratio id="box" ratio="2"
        >\${picture("Cat on a sofa")}</pl-aspect-ratio
      >\`,
    ),
}`,...b.parameters?.docs?.source},description:{story:"Changing `ratio` resizes the box; a value that is not a ratio falls back to 1.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-aspect-ratio ratio="16/9"
        >\${picture("Cat on a sofa")}</pl-aspect-ratio
      >\`,
    ),
  globals: { dir: "rtl" },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      column(
        html\`<pl-aspect-ratio ratio="16/9"
          >\${picture("Cat on a sofa")}</pl-aspect-ratio
        >\`,
      ),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...S.parameters?.docs?.source}}}})))()}w();export{v as Default,S as Glass,_ as Playground,y as Ratios,x as Rtl,b as Updates,C as __namedExportsOrder,m as default};