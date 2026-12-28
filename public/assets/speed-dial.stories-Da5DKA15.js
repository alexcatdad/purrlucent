import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,n,s as r,t as i,u as a}from"./lit-DkQ7ggbD.js";import{i as o,n as s}from"./locale-CKvC9sI2.js";import{a as c,i as l}from"./position-CZvXKl4q.js";import{n as u}from"./button-CwBVBUmn.js";import{n as d,t as f}from"./anchored-DdMek_c2.js";import{n as p,t as m}from"./playground-Dyv60RE3.js";import{n as h,t as g}from"./fab.css-BUriBq_L.js";var _;function v(){return(v=e((()=>{i(),_=t`[part=actions]{box-sizing:border-box;inline-size:max-content;max-inline-size:min(var(--pl-popover-max-inline-size), calc(100dvw - var(--pl-space-4)));max-block-size:calc(100dvh - var(--pl-space-4));margin:var(--pl-space-2) 0;padding:var(--pl-pad-surface);border-radius:var(--pl-radius-panel);background-color:var(--pl-material-panel);color:var(--pl-color-foreground);box-shadow:var(--pl-material-edge), var(--pl-elevation-panel);backdrop-filter:var(--pl-material-panel-filter);border:0;inset:auto;overflow:auto}[part=actions]:popover-open{gap:var(--pl-space-2);display:grid}::slotted(a[href]),::slotted(button){box-sizing:border-box;min-inline-size:var(--pl-size-hit-min);min-block-size:var(--pl-size-hit-min);padding:var(--pl-space-1) var(--pl-pad-control);border-radius:var(--pl-radius-control);background-color:var(--pl-color-secondary);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);text-align:start;overflow-wrap:anywhere;cursor:var(--pl-cursor-interactive);border:0;align-content:center}@media (hover:hover){::slotted(button:enabled:hover),::slotted(a[href]:hover){background-color:var(--pl-color-secondary-pressed)}}::slotted(button:disabled){color:var(--pl-color-disabled-foreground);cursor:var(--pl-cursor-disabled)}::slotted(:focus-visible){outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(-1 * var(--pl-ring-width))}@media (prefers-contrast:more){[part=actions]{box-shadow:var(--pl-boundary)}}@media (forced-colors:active){[part=actions]{border:1px solid canvastext}::slotted(:focus-visible){outline-color:highlight}}`})))()}var y,b;function x(){return(x=e((()=>{i(),d(),c(),s(),h(),v(),y=a`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" />
</svg>`,b=class extends n{static styles=[g,_];static properties={label:{},open:{type:Boolean,reflect:!0}};#e=new f(this,{anchor:()=>this.#t,panel:()=>this.renderRoot.querySelector(`[part="actions"]`),placement:()=>`top-end`});get#t(){return this.renderRoot.querySelector(`[part="button"]`)}constructor(){super(),this.label=``,this.open=!1,new l(this,{enabled:()=>this.open,onDismiss:e=>{e===`outside`&&(this.open=!1)}}),this.addEventListener(`keydown`,e=>{this.open&&e.key===`Escape`&&!e.defaultPrevented&&(e.preventDefault(),e.stopPropagation(),this.open=!1,this.#t.focus())}),this.addEventListener(`focusout`,e=>{let t=e.relatedTarget;t instanceof Node&&!this.contains(t)&&(this.open=!1)})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.open&&this.#e.show()}updated(e){if(e.has(`open`)){if(this.open)this.#e.show();else{let{activeElement:e}=this.getRootNode();e!==this&&this.contains(e)&&this.#t.focus(),this.#e.hide()}e.get(`open`)!==void 0&&this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))}}#n(e){let t=e.composedPath().find(e=>e instanceof HTMLElement&&e.matches(`a[href], button, pl-button`));t instanceof HTMLElement&&!t.matches(`:disabled, [aria-disabled=true], [disabled], [busy]`)&&(this.open=!1)}render(){let e=this.label||o(this).showOptions;return r`<button
        part="button"
        type="button"
        aria-label=${e}
        aria-expanded=${String(this.open)}
        aria-controls="actions"
        @click=${()=>this.open=!this.open}
      >
        <slot name="icon" aria-hidden="true">${y}</slot>
      </button>
      <div
        part="actions"
        id="actions"
        role="group"
        aria-label=${e}
        popover="manual"
      >
        <slot @click=${this.#n}></slot>
      </div>`}},customElements.define(`pl-speed-dial`,b)})))()}var S,C,w,T,E,D,O;function k(){return(k=e((()=>{i(),m(),u(),x(),S={title:`Actions/Speed Dial`,component:`pl-speed-dial`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},C=e=>{let t=e.currentTarget;t.closest(`section`).querySelector(`output`).value=t.textContent.trim()},w=(e=`Create`,t=!1)=>r` <section
    style="display:grid;min-block-size:calc(var(--pl-spacing) * 70);grid-template-rows:auto 1fr auto;justify-items:start;padding:var(--pl-space-4);gap:var(--pl-space-2)"
  >
    <pl-button variant="ghost" @click=${C}>Refresh workspace</pl-button>
    <output aria-label="Last action"></output>
    <pl-speed-dial label=${e} ?open=${t} style="justify-self:end">
      <button type="button" @click=${C}>New note</button>
      <button type="button" @click=${C}>New project</button>
      <button type="button" disabled>Import from template</button>
    </pl-speed-dial>
  </section>`,T={...p({label:`Create`,open:!1},[`pl-toggle`]),render:({label:e,open:t})=>w(e,t)},E={render:()=>w()},D={render:()=>w(`Create`,!0)},O=[`Playground`,`Default`,`Open`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Create", open: false }, ["pl-toggle"]),
  render: ({ label, open }) => example(label, open),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ render: () => example() }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ render: () => example("Create", true) }`,...D.parameters?.docs?.source}}}})))()}k();export{E as Default,D as Open,T as Playground,O as __namedExportsOrder,S as default};