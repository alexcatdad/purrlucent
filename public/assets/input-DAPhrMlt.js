import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t,n,s as r,t as i,u as a}from"./lit-DkQ7ggbD.js";import{n as o,t as s}from"./lens-CK59bb23.js";import{i as c,n as l}from"./locale-CKvC9sI2.js";import{t as u}from"./native-events-D91l1t09.js";import{r as d,t as f}from"./if-defined-BqYPVYvs.js";import{n as p,r as m,t as h}from"./field-message-WtBwPqpU.js";import{n as g,t as _}from"./implicit-submit-CQ3pyDFW.js";import{n as v,t as y}from"./labels-pgW2b0nh.js";import{n as b,r as x}from"./input.css-3U-qBtWb.js";import{n as S,r as C,t as w}from"./aria-forward-SaqLvrxg.js";var T,E,D;function O(){return(O=e((()=>{o(),i(),f(),C(),p(),_(),y(),b(),l(),T=a`<svg part="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></svg>`,E=a`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" /></svg>`,D=class extends n{static formAssociated=!0;static shadowRootOptions={...n.shadowRootOptions,delegatesFocus:!0};static styles=x;static properties={type:{reflect:!0},value:{},label:{},size:{reflect:!0},name:{reflect:!0},placeholder:{},required:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},minlength:{},maxlength:{},min:{},max:{},step:{},pattern:{},autocomplete:{},inputmode:{},clearLabel:{attribute:`clear-label`},_labelled:{state:!0}};#e=this.attachInternals();#t=!1;#n=new MutationObserver(()=>this.#h());#r=new w(this,()=>this.#s());constructor(){super(),new s(this,`[part=field]`),this.addEventListener(`invalid`,()=>{this.#t=!0,this.#s()}),this.addEventListener(`focusin`,()=>this.requestUpdate()),this.type=`text`,this.value=``,this.size=`md`,this.name=``,this.required=!1,this.readonly=!1,this.disabled=!1,this.clearLabel=``,this._labelled=!1}#i=``;get#a(){return this.renderRoot?.querySelector(`input`)}connectedCallback(){super.connectedCallback(),this.#n.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.#r.observe(),this.#h()}disconnectedCallback(){super.disconnectedCallback(),this.#n.disconnect(),this.#r.disconnect()}get form(){return this.#e.form}get labels(){return this.#e.labels}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){this.#i=e,this.#s()}formResetCallback(){this.#t=!1,this.value=this.getAttribute(`value`)??``,this.requestUpdate()}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}formStateRestoreCallback(e){this.value=e}updated(){this.#o(`search`,this.type===`search`),this.#o(`labelled`,this._labelled),this.#o(`clearable`,this.#c),this.#s()}#o(e,t){t?this.#e.states.add(e):this.#e.states.delete(e)}#s(){let e=this.#a;if(!e)return;e.setCustomValidity(this.#i);let t=this.#t&&!e.validity.valid;this.#e.setFormValue(e.value),this.#e.setValidity(e.validity,e.validationMessage,e),this.#o(`user-invalid`,t),t?e.setAttribute(`aria-invalid`,`true`):e.removeAttribute(`aria-invalid`),S(this,e),m(this.renderRoot,e,t)}get#c(){return this.type===`search`&&!!this.value&&!this.readonly&&!this.matches(`:disabled`)}#l(e){this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value},bubbles:!0,composed:!0}))}#u=e=>{this.value=e.target.value,this.#s(),this.#l(`pl-input`)};#d=()=>{this.#t=!0,this.#s(),this.#l(`pl-change`),u(this,`change`)};#f=()=>{this.#t=!0,this.#s()};#p(){let e=this.#a;e.value=``,this.value=``,e.focus(),this.#s(),this.#l(`pl-input`),u(this,`input`),this.#l(`pl-change`),u(this,`change`)}#m=e=>{e.isComposing||e.defaultPrevented||(e.key===`Enter`?g(this.#e.form,e):e.key===`Escape`&&this.#c&&(e.preventDefault(),this.#p()))};#h(){this._labelled=!!this.textContent?.trim()}render(){let e=this.type===`search`;return r`<label part="label" for="control"><slot></slot></label>
      <div part="field">
        ${e?T:t}
        <input
          id="control"
          part="control"
          type=${this.type}
          .value=${this.value}
          name=${d(this.name||void 0)}
          aria-label=${this._labelled?t:d(this.label||v(this.labels))}
          placeholder=${d(this.placeholder)}
          ?required=${this.required}
          ?readonly=${this.readonly}
          ?disabled=${this.matches(`:disabled`)}
          minlength=${d(this.minlength)}
          maxlength=${d(this.maxlength)}
          min=${d(this.min)}
          max=${d(this.max)}
          step=${d(this.step)}
          pattern=${d(this.pattern)}
          autocomplete=${d(this.autocomplete)}
          inputmode=${d(this.inputmode)}
          @input=${this.#u}
          @change=${this.#d}
          @blur=${this.#f}
          @keydown=${this.#m}
        />
        ${this.#c?r`<button
                part="clear"
                type="button"
                aria-label=${this.clearLabel||c(this).clear}
                @mousedown=${e=>e.preventDefault()}
                @click=${()=>this.#p()}
              >
                ${E}
              </button>`:t}
      </div>
      ${h}`}},customElements.define(`pl-input`,D)})))()}export{O as t};