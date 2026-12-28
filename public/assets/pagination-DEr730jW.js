import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a,u as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{i as l,n as u}from"./locale-CKvC9sI2.js";import{t as d}from"./native-events-D91l1t09.js";var f;function p(){return(p=e((()=>{a(),f=t`:host{--_size:max(var(--pl-size-md), var(--pl-size-hit-min));background:var(--pl-material-capsule-strong);backdrop-filter:var(--pl-lens,) var(--pl-material-bar-filter);box-shadow:var(--pl-material-edge);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);font-variant-numeric:tabular-nums;display:block}:host([hidden]){display:none}ul{align-items:center;gap:var(--pl-space-1);flex-wrap:wrap;margin:0;padding:0;list-style:none;display:flex}li{display:flex}@media (pointer:coarse){ul{column-gap:var(--pl-space-0-5)}}.control{box-sizing:border-box;min-inline-size:var(--_size);min-block-size:var(--_size);padding:var(--pl-space-1) var(--pl-space-2);border-radius:var(--pl-radius-control);color:inherit;font:inherit;font-variant-numeric:inherit;cursor:var(--pl-cursor-interactive);user-select:none;transition:background-color var(--pl-duration-fast) var(--pl-ease-out);background-color:#0000;border:0;justify-content:center;align-items:center;text-decoration:none;display:inline-flex}.gap{color:var(--pl-color-muted-foreground);user-select:none}.control svg{inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md);flex:none}:host(:dir(rtl)) .control svg{transform:scaleX(-1)}@media (hover:hover){.control:not(:disabled,[aria-disabled=true],[aria-current=page]):hover{background-color:var(--pl-color-muted-3)}}.control:not(:disabled,[aria-disabled=true],[aria-current=page]):active{background-color:var(--pl-color-muted-pressed)}.control:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}.control:is(:disabled,[aria-disabled=true]){cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}.control[aria-current=page]{background-color:color-mix(in srgb, var(--pl-color-selected) 97%, var(--pl-color-shade));box-shadow:var(--pl-boundary);color:var(--pl-color-selected-foreground)}@media (forced-colors:active){.control{transition:none}.control:focus-visible{outline-color:highlight}.control:is(:disabled,[aria-disabled=true]){color:graytext}.control[aria-current=page]{forced-color-adjust:none;color:highlighttext;background-color:highlight}}`})))()}function m(e,t){return Math.min(Math.max(Math.trunc(e)||1,1),t)}function h(e){return Math.max(Math.trunc(e)||1,1)}function g(e,t){return t<=7?Array.from({length:t},(e,t)=>t+1):e<=4?[1,2,3,4,5,`gap`,t]:e>=t-3?[1,`gap`,t-4,t-3,t-2,t-1,t]:[1,`gap`,e-1,e,e+1,`gap`,t]}function _(){return(_=e((()=>{})))()}var v,y,b;function x(){return(x=e((()=>{s(),a(),p(),_(),u(),v=o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5.5-6 6.5 6 6.5" /></svg>`,y=o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6 6.5-6 6.5" /></svg>`,b=class extends r{static styles=f;static properties={page:{type:Number,reflect:!0},total:{type:Number,reflect:!0},label:{type:String},hrefTemplate:{attribute:`href-template`},previousLabel:{attribute:`previous-label`},nextLabel:{attribute:`next-label`}};constructor(){super(),new c(this),this.page=1,this.total=1,this.label=``,this.hrefTemplate=``,this.previousLabel=``,this.nextLabel=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`navigation`)}willUpdate(){this.total=h(this.total),this.page=m(this.page,this.total),this.setAttribute(`aria-label`,this.label||l(this).pagination)}#e(e){return this.hrefTemplate.replaceAll(`{page}`,String(e))}async#t(e,t,n){if(this.hrefTemplate&&(n.ctrlKey||n.metaKey||n.shiftKey||n.altKey)||e===this.page)return;let r=this.renderRoot.querySelector(`:focus`)!==null;if(this.page=e,this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{page:e},bubbles:!0,composed:!0})),d(this,`input`,`change`),await this.updateComplete,!r)return;let i=this.renderRoot;((t===`page`?null:i.querySelector(`[part~="${t}"]:not(:disabled):not([aria-disabled="true"])`))??i.querySelector(`[aria-current="page"]`))?.focus()}#n(e,t,r,a,o=!1,s=!1){let c=s?`page current`:e,l=s?`page`:n,u=a??n;return this.hrefTemplate?o?i`<a
            class="control"
            part=${c}
            role="link"
            aria-disabled="true"
            aria-label=${u}
            >${r}</a
          >`:i`<a
            class="control"
            part=${c}
            href=${this.#e(t)}
            aria-current=${l}
            aria-label=${u}
            @click=${n=>this.#t(t,e,n)}
            >${r}</a
          >`:i`<button
      class="control"
      part=${c}
      type="button"
      ?disabled=${o}
      aria-current=${l}
      aria-label=${u}
      @click=${n=>this.#t(t,e,n)}
    >
      ${r}
    </button>`}render(){let{page:e,total:t}=this;return i`<ul part="list" role="list">
      <li>
        ${this.#n(`previous`,e-1,v,this.previousLabel||l(this).previousPage,e<=1)}
      </li>
      ${g(e,t).map(t=>t===`gap`?i`<li class="gap" part="gap" aria-hidden="true">…</li>`:i`<li>
              ${this.#n(`page`,t,String(t),void 0,!1,t===e)}
            </li>`)}
      <li>
        ${this.#n(`next`,e+1,y,this.nextLabel||l(this).nextPage,e>=t)}
      </li>
    </ul>`}},customElements.define(`pl-pagination`,b)})))()}export{h as i,m as n,_ as r,x as t};