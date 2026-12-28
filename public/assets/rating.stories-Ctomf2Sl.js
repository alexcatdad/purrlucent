import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{c as r,d as i,i as a,n as o,o as s,s as c,t as l}from"./lit-DkQ7ggbD.js";import{c as u,l as d,s as f}from"./iframe-Cod5QeOj.js";import{n as p,r as m}from"./locale-CKvC9sI2.js";import{t as h}from"./native-events-D91l1t09.js";import{i as g,n as _,r as v,t as y}from"./directive-CT3Cgvrf.js";var b;function x(){return(x=e((()=>{r(),v(),f(),b=y(class extends _{constructor(e){if(super(e),e.type!==g.PROPERTY&&e.type!==g.ATTRIBUTE&&e.type!==g.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!d(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===s||t===a)return t;let n=e.element,r=e.name;if(e.type===g.PROPERTY){if(t===n[r])return s}else if(e.type===g.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return s}else if(e.type===g.ATTRIBUTE&&n.getAttribute(r)===t+``)return s;return u(e),t}})})))()}function S(){return(S=e((()=>{x()})))()}var C;function w(){return(w=e((()=>{l(),C=i`:host{max-inline-size:100%;font:var(--pl-weight-regular) var(--pl-text-sm)/var(--pl-leading-normal) var(--pl-font-sans);color:var(--pl-color-foreground);display:inline-block}fieldset{border:none;min-inline-size:0;margin:0;padding:0}legend{overflow-wrap:anywhere;padding:0}div{flex-wrap:wrap;display:flex}label{min-inline-size:var(--pl-size-hit-min);min-block-size:var(--pl-size-hit-min);color:var(--pl-color-muted-foreground);border-radius:var(--pl-radius-control);place-items:center;display:grid;position:relative}input{opacity:0;block-size:100%;inline-size:100%;cursor:var(--pl-cursor-interactive);margin:0;position:absolute;inset:0}label:has(:focus-visible){outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(-1 * var(--pl-ring-width))}svg{inline-size:var(--pl-icon-lg);block-size:var(--pl-icon-lg);stroke:currentColor;fill:none;stroke-width:1.75px;stroke-linejoin:round}.filled{fill:currentColor;color:var(--pl-color-accent-text)}fieldset:disabled label,fieldset:disabled .filled{color:var(--pl-color-disabled-foreground)}input:disabled{cursor:var(--pl-cursor-disabled)}@media (hover:hover){label:has(input:enabled:hover){background:var(--pl-color-muted-1)}}@media (forced-colors:active){.filled{color:buttontext}label:has(:focus-visible){outline-color:highlight}}:host([hidden]){display:none}`})))()}var T;function E(){return(E=e((()=>{S(),l(),w(),p(),T=class extends o{static styles=C;static formAssociated=!0;static shadowRootOptions={...o.shadowRootOptions,delegatesFocus:!0};static properties={value:{type:Number},max:{type:Number},label:{},name:{reflect:!0},disabled:{type:Boolean,reflect:!0}};#e=this.attachInternals();#t=!1;constructor(){super(),this.max=5,this.value=0,this.label=``,this.name=``,this.disabled=!1}get form(){return this.#e.form}formDisabledCallback(e){this.#t=e,this.requestUpdate()}formResetCallback(){this.#n(Number(this.getAttribute(`value`)))}formStateRestoreCallback(e){this.#n(Number(e))}#n(e){this.value=e,this.#r()}willUpdate(){this.#r()}#r(){this.max=Number.isFinite(this.max)?Math.min(10,Math.max(1,Math.trunc(this.max))):5,this.value=Number.isFinite(this.value)?Math.min(this.max,Math.max(0,Math.trunc(this.value))):0,this.#i()}#i(){this.#e.setFormValue(this.value?String(this.value):null)}#a=e=>{e.stopPropagation();let t=e.currentTarget;!t.checked||this.#t||this.disabled||(this.value=Number(t.value),this.#i(),this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{value:this.value},bubbles:!0,composed:!0})),h(this,`input`,`change`))};render(){let e=new Intl.NumberFormat(m(this));return c`<fieldset ?disabled=${this.disabled||this.#t}>
      <legend>${this.label}</legend>
      <div>
        ${Array.from({length:this.max},(t,n)=>c`<label>
              <input
                type="radio"
                name="rating"
                value=${n+1}
                .checked=${b(this.value===n+1)}
                aria-label=${e.format(n+1)}
                @input=${e=>e.stopPropagation()}
                @change=${this.#a}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                class=${n<this.value?`filled`:``}
              >
                <path
                  d="M12 2 15 8.5 22 9.5 17 14.5 18.2 22 12 18.3 5.8 22 7 14.5 2 9.5 9 8.5Z"
                />
              </svg>
            </label>`)}
      </div>
    </fieldset>`}},customElements.define(`pl-rating`,T)})))()}var D,O,k,A,j,M;function N(){return(N=e((()=>{n(),l(),E(),t(),{expect:D}=__STORYBOOK_MODULE_TEST__,O={title:`Forms/Rating`,component:`pl-rating`,tags:[`autodocs`]},k={render:()=>c`<form>
      <pl-rating label="Service quality" name="quality" value="3"></pl-rating>
    </form>`,play:async({canvasElement:e})=>{let t=e.querySelector(`pl-rating`);await D(t.shadowRoot.querySelectorAll(`input`)).toHaveLength(5),await D(t.shadowRoot.querySelector(`input[value="3"]`)).toBeChecked()}},A={render:()=>c`<pl-rating label="Delivery" value="2" max="4" disabled></pl-rating>`},j={...k,globals:{dir:`rtl`}},M=[`Default`,`Disabled`,`Rtl`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<form>
      <pl-rating label="Service quality" name="quality" value="3"></pl-rating>
    </form>\`,
  play: async ({ canvasElement }) => {
    const rating = canvasElement.querySelector("pl-rating")!;
    await expect(rating.shadowRoot!.querySelectorAll("input")).toHaveLength(5);
    await expect(
      rating.shadowRoot!.querySelector('input[value="3"]'),
    ).toBeChecked();
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-rating label="Delivery" value="2" max="4" disabled></pl-rating>\`,
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ ...Default, globals: { dir: "rtl" } }`,...j.parameters?.docs?.source}}}})))()}N();export{k as Default,A as Disabled,j as Rtl,M as __namedExportsOrder,O as default};