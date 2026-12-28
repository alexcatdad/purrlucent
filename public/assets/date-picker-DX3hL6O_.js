import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a,u as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{i as l,n as u,r as d}from"./locale-CKvC9sI2.js";import{t as f}from"./native-events-D91l1t09.js";import{r as p,t as m}from"./if-defined-BqYPVYvs.js";import{n as h,r as g,t as _}from"./field-message-WtBwPqpU.js";import{n as v,t as y}from"./implicit-submit-CQ3pyDFW.js";import{n as b,t as x}from"./labels-pgW2b0nh.js";import{n as S,t as C}from"./input.css-3U-qBtWb.js";import{n as w,r as T,t as E}from"./aria-forward-SaqLvrxg.js";import{n as D}from"./button-CwBVBUmn.js";import{a as O,i as k,n as A,o as j,r as M,t as N}from"./calendar-DKOlw74o.js";import{t as P}from"./popover-oJ_FS-AS.js";var F;function I(){return(I=e((()=>{a(),S(),F=[C,t`:host{inline-size:calc(var(--pl-spacing) * 44)}[part=field]{padding-inline-end:0}[part=control]{text-overflow:ellipsis;unicode-bidi:plaintext}pl-popover{flex:none}pl-popover::part(panel){max-inline-size:min(calc(var(--pl-size-lg) * 7 + var(--pl-pad-panel) * 2), calc(100vw - var(--pl-space-4)))}@media (pointer:coarse){pl-popover::part(panel){--_week:calc(7 * var(--pl-size-lg) + 8 * 1px);--_spare:calc((100vw - var(--_week)) / 2);--_inset:var(--pl-space-2);--_gutter:clamp(2px, calc(var(--_spare) - var(--_inset)), var(--pl-pad-panel));inline-size:calc(var(--_week) + 2 * var(--_gutter));max-inline-size:100vw;margin-inline:clamp(calc(-1 * var(--_inset)), calc(var(--_spare) - var(--_inset) - 2px), 0px);padding-inline:var(--_gutter)}}@media (prefers-reduced-motion:reduce){pl-popover::part(panel){transition:none}}`]})))()}var L,R,z;function B(){return(B=e((()=>{s(),a(),m(),T(),h(),y(),x(),D(),N(),M(),P(),I(),u(),L=o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z" /><path d="M16 3v4" /><path d="M8 3v4" /><path d="M4 11h16" /></svg>`,R=Symbol(`dateRangeLink`),z=class extends r{static formAssociated=!0;static shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0};static styles=F;static properties={value:{},label:{},size:{reflect:!0},name:{reflect:!0},placeholder:{},min:{reflect:!0},max:{reflect:!0},disabledDates:{attribute:`disabled-dates`,converter:{fromAttribute:e=>(e??``).split(/[\s,]+/).filter(k)}},locale:{reflect:!0},firstDay:{attribute:`first-day`,type:Number},required:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},calendarLabel:{attribute:`calendar-label`},invalidMessage:{attribute:`invalid-message`},rangeMessage:{attribute:`range-message`},_text:{state:!0},_labelled:{state:!0}};#e=this.attachInternals();#t=new MutationObserver(()=>this.#E());#n=new E(this,()=>this.#_());#r=!1;#i=!1;#a=``;#o=``;#s;constructor(){super(),new c(this,`[part=field]`),this.addEventListener(`invalid`,()=>{this.#r=!0,this.#_()}),this.addEventListener(`focusin`,()=>this.requestUpdate()),this.value=``,this.size=`md`,this.name=``,this.disabledDates=[],this.required=!1,this.readonly=!1,this.disabled=!1,this.calendarLabel=``,this.invalidMessage=``,this.rangeMessage=``,this._text=``,this._labelled=!1}get#c(){return this.renderRoot?.querySelector(`input`)}get#l(){return this.renderRoot?.querySelector(`pl-popover`)}get#u(){return d(this,this.locale)}connectedCallback(){super.connectedCallback(),this.#t.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.#n.observe(),this.#E()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect(),this.#n.disconnect()}get form(){return this.#e.form}get labels(){return this.#e.labels}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){this.#o=e,this.#_()}[R](e,t){(t||this.#s?.owner===e)&&(this.#s=t&&{...t,owner:e},this.requestUpdate(),this.#_())}formResetCallback(){this.#r=!1,this.#i=!1;let e=this.getAttribute(`value`);this.value=k(e)?e:``,this.#m(),this.#_(),this.requestUpdate()}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}formStateRestoreCallback(e){this.value=e}#d(e){return e.trim()?O(e,this.#u):void 0}#f(e){return j(e,this.min,this.max,this.disabledDates)}#p(e){let t=this.#d(e);return t&&!this.#f(t)?t:``}#m(){this._text=k(this.value)?A(this.value,this.#u):``;let e=this.#c;e&&(e.value=this._text)}#h=``;willUpdate(e){let t=this.#u;t!==this.#h&&!this.#i&&(this.#h=t,k(this.value)&&this.#m()),e.has(`value`)&&(k(this.value)||(this.value=``),this.value!==this.#p(this._text)&&this.#m(),this.#i||(this.#a=this.value))}updated(){this.#g(`labelled`,this._labelled),this.#_()}#g(e,t){t?this.#e.states.add(e):this.#e.states.delete(e)}#_(){let e=this.#c;if(!e)return;let t=e.value.trim(),n=this.#d(t),r=t?n?this.#f(n)?this.rangeMessage||l(this).unavailableDate:``:this.invalidMessage||l(this).invalidDate:``,i=this.#s,a=i?.peer,o=a&&a.#s,s=o&&o.owner===i?.owner&&o.peer===this,c=e.willValidate&&!this.readonly&&!this.matches(`:disabled`),u=i?.endpoint===`end`&&a&&s&&c&&!a.matches(`:disabled`)&&k(a.value)&&!a.#f(a.value)&&k(this.value)&&a.value>this.value;e.setCustomValidity(this.#o||r||(u?l(this).dateRangeOrder:``));let d=c&&!!(this.#r||u&&a.#r)&&!e.validity.valid;this.#e.setFormValue(this.value||null),c?this.#e.setValidity(e.validity,e.validationMessage,e):this.#e.setValidity({}),this.#g(`user-invalid`,d),d?e.setAttribute(`aria-invalid`,`true`):e.removeAttribute(`aria-invalid`),w(this,e),g(this.renderRoot,e,d),i?.endpoint===`start`&&a&&s&&a.#_()}#v(e){this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value},bubbles:!0,composed:!0}))}#y(){this.#i=!1,this.value!==this.#a&&(this.#a=this.value,this.#v(`pl-change`),f(this,`change`))}#b=e=>{this.#i=!0,this._text=e.target.value,this.value=this.#p(this._text),this.#_(),this.#v(`pl-input`)};#x=()=>{this.#r=!0;let e=this.#d(this._text);e&&!this.#f(e)&&this.#m(),this.#_(),this.#y()};#S=()=>{this.#r=!0,this.#_()};#C=e=>{e.isComposing||e.defaultPrevented||(e.key===`Enter`?v(this.#e.form,e):e.key===`ArrowDown`&&e.altKey&&!this.readonly&&(e.preventDefault(),this.#l?.show()))};#w=e=>{e.stopPropagation(),this.#l.hide(),this.#r=!0,this.value=e.detail.value,this.#m(),this.#_(),this.#v(`pl-input`),f(this,`input`),this.#y()};#T=e=>{e.stopPropagation(),e.detail.open&&this.renderRoot.querySelector(`pl-calendar`)?.focusDay()};#E(){this._labelled=!!this.textContent?.trim()}render(){let e=this.matches(`:disabled`),t=l(this),r=this.calendarLabel||(this.#s?.endpoint===`start`?t.chooseStartDate:this.#s?.endpoint===`end`?t.chooseEndDate:t.chooseDate);return i`<label part="label" for="control"><slot></slot></label>
      <div part="field">
        <input
          id="control"
          part="control"
          type="text"
          .value=${this._text}
          aria-label=${this._labelled?n:p(this.label||b(this.labels))}
          placeholder=${p(this.placeholder)}
          autocomplete="off"
          ?required=${this.required}
          ?readonly=${this.readonly}
          ?disabled=${e}
          @input=${this.#b}
          @change=${this.#x}
          @blur=${this.#S}
          @keydown=${this.#C}
        />
        <pl-popover label=${r} @pl-toggle=${this.#T}>
          <pl-button
            slot="trigger"
            part="trigger"
            icon
            variant="ghost"
            size=${this.size}
            aria-label=${r}
            ?disabled=${e||this.readonly}
          >
            ${L}
          </pl-button>
          <pl-calendar
            part="calendar"
            .value=${this.value}
            min=${p(this.min)}
            max=${p(this.max)}
            .disabledDates=${this.disabledDates}
            locale=${this.#u}
            first-day=${p(this.firstDay)}
            @pl-change=${this.#w}
            @input=${e=>e.stopPropagation()}
            @change=${e=>e.stopPropagation()}
          ></pl-calendar>
        </pl-popover>
      </div>
      ${_}`}},customElements.define(`pl-date-picker`,z)})))()}export{R as n,B as r,z as t};