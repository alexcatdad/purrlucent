import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";var c;function l(){return(l=e((()=>{a(),c=t`a{padding-block:var(--pl-space-0-5);color:inherit;overflow-wrap:anywhere}a:any-link{color:var(--pl-color-accent-text);text-underline-offset:.15em;text-decoration:underline}@media (hover:hover){a:any-link:hover{text-decoration-thickness:2px}}a:any-link:active{color:var(--pl-color-foreground);text-decoration-thickness:2px}a:focus-visible{border-radius:var(--pl-radius-control-inner);outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}@media (forced-colors:active){a:any-link{color:linktext}a:active{color:activetext}a:focus-visible{outline-color:highlight}}`})))()}var u;function d(){return(d=e((()=>{a(),l(),u=class extends r{static styles=c;static shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0};static properties={href:{},target:{},rel:{},download:{}};constructor(){super(),this.href=null,this.target=null,this.rel=null,this.download=null}render(){let e=this.href!=null;return i`<a
      part="link"
      href=${this.href??n}
      target=${e?this.target??n:n}
      rel=${e?this.rel??n:n}
      download=${e?this.download??n:n}
      ><slot></slot
    ></a>`}},customElements.define(`pl-link`,u)})))()}var f,p,m,h,g;function _(){return(_=e((()=>{a(),s(),d(),f={title:`Text/Link`,component:`pl-link`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p={...o({label:`Read the guide`,href:`#guide`}),render:({label:e,href:t})=>i`<pl-link href=${t||n}>${e}</pl-link>`},m={render:()=>i`
    <p>For more detail, <pl-link href="#guide">read the guide</pl-link>.</p>
    <h2 id="guide">Guide</h2>
  `},h={render:()=>i`
    <ul>
      <li>
        <pl-link
          href="https://purrlucent.escu.dev/"
          target="_blank"
          rel="noopener"
          >Open Purrlucent in a new tab</pl-link
        >
      </li>
      <li>
        <pl-link href="data:text/plain,Project%20notes" download="notes.txt"
          >Download project notes</pl-link
        >
      </li>
      <li><pl-link>Release notes</pl-link></li>
    </ul>
  `},g=[`Playground`,`Default`,`Destinations`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Read the guide", href: "#guide" }),
  render: ({ label, href }) =>
    html\`<pl-link href=\${href || nothing}>\${label}</pl-link>\`,
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <p>For more detail, <pl-link href="#guide">read the guide</pl-link>.</p>
    <h2 id="guide">Guide</h2>
  \`,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <ul>
      <li>
        <pl-link
          href="https://purrlucent.escu.dev/"
          target="_blank"
          rel="noopener"
          >Open Purrlucent in a new tab</pl-link
        >
      </li>
      <li>
        <pl-link href="data:text/plain,Project%20notes" download="notes.txt"
          >Download project notes</pl-link
        >
      </li>
      <li><pl-link>Release notes</pl-link></li>
    </ul>
  \`,
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as Default,h as Destinations,p as Playground,g as __namedExportsOrder,f as default};