import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,n,s as r,t as i,u as a}from"./lit-DkQ7ggbD.js";import{i as o,n as s}from"./locale-CKvC9sI2.js";import{t as c}from"./native-events-D91l1t09.js";import{n as l,t as u}from"./labels-pgW2b0nh.js";import{n as d}from"./button-CwBVBUmn.js";import{t as f}from"./slot-presence-B7NZbHCM.js";import{t as p}from"./input-group-CGwj-PBi.js";import{t as m}from"./textarea-CWXa_YfV.js";var h;function g(){return(g=e((()=>{i(),h=t`:host{max-inline-size:100%;display:block}:host([hidden]){display:none}pl-input-group{inline-size:100%;display:grid}[hidden]{display:none}pl-textarea{--_h:calc(var(--pl-size-md) + var(--pl-pad-control) * 2)}[slot=start],[slot=end]{align-items:flex-end;gap:var(--pl-gap-controls);padding-block:var(--pl-pad-control)}pl-textarea::part(control){padding-block:calc((var(--_h) - var(--pl-leading-normal)) / 2);max-block-size:calc(var(--pl-leading-normal) * 7 + var(--_h))}`})))()}var _,v,y;function b(){return(b=e((()=>{i(),u(),d(),p(),m(),g(),s(),_=a`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>`,v=a`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" /></svg>`,y=class extends n{static formAssociated=!0;static styles=h;static properties={value:{},label:{},name:{reflect:!0},placeholder:{},required:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},busy:{type:Boolean,reflect:!0},sendLabel:{attribute:`send-label`},stopLabel:{attribute:`stop-label`}};#e=this.attachInternals();#t=0;#n=new ResizeObserver(([e])=>{let t=e?.contentRect.width??0;t!==this.#t&&(this.#t=t,this.#o())});constructor(){super(),this.value=``,this.name=``,this.required=!1,this.disabled=!1,this.busy=!1,this.addEventListener(`focusin`,()=>this.requestUpdate())}get#r(){return this.renderRoot?.querySelector(`pl-textarea`)??null}get#i(){return this.value??``}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.#r&&this.#n.observe(this.#r)}disconnectedCallback(){super.disconnectedCallback(),this.#n.disconnect()}focus(e){this.#r?.focus(e)}get form(){return this.#e.form}get labels(){return this.#e.labels}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}formResetCallback(){this.value=this.getAttribute(`value`)??``}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}formStateRestoreCallback(e){this.value=e}firstUpdated(){this.#r&&this.#n.observe(this.#r)}updated(e){this.#e.setFormValue(this.#i),this.#a(),e.has(`value`)&&this.#r?.updateComplete.then(()=>this.#o())}#a(){if(!this.required||this.#i){this.#e.setValidity({});return}let e=Object.assign(document.createElement(`textarea`),{required:!0});this.#e.setValidity({valueMissing:!0},e.validationMessage,this.#r??void 0)}#o(){let e=this.#r?.shadowRoot?.querySelector(`textarea`);e&&(e.style.blockSize=`0px`,e.style.blockSize=`${e.scrollHeight}px`)}#s(e){this.dispatchEvent(new CustomEvent(e,{detail:{value:this.#i},bubbles:!0,composed:!0}))}#c=e=>{e.stopPropagation(),this.value=e.detail.value,this.#s(`pl-input`),c(this,`input`)};#l=e=>{e.stopPropagation(),this.#s(`pl-change`),c(this,`change`)};#u=e=>{e.key!==`Enter`||e.shiftKey||e.isComposing||e.keyCode===229||(e.preventDefault(),this.busy||this.#d())};#d(){let e=this.#i.trim();e&&(this.dispatchEvent(new CustomEvent(`pl-submit`,{detail:{value:e},bubbles:!0,composed:!0,cancelable:!0}))&&(this.value=``),this.focus())}#f=e=>{if(e.stopPropagation(),!this.busy)return this.#d();this.dispatchEvent(new CustomEvent(`pl-stop`,{bubbles:!0,composed:!0})),this.focus()};render(){let e=this.matches(`:disabled`);return r`<pl-input-group>
      <span slot="start" hidden
        ><slot name="start" @slotchange=${f}></slot
      ></span>
      <pl-textarea
        rows="1"
        resize="none"
        size="lg"
        label=${this.label||l(this.labels)||o(this).message}
        placeholder=${this.placeholder??``}
        .value=${this.#i}
        ?disabled=${e}
        @keydown=${this.#u}
        @input=${e=>e.stopPropagation()}
        @pl-input=${this.#c}
        @pl-change=${this.#l}
      ></pl-textarea>
      <span slot="end"
        ><slot name="end"></slot
        ><pl-button
          icon
          variant="primary"
          aria-label=${this.busy?this.stopLabel||o(this).stop:this.sendLabel||o(this).send}
          ?disabled=${e||!this.busy&&!this.#i.trim()}
          @pl-press=${this.#f}
          >${this.busy?v:_}</pl-button
        ></span
      >
    </pl-input-group>`}},customElements.define(`pl-prompt-input`,y)})))()}export{b as t};