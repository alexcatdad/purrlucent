import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a,u as o}from"./lit-DkQ7ggbD.js";import{n as s,r as c}from"./locale-CKvC9sI2.js";import{n as l,t as u}from"./playground-Dyv60RE3.js";import{n as d,t as f}from"./repeat-BQ_CvqZW.js";var p;function m(){return(m=e((()=>{a(),p=t`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]){display:none}ul{margin:0;padding:0;list-style:none}[part=tree][tabindex="0"]{min-block-size:max(var(--pl-size-md), var(--pl-size-hit-min))}[part=group]{--_row-min:calc(var(--pl-size-hit-min) + var(--pl-space-2) + var(--pl-pad-control) + var(--pl-gap-icon) + 4 * var(--pl-text-sm));padding-inline-start:clamp(0%, 100% - var(--_row-min), var(--pl-indent))}[part=row]{align-items:center;gap:var(--pl-gap-icon);min-block-size:max(var(--pl-size-md), var(--pl-size-hit-min));padding-inline:var(--pl-space-2) var(--pl-pad-control);border-radius:var(--pl-radius-control);cursor:var(--pl-cursor-interactive);display:flex}[part=item]{outline:none}@media (hover:hover){[part=item]:not([aria-selected=true])>[part=row]:hover{background:var(--pl-color-muted-3)}}[part=item][aria-selected=true]>[part=row]{background:var(--pl-color-selected);color:var(--pl-color-selected-foreground)}[part=tree]:focus-visible,[part=item]:focus-visible>[part=row]{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}[part=disclosure]{inline-size:var(--pl-size-hit-min);flex:none;align-self:stretch;place-items:center;display:grid}[part=chevron]{inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md)}:host(:dir(rtl)) [part=chevron]{transform:scaleX(-1)}[part=item][aria-expanded=true]>[part=row] [part=chevron]{transform:rotate(90deg)}[part=label]{overflow-wrap:anywhere;min-inline-size:0;padding-block:var(--pl-space-1)}@media (forced-colors:active){[part=item][aria-selected=true]>[part=row]{forced-color-adjust:none;color:highlighttext;background:highlight}[part=tree]:focus-visible,[part=item]:focus-visible>[part=row]{outline-color:highlight}}`})))()}function h(e,t){let n=[],r=(e,i)=>{for(let a of e)n.push({item:a,parent:i}),a.children?.length&&t.has(a.value)&&r(a.children,a.value)};return r(e),n}function g(e,t,n){let r=new Set(n.map(({item:e})=>e.value)),i=new Map(t.map(({item:e,parent:t})=>[e.value,t]));for(;e!==void 0&&!r.has(e);)e=i.get(e);return e}function _(e,t,n,r,i){let a=n.findIndex(({item:e})=>e.value===t),o=n[a];if(!o)return;let s=e=>({type:`focus`,value:n[e]?.item.value??t});if(e===`ArrowUp`)return s(a-1);if(e===`ArrowDown`)return s(a+1);if(e===`Home`)return s(0);if(e===`End`)return s(n.length-1);if(e===`Enter`||e===` `)return{type:`select`,value:t};let c=!!o.item.children?.length;if(e===(i?`ArrowLeft`:`ArrowRight`))return c?r.has(t)?s(a+1):{type:`expand`,value:t}:s(a);if(e===(i?`ArrowRight`:`ArrowLeft`))return c&&r.has(t)?{type:`collapse`,value:t}:{type:`focus`,value:o.parent??t}}function v(e,t,n,r){let i=e=>e.toLocaleLowerCase(r).normalize(`NFD`).replace(/\p{M}/gu,``),a=i(n),o=e.findIndex(({item:e})=>e.value===t);for(let t=1;t<=e.length;t++){let n=e[(o+t)%e.length].item;if(i(n.label).startsWith(a))return n.value}}var y,b;function x(){return(x=e((()=>{a(),f(),s(),m(),y=o`<svg part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9.25 5.75 5.5 5.5q.75.75 0 1.5l-5.5 5.5" /></svg>`,b=class extends r{static styles=p;static properties={label:{},selected:{reflect:!0},items:{attribute:!1},expanded:{attribute:!1}};#e=[];#t=new Set;#n;#r=!1;#i=``;#a=0;constructor(){super(),this.label=``,this.items=[],this.expanded=[]}focus(e){(this.#o(this.#n)??this.renderRoot?.querySelector(`[role=tree]`))?.focus(e)}#o(e){if(e!==void 0)return this.renderRoot?.querySelector(`[data-value="${CSS.escape(e)}"]`)}#s(e){this.#n=e,this.#o(e)?.focus(),this.requestUpdate()}#c(e){e!==this.selected&&(this.selected=e,this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{value:e},bubbles:!0,composed:!0})))}#l(e,t){let n=new Set(this.expanded);n.has(e)!==t&&(t?n.add(e):n.delete(e),this.expanded=[...n],this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{value:e,expanded:t},bubbles:!0,composed:!0})))}#u(e,t){this.#s(t.value);let n=e.target;t.children?.length&&n.closest(`[part="disclosure"]`)?this.#l(t.value,!this.#t.has(t.value)):this.#c(t.value)}#d=e=>{let t=e.target.dataset.value;t!==void 0&&t!==this.#n&&(this.#n=t,this.requestUpdate())};#f=e=>{if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;let t=e.target.dataset.value;if(t===void 0)return;let n=_(e.key,t,this.#e,this.#t,this.matches(`:dir(rtl)`));n?(e.preventDefault(),this.#i=``,n.type===`focus`?this.#s(n.value):n.type===`select`?this.#c(n.value):this.#l(n.value,n.type===`expand`)):[...e.key].length===1&&(e.preventDefault(),this.#p(e,t))};#p(e,t){e.timeStamp-this.#a>500&&(this.#i=``),this.#a=e.timeStamp;let n=c(this),r=e.key.toLocaleLowerCase(n);this.#i=this.#i===r?r:this.#i+r;let i=v(this.#e,t,this.#i,n);i!==void 0&&this.#s(i)}willUpdate(e){this.#r=!!this.shadowRoot?.activeElement;let t=this.#e;this.#t=new Set(this.expanded),this.#e=h(this.items,this.#t);let n=!this.#r&&e.has(`selected`)?this.selected:this.#n;this.#n=g(n,t,this.#e)??g(this.selected,[],this.#e)??this.#e[0]?.item.value}updated(){this.#r&&this.focus()}#m(e,t,r=`group`){return d(e,e=>e.value,(a,o)=>{let s=!!a.children?.length,c=s&&this.#t.has(a.value),l=`${r}-${o}`;return i`
          <li role="none">
            <div
              part="item"
              role="treeitem"
              @click=${e=>this.#u(e,a)}
              data-value=${a.value}
              tabindex=${a.value===this.#n?0:-1}
              aria-label=${a.label}
              aria-owns=${c?l:n}
              aria-selected=${String(a.value===this.selected)}
              aria-expanded=${s?String(c):n}
              aria-level=${t}
              aria-posinset=${o+1}
              aria-setsize=${e.length}
            >
              <div part="row">
                <span part="disclosure" aria-hidden="true"
                  >${s?y:n}</span
                >
                <span part="label">${a.label}</span>
              </div>
            </div>
            ${c?i`<ul id=${l} role="group" part="group">
                    ${this.#m(a.children,t+1,l)}
                  </ul>`:n}
          </li>
        `})}render(){return i`
      <ul
        part="tree"
        role="tree"
        aria-label=${this.label||n}
        tabindex=${this.#e.length?n:0}
        @keydown=${this.#f}
        @focusin=${this.#d}
      >
        ${this.#m(this.items,1)}
      </ul>
    `}},customElements.define(`pl-tree`,b)})))()}var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{a(),u(),x(),S={title:`Navigation/Tree`,component:`pl-tree`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},C=[{value:`projects`,label:`Projects`,children:[{value:`design`,label:`Design`,children:[{value:`logo`,label:`Logo`}]},{value:`roadmap`,label:`Roadmap`}]},{value:`archive`,label:`Archive`,children:[{value:`earlier`,label:`Earlier releases`}]},{value:`help`,label:`Help`}],w=(e=[])=>i`
  <pl-tree
    id="control"
    label="Workspace"
    .items=${C}
    .expanded=${e}
  ></pl-tree>
  <button type="button">Workspace settings</button>
`,T={...l({label:`Workspace`},[`pl-change`,`pl-toggle`]),render:({label:e})=>i`
    <pl-tree label=${e} .items=${C} .expanded=${[`projects`]}></pl-tree>
  `},E={render:()=>w()},D={render:()=>i`
    <pl-tree
      id="control"
      label="Workspace"
      .items=${C}
      .expanded=${[`projects`,`design`]}
      selected="logo"
    ></pl-tree>
  `},O={render:()=>w(),globals:{dir:`rtl`}},k=[`Playground`,`Default`,`Preselected`,`Rtl`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Workspace" }, ["pl-change", "pl-toggle"]),
  render: ({ label }) => html\`
    <pl-tree label=\${label} .items=\${items} .expanded=\${["projects"]}></pl-tree>
  \`,
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ render: () => render() }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-tree
      id="control"
      label="Workspace"
      .items=\${items}
      .expanded=\${["projects", "design"]}
      selected="logo"
    ></pl-tree>
  \`,
}`,...D.parameters?.docs?.source},description:{story:`A visible selected row receives the first tab stop.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => render(),
  globals: { dir: "rtl" },
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as Default,T as Playground,D as Preselected,O as Rtl,k as __namedExportsOrder,S as default};