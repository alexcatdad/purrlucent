import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{t as l}from"./native-events-D91l1t09.js";import{r as u,t as d}from"./if-defined-BqYPVYvs.js";import{n as f,t as p}from"./playground-Dyv60RE3.js";import{t as m}from"./field-DizlntCw.js";import{i as h,n as g,r as _,t as v}from"./step-grid-DHufAp0F.js";var y;function b(){return(b=e((()=>{o(),y=r`:host{--_len:calc(var(--pl-spacing) * 30);--_h:var(--pl-size-md);--_t:calc(var(--pl-spacing) * 1.5);--_kw:calc(var(--pl-spacing) * 5);--_kh:calc(var(--pl-spacing) * 4);--_tick:2px;--_p:0;box-sizing:border-box;inline-size:var(--_len);min-inline-size:var(--pl-size-hit-min);block-size:max(var(--_h), var(--pl-size-hit-min));vertical-align:middle;touch-action:pan-y;cursor:var(--pl-cursor-interactive);user-select:none;display:inline-block;position:relative}:host([hidden]){display:none}:host([size=lg]){--_h:var(--pl-size-lg);--_kw:calc(var(--pl-spacing) * 6);--_kh:calc(var(--pl-spacing) * 5)}:host([size=xl]){--_h:var(--pl-size-xl);--_kw:calc(var(--pl-spacing) * 6);--_kh:calc(var(--pl-spacing) * 5)}[part=track]{block-size:var(--_t);border-radius:var(--pl-radius-full);background-color:var(--pl-color-track);backdrop-filter:var(--pl-lens,) var(--pl-material-control-filter);box-shadow:var(--pl-material-edge);position:absolute;inset-block-start:calc(50% - var(--_t) / 2);inset-inline:0;overflow:hidden}[part=fill]{block-size:100%;inline-size:calc(var(--_kw) / 2 + var(--_p) * (100% - var(--_kw)));border-radius:var(--pl-radius-full);background-color:var(--_fill,var(--pl-color-selected));display:block}[part=ticks]>span{inline-size:var(--_tick);block-size:var(--_tick);border-radius:var(--pl-radius-full);background-color:var(--pl-color-disabled-foreground);position:absolute;inset-block-start:calc(50% + var(--_t) / 2 + var(--pl-spacing) * .75);inset-inline-start:calc(var(--_kw) / 2 - var(--_tick) / 2 + var(--_i) * (100% - var(--_kw)))}[part=thumb]{inline-size:var(--_kw);block-size:var(--_kh);border-radius:var(--pl-radius-full);background-color:var(--pl-color-thumb);box-shadow:0 .5px calc(var(--pl-spacing) * 1.5) color-mix(in srgb, var(--pl-color-shade) 12%, transparent);transition:scale var(--pl-duration) var(--pl-ease-out), background-color var(--pl-duration-fast) var(--pl-ease-out), box-shadow var(--pl-duration-fast) var(--pl-ease-out);position:absolute;inset-block-start:calc(50% - var(--_kh) / 2);inset-inline-start:calc(var(--_p) * (100% - var(--_kw)))}:host(:state(dragging)){--_fill:color-mix(in srgb, var(--pl-color-selected), var(--pl-color-shade) 12%)}:host(:state(dragging)) [part=thumb]{background-color:color-mix(in srgb, var(--pl-color-thumb) 25%, transparent);box-shadow:0 0 0 1px var(--pl-color-border), inset 0 1px 1px color-mix(in srgb, var(--pl-color-thumb) 70%, transparent), 0 calc(var(--pl-spacing) * .75) calc(var(--pl-spacing) * 1.5) color-mix(in srgb, var(--pl-color-shade) 12%, transparent);scale:1.25}:host(:disabled){cursor:var(--pl-cursor-disabled);--_fill:light-dark(var(--pl-color-muted-5),var(--pl-color-muted-4))}:host(:disabled) [part=ticks]>span{background-color:var(--pl-color-foreground-faint)}:host(:focus-visible){outline:none}:host(:focus-visible) [part=thumb]{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}@media (forced-colors:active){[part=track]{forced-color-adjust:none;background:canvas;border:1px solid buttontext}[part=fill]{forced-color-adjust:none;background:highlight}[part=ticks]>span{forced-color-adjust:none;background:buttontext}[part=thumb]{forced-color-adjust:none;background:buttontext;transition:none}:host(:state(dragging)) [part=thumb]{background:buttontext}:host(:disabled){color:graytext}:host(:disabled) [part=fill],:host(:disabled) [part=thumb],:host(:disabled) [part=ticks]>span{background:graytext}:host(:focus-visible) [part=thumb]{outline-color:highlight}}`})))()}function x(e,{min:t,max:n,step:r}){return r===`any`?v(e<=t||e>=n?e:Number(e.toPrecision(12)),t,n):h(e,{min:t,max:n,step:r})}function S(e,t,n){let r=Number.isFinite(e)?e:0;return{min:r,max:Math.max(r,Number.isFinite(t)?t:100),step:n===`any`||Number.isFinite(n)&&n>0?n:1}}function C(e,t,n){let r=v(e,0,1),i=n?1-r:r;return i===0?t.min:i===1?t.max:x(t.min+i*(t.max-t.min),t)}function w(e,t,n,r){let i=n.max-n.min,a=n.step===`any`,o=n.step===`any`?i/100:n.step,s=a?i/10:Math.max(o,i/10),c=r?-1:1,l={ArrowRight:c*o,ArrowLeft:-c*o,ArrowUp:o,ArrowDown:-o,PageUp:s,PageDown:-s};if(e===`Home`)return n.min;if(e===`End`)return n.max;let u=l[e];if(u!==void 0)return a?x(t+u,n):_(t,u,{min:n.min,max:n.max,step:o})}var T,E;function D(){return(D=e((()=>{g(),T=(e,t)=>Number.isFinite(e)?x(e,t):t.min,E=(e,{min:t,max:n})=>n>t?v((e-t)/(n-t),0,1):0})))()}var O;function k(){return(k=e((()=>{s(),o(),b(),D(),O=class extends i{static formAssociated=!0;static styles=y;static properties={value:{type:Number},min:{type:Number},max:{type:Number},step:{converter:e=>e===`any`?`any`:Number(e)},ticks:{type:Number},label:{},name:{reflect:!0},size:{reflect:!0},disabled:{type:Boolean,reflect:!0}};#e=this.attachInternals();#t;constructor(){super(),new c(this,`[part=track]`),this.value=0,this.min=0,this.max=100,this.step=1,this.ticks=0,this.label=``,this.name=``,this.size=`md`,this.disabled=!1,this.addEventListener(`keydown`,this.#s),this.addEventListener(`pointerdown`,this.#l),this.addEventListener(`pointermove`,this.#u),this.addEventListener(`pointerup`,this.#d),this.addEventListener(`pointercancel`,this.#f)}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`slider`),this.setAttribute(`aria-orientation`,`horizontal`)}disconnectedCallback(){super.disconnectedCallback(),this.#e.states.delete(`dragging`),this.#t=void 0}formResetCallback(){this.value=Number(this.getAttribute(`value`)??0)}formStateRestoreCallback(e){this.value=Number(e)}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}get#n(){return S(this.min,this.max,this.step)}get#r(){return T(this.value,this.#n)}get#i(){return getComputedStyle(this).direction===`rtl`}#a(e){this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value},bubbles:!0,composed:!0})),l(this,e===`pl-input`?`input`:`change`)}#o(e){e!==this.#r&&(this.value=e,this.#a(`pl-input`))}#s=e=>{if(this.matches(`:disabled`)||e.altKey||e.ctrlKey||e.metaKey)return;let t=w(e.key,this.#r,this.#n,this.#i);if(t===void 0)return;e.preventDefault();let n=this.#r;this.#o(t),this.#r!==n&&this.#a(`pl-change`)};#c(e){let t=this.shadowRoot.querySelector(`[part="thumb"]`),n=this.getBoundingClientRect(),r=n.width-t.offsetWidth;this.#o(C(r>0?(e.clientX-n.left-t.offsetWidth/2)/r:0,this.#n,this.#i))}#l=e=>{e.button!==0||this.matches(`:disabled`)||(this.setPointerCapture(e.pointerId),this.#e.states.add(`dragging`),this.#t=this.#r,this.focus(),e.pointerType!==`touch`&&this.#c(e))};#u=e=>{this.hasPointerCapture(e.pointerId)&&!this.matches(`:disabled`)&&this.#c(e)};#d=e=>{e.pointerType===`touch`&&this.#t!==void 0&&this.#c(e),this.#f()};#f=()=>{this.#t!==void 0&&(this.#e.states.delete(`dragging`),this.#r!==this.#t&&this.#a(`pl-change`),this.#t=void 0)};updated(e){let t=this.matches(`:disabled`);this.tabIndex=t?-1:0;let{min:n,max:r}=this.#n;this.setAttribute(`aria-valuemin`,String(n)),this.setAttribute(`aria-valuemax`,String(r)),this.setAttribute(`aria-valuenow`,String(this.#r)),this.label?this.setAttribute(`aria-label`,this.label):e.get(`label`)&&this.removeAttribute(`aria-label`),t?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`),this.style.setProperty(`--_p`,String(E(this.#r,this.#n))),this.#e.setFormValue(String(this.#r))}render(){let e=Math.max(0,Math.floor(this.ticks));return a`<span part="track"><span part="fill"></span></span>${e>1?a`<span part="ticks"
              >${Array.from({length:e},(t,n)=>a`<span style="--_i:${n/(e-1)}"></span>`)}</span
            >`:null}<span part="thumb"></span>`}},customElements.define(`pl-slider`,O)})))()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),o(),d(),m(),k(),p(),t(),{expect:A,userEvent:j}=__STORYBOOK_MODULE_TEST__,M={title:`Forms/Slider`,component:`pl-slider`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},N=e=>a`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,P=e=>{let t=e.target,n=t.closest(`pl-field`)?.querySelector(`[slot=description]`);n&&(n.textContent=String(t.value))},F=e=>a`<pl-field>
    <label slot="label">${e.label}</label>
    <pl-slider
      id=${u(e.id)}
      label=${e.label}
      value=${u(e.value)}
      size=${u(e.size)}
      min=${u(e.min)}
      max=${u(e.max)}
      step=${u(e.step)}
      ticks=${u(e.ticks)}
      ?disabled=${e.disabled}
      @pl-input=${P}
    ></pl-slider>
    <span slot="description">${e.value??0}</span>
  </pl-field>`,I={...f({label:`Volume`,step:[`1`,`5`,`10`],disabled:!1},[`pl-input`,`pl-change`]),render:({label:e,step:t,disabled:n})=>N(F({label:e,step:t,disabled:n,value:50}))},L={render:()=>N(F({id:`slider`,label:`Volume`,value:50}))},R={render:()=>N([`md`,`lg`,`xl`].map(e=>F({size:e,label:`Size ${e}`,value:50})))},z={render:()=>N([0,25,75,100].map(e=>F({label:`Value ${e}`,value:e})))},B={render:()=>N(F({label:`Continuous`,min:0,max:10,step:`any`,value:5}))},V={render:()=>N([`md`,`lg`,`xl`].map(e=>F({size:e,label:`Ticked ${e}`,ticks:5,step:`25`,value:50})))},H={render:()=>N([F({label:`Idle`,value:50}),F({label:`Disabled`,value:50,disabled:!0}),F({label:`Ticked, disabled`,ticks:5,step:`25`,value:50,disabled:!0})])},U={render:()=>a`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-slider
          id="volume"
          name="volume"
          label="Volume"
          value="30"
        ></pl-slider>
        <pl-slider id="bass" name="bass" label="Bass"></pl-slider>
      </fieldset>
    </form>
  `},W={render:()=>N(F({id:`slider`,label:`Volume`,value:50})),play:async({canvasElement:e})=>{let t=e.querySelector(`#slider`),n=[];t.addEventListener(`pl-change`,e=>n.push(e.detail.value)),await t.updateComplete,A(t.getAttribute(`role`)).toBe(`slider`),t.focus(),await j.keyboard(`{ArrowRight}{ArrowRight}{PageDown}{End}`),A(n).toEqual([51,52,42,100]),await t.updateComplete,A(t.getAttribute(`aria-valuenow`)).toBe(`100`)}},G={render:()=>N(F({label:`Volume`,ticks:5,step:`25`,value:25})),globals:{dir:`rtl`}},K={render:()=>N([F({label:`Volume`,value:50}),F({label:`Ticked`,ticks:5,step:`25`,value:50})]),globals:{material:`glass`,theme:`dark`,contrast:`more`}},q=[`Playground`,`Default`,`Sizes`,`Values`,`Continuous`,`Ticks`,`States`,`InForm`,`Keyboard`,`Rtl`,`Glass`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Volume", step: ["1", "5", "10"], disabled: false }, [
    "pl-input",
    "pl-change",
  ]),
  render: ({ label, step, disabled }) =>
    column(slider({ label, step, disabled, value: 50 })),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => column(slider({ id: "slider", label: "Volume", value: 50 })),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map((size) =>
        slider({ size, label: \`Size \${size}\`, value: 50 }),
      ),
    ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      [0, 25, 75, 100].map((value) =>
        slider({ label: \`Value \${value}\`, value }),
      ),
    ),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      slider({
        label: "Continuous",
        min: 0,
        max: 10,
        step: "any",
        value: 5,
      }),
    ),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map((size) =>
        slider({
          size,
          label: \`Ticked \${size}\`,
          ticks: 5,
          step: "25",
          value: 50,
        }),
      ),
    ),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      slider({ label: "Idle", value: 50 }),
      slider({ label: "Disabled", value: 50, disabled: true }),
      slider({
        label: "Ticked, disabled",
        ticks: 5,
        step: "25",
        value: 50,
        disabled: true,
      }),
    ]),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-slider
          id="volume"
          name="volume"
          label="Volume"
          value="30"
        ></pl-slider>
        <pl-slider id="bass" name="bass" label="Bass"></pl-slider>
      </fieldset>
    </form>
  \`,
}`,...U.parameters?.docs?.source},description:{story:`In a form the slider submits its value and follows reset and fieldset.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => column(slider({ id: "slider", label: "Volume", value: 50 })),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlSlider>("#slider")!;
    const values: number[] = [];
    el.addEventListener("pl-change", (event) =>
      values.push((event as CustomEvent<{ value: number }>).detail.value),
    );
    await el.updateComplete;
    expect(el.getAttribute("role")).toBe("slider");
    el.focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}{PageDown}{End}");
    expect(values).toEqual([51, 52, 42, 100]);
    await el.updateComplete;
    expect(el.getAttribute("aria-valuenow")).toBe("100");
  },
}`,...W.parameters?.docs?.source},description:{story:`Keys move the value and fire pl-input and pl-change.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(slider({ label: "Volume", ticks: 5, step: "25", value: 25 })),
  globals: { dir: "rtl" },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      slider({ label: "Volume", value: 50 }),
      slider({ label: "Ticked", ticks: 5, step: "25", value: 50 }),
    ]),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...K.parameters?.docs?.source}}}})))()}J();export{B as Continuous,L as Default,K as Glass,U as InForm,W as Keyboard,I as Playground,G as Rtl,R as Sizes,H as States,V as Ticks,z as Values,q as __namedExportsOrder,M as default};