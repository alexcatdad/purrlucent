import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{n as o,t as s}from"./lens-CK59bb23.js";import{t as c}from"./native-events-D91l1t09.js";import{r as l,t as u}from"./if-defined-BqYPVYvs.js";import{n as d,r as f,t as p}from"./field-message-WtBwPqpU.js";import{n as m,t as h}from"./labels-pgW2b0nh.js";import{n as g,t as _}from"./input.css-3U-qBtWb.js";import{n as v,r as y,t as b}from"./aria-forward-SaqLvrxg.js";var x;function S(){return(S=e((()=>{a(),u(),y(),d(),h(),o(),g(),x=class extends r{static formAssociated=!0;static shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0};static styles=[_,t`
      :host {
        max-inline-size: 100%;
      }

      [part="control"] {
        appearance: auto;
      }
    `];static properties={value:{noAccessor:!0},label:{},size:{reflect:!0},name:{reflect:!0},min:{},max:{},step:{},required:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};#e=this.attachInternals();#t=new MutationObserver(()=>this.requestUpdate());#n=new b(this,()=>this.#c());#r=``;#i=!1;#a=``;constructor(){super(),new s(this,`[part=field]`),this.addEventListener(`invalid`,this.#l),this.addEventListener(`focusin`,()=>this.requestUpdate()),this.size=`md`,this.name=``,this.required=!1,this.readonly=!1,this.disabled=!1}get#o(){return this.renderRoot?.querySelector(`#control`)}get value(){return this.#o?.value??this.#r}set value(e){let t=e??``,n=this.#o;n?(n.value=t,this.#c()):this.#r=t,this.requestUpdate()}get form(){return this.#e.form}get labels(){return this.#e.labels}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){this.#a=e,this.#c()}connectedCallback(){super.connectedCallback(),this.#t.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.#n.observe(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect(),this.#n.disconnect()}formResetCallback(){this.#i=!1,this.value=this.getAttribute(`value`)??``}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}formStateRestoreCallback(e){this.value=e}firstUpdated(){this.#o.value=this.#r}updated(){let e=this.#e.states;this.#s?e.add(`labelled`):e.delete(`labelled`),this.#c()}get#s(){return!!this.textContent?.trim()}#c(){let e=this.#o;if(!e)return;e.setCustomValidity(this.#a),this.#e.setFormValue(e.value),e.willValidate?this.#e.setValidity(e.validity,e.validationMessage,e):this.#e.setValidity({});let t=e.willValidate&&this.#i&&!e.validity.valid;t?(this.#e.states.add(`user-invalid`),e.setAttribute(`aria-invalid`,`true`)):(this.#e.states.delete(`user-invalid`),e.removeAttribute(`aria-invalid`)),v(this,e),f(this.renderRoot,e,t)}#l=()=>{this.#i=!0,this.#c()};#u(e){this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value},bubbles:!0,composed:!0}))}#d=()=>{this.#c(),this.#u(`pl-input`)};#f=e=>{e.stopPropagation(),this.#l(),this.#u(`pl-change`),c(this,`change`)};render(){return i`
      <label part="label" for="control"><slot></slot></label>
      <div part="field">
        <input
          id="control"
          part="control"
          type=${this.inputType}
          aria-label=${this.#s?n:l(this.label||m(this.labels))}
          value=${this.getAttribute(`value`)??``}
          min=${l(this.min)}
          max=${l(this.max)}
          step=${l(this.step)}
          ?required=${this.required}
          ?readonly=${this.readonly}
          ?disabled=${this.disabled||this.matches(`:disabled`)}
          @input=${this.#d}
          @change=${this.#f}
          @blur=${this.#l}
        />
      </div>
      ${p}
    `}}})))()}export{S as n,x as t};