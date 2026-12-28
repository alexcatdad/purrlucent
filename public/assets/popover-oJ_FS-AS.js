import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t,n,s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./lens-CK59bb23.js";import{a as s,i as c,r as l,t as u}from"./position-CZvXKl4q.js";import{n as d,t as f}from"./anchored-DdMek_c2.js";import{n as p,t as m}from"./glass-entry.css-BNFU1_EJ.js";import{n as h,t as g}from"./popover.css-t_3DzzzM.js";var _;function v(){return(v=e((()=>{i(),d(),s(),p(),a(),u(),g(),_=class extends n{static styles=[m,h];static properties={label:{reflect:!0},placement:{reflect:!0},align:{reflect:!0},open:{type:Boolean,reflect:!0}};constructor(){super(),new o(this,()=>this.renderRoot.querySelector(`[part=panel]`)),this.label=``,this.placement=`bottom`,this.align=`center`,this.open=!1,new c(this,{enabled:()=>this.open,onDismiss:e=>this.#r(e===`escape`)}),this.addEventListener(`focusout`,this.#a)}#e=new f(this,{anchor:()=>this.#t??this,panel:()=>this.shadowRoot.querySelector(`[part=panel]`),placement:()=>l(this.placement,this.align),onPlace:e=>this.#o(e)});get#t(){return this.shadowRoot?.querySelector(`slot[name=trigger]`)?.assignedElements()[0]}get#n(){return this.shadowRoot.querySelector(`[part=panel]`)}show(){this.open=!0}hide(){this.open=!1}#r(e){this.open=!1,e&&this.#t?.focus()}#i(){let e=this.getRootNode();for(let t of e.querySelectorAll(`pl-popover`))t.open&&!t.contains(this)&&!this.contains(t)&&(t.open=!1)}#a=e=>{let t=e.relatedTarget;this.open&&t&&!this.contains(t)&&t!==this&&this.#r(!1)};#o(e){let t=this.#t?.getBoundingClientRect(),n=this.#n;if(!t){delete n.dataset.glassEntry;return}n.dataset.glassEntry=e;let r=n.getBoundingClientRect(),i=e===`top`||e===`bottom`?t.left+t.width/2-r.left:t.top+t.height/2-r.top;n.dataset.side=e,n.style.setProperty(`--_along`,`${i}px`)}#s(){let e=this.#t;e?.setAttribute(`aria-haspopup`,`dialog`),e?.setAttribute(`aria-expanded`,String(this.open))}#c(){let e=this.getRootNode();for(let t of this.children)if(t.slot!==`trigger`){for(let n of[t,...t.querySelectorAll(`*`)])if(n.focus({preventScroll:!0}),e.activeElement===n)return}this.#n.focus({preventScroll:!0})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.open&&this.#e.show()}updated(e){if(this.#s(),!e.has(`open`)){(e.has(`placement`)||e.has(`align`))&&this.open&&this.#e.place();return}let t=e.get(`open`)===void 0;if(this.open)t||this.#i(),this.#e.show(),t||this.#c();else{let e=this.getRootNode().activeElement,t=!!e&&this.contains(e)&&!this.#t?.contains(e);this.#e.hide(),t&&this.#t?.focus()}t||this.dispatchEvent(new CustomEvent(`pl-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))}render(){return r`<slot
        name="trigger"
        @slotchange=${()=>this.#s()}
        @click=${()=>this.open=!this.open}
      ></slot>
      <div
        part="panel"
        role="dialog"
        popover="manual"
        tabindex="-1"
        aria-label=${this.label||t}
      >
        <svg
          part="arrow"
          viewBox="0 0 2 1"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 1L1 0L2 1" />
        </svg>
        <slot></slot>
      </div>`}},customElements.define(`pl-popover`,_)})))()}export{v as t};