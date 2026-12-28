import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{n as o,t as s}from"./lens-CK59bb23.js";import{i as c,n as l}from"./locale-CKvC9sI2.js";import{t as u}from"./native-events-D91l1t09.js";import{r as d,t as f}from"./if-defined-BqYPVYvs.js";import{n as p,t as m}from"./field-message-WtBwPqpU.js";import{n as h,t as g}from"./labels-pgW2b0nh.js";import{n as _,t as v}from"./input.css-3U-qBtWb.js";import{n as y,r as b,t as x}from"./aria-forward-SaqLvrxg.js";import{n as S,t as C}from"./playground-Dyv60RE3.js";import{t as w}from"./slot-presence-B7NZbHCM.js";import{t as T}from"./field-DizlntCw.js";function E(e,t){let n=(t??``).split(`,`).map(e=>e.trim().toLowerCase()).filter(Boolean);if(!n.length)return!0;let r=e.name.toLowerCase(),i=e.type.toLowerCase();return n.some(e=>e.startsWith(`.`)?r.endsWith(e):e.endsWith(`/*`)?i.startsWith(e.slice(0,-1)):i===e)}function D(e,t,n){let r=e.filter(e=>E(e,t));return n?r:r.slice(0,1)}var O;function k(){return(k=e((()=>{a(),_(),O=[v,t`:host{inline-size:calc(var(--pl-spacing) * 80);max-inline-size:100%}[part=field]{min-block-size:var(--_h);block-size:auto;padding-block:var(--pl-space-1);cursor:default;flex-wrap:wrap}:host(:state(dragging)) [part=field]{box-shadow:var(--pl-material-edge), 0 0 0 var(--pl-ring-width) var(--pl-color-ring)}[part=description]{color:var(--pl-color-muted-foreground);font-size:var(--pl-text-xs)}input{display:none}[part=button]{box-sizing:border-box;min-block-size:var(--pl-size-hit-min);padding-inline:var(--pl-pad-control);border-radius:var(--pl-radius-control-inner);background:var(--pl-material-control);backdrop-filter:var(--pl-lens,) var(--pl-material-control-filter);color:var(--pl-color-foreground);font:inherit;cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);border:0;flex:none;margin:0}[part=button]:active{background:var(--pl-material-control-pressed)}[part=button]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}[part=button]:disabled{cursor:var(--pl-cursor-disabled);background:var(--pl-color-secondary-disabled);color:var(--pl-color-disabled-foreground)}[part=names]{min-inline-size:0;color:var(--pl-color-muted-foreground);overflow-wrap:anywhere;flex:1 1 0}:host(:state(has-files)) [part=names]{color:inherit}:host(:disabled) [part=names]{color:var(--pl-color-disabled-foreground)}@media (forced-colors:active){[part=button]{color:buttontext;forced-color-adjust:none;background:buttonface;border:1px solid buttontext}[part=button]:focus-visible{outline-color:highlight}[part=button]:disabled{color:graytext;border-color:graytext}[part=names]{color:fieldtext}:host(:state(dragging)) [part=field]{outline:var(--pl-ring-width) solid Highlight}}`]})))()}var A;function j(){return(j=e((()=>{o(),a(),f(),b(),p(),g(),l(),k(),A=class extends r{static formAssociated=!0;static shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0};static styles=O;static properties={label:{},name:{reflect:!0},accept:{reflect:!0},multiple:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},_labelled:{state:!0}};#e=this.attachInternals();#t=new MutationObserver(()=>this.#o());#n=new x(this,()=>this.requestUpdate());#r=[];#i=!1;constructor(){super(),new s(this,`[part=field], [part=button]`),this.addEventListener(`invalid`,()=>{this.#i=!0,this.requestUpdate()}),this.name=``,this.multiple=!1,this.required=!1,this.disabled=!1,this._labelled=!1}get files(){return this.#r}set files(e){this.#r=Array.from(e??[]),this.requestUpdate()}get form(){return this.#e.form}get labels(){return this.#e.labels}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}connectedCallback(){super.connectedCallback(),this.#t.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.#n.observe(),this.#o()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect(),this.#n.disconnect()}formResetCallback(){this.#i=!1,this.files=[]}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}updated(){let e=this.renderRoot,t=e.querySelector(`input`),n=e.querySelector(`button`),r=this.#r,i=Array.from(t.files??[]);if(i.length!==r.length||i.some((e,t)=>e!==r[t])){let e=new DataTransfer;for(let t of r)e.items.add(t);t.files=e.files}let a=this.required&&!r.length,o=c(this).fileRequired;this.#e.setValidity(a?{valueMissing:!0}:{},a?o:``,n);let s=new FormData;if(this.name)for(let e of r)s.append(this.name,e);this.#e.setFormValue(this.name&&r.length?s:null);let l=this.#i&&a;this.#a(`user-invalid`,l),this.#a(`labelled`,this._labelled),this.#a(`has-files`,r.length>0),e.querySelector(`[part=message] span`).textContent=l?o:``;let u=e.querySelector(`#description`).hidden?`names`:`description names`;n.setAttribute(`aria-describedby`,l?`${u} message`:u),n.removeAttribute(`aria-invalid`),y(this,n),n.removeAttribute(`aria-required`)}#a(e,t){t?this.#e.states.add(e):this.#e.states.delete(e)}#o(){this._labelled=[...this.childNodes].some(e=>!(e instanceof Element&&e.slot)&&!!e.textContent?.trim())}#s(e){this.#i=!0,this.files=e,this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{files:e},bubbles:!0,composed:!0})),u(this,`change`)}#c=e=>this.#s(Array.from(e.target.files??[]));#l=e=>{w(e),this.requestUpdate()};#u=()=>this.renderRoot.querySelector(`input`).click();#d(e){return!this.matches(`:disabled`)&&!!e.dataTransfer?.types.includes(`Files`)}#f=e=>{this.#d(e)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`,this.#a(`dragging`,!0))};#p=e=>{let t=e.relatedTarget;t&&e.currentTarget.contains(t)||this.#a(`dragging`,!1)};#m=e=>{if(!this.#d(e))return;e.preventDefault(),this.#a(`dragging`,!1);let t=D(Array.from(e.dataTransfer.files),this.accept,this.multiple);t.length&&this.#s(t)};render(){let e=c(this),t=this.#r.map(e=>e.name).join(`, `);return i`<div part="label" id="label"><slot></slot></div>
      <div part="description" id="description" hidden>
        <slot name="description" @slotchange=${this.#l}></slot>
      </div>
      <div
        part="field"
        role="group"
        aria-labelledby=${d(this._labelled?`label`:void 0)}
        aria-label=${this._labelled?n:d(this.label||h(this.labels))}
        aria-disabled=${this.matches(`:disabled`)?`true`:n}
        @dragenter=${this.#f}
        @dragover=${this.#f}
        @dragleave=${this.#p}
        @drop=${this.#m}
      >
        <input
          type="file"
          tabindex="-1"
          aria-hidden="true"
          accept=${d(this.accept)}
          ?multiple=${this.multiple}
          @change=${this.#c}
        />
        <button
          type="button"
          part="button"
          ?disabled=${this.matches(`:disabled`)}
          @click=${this.#u}
        >
          ${this.multiple?e.chooseFiles:e.chooseFile}
        </button>
        <span part="names" id="names" role="status"
          >${t||e.noFileChosen}</span
        >
      </div>
      ${m}`}},customElements.define(`pl-file-input`,A)})))()}var M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{a(),T(),j(),C(),M={title:`Forms/File Input`,component:`pl-file-input`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},N=e=>i`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,P=(e,t=`text/plain`)=>new File([`sample`],e,{type:t}),F={...S({label:`Attachment`,multiple:!1,disabled:!1},[`pl-change`]),render:({label:e,multiple:t,disabled:n})=>i`<pl-file-input
      label=${e}
      ?multiple=${t}
      ?disabled=${n}
    ></pl-file-input>`},I={render:()=>i`<pl-file-input id="file" label="Attachment"></pl-file-input>`},L={render:()=>N(i`<pl-file-input id="file" accept=".pdf,image/*"
        >Resume<span slot="description"
          >A PDF or an image, up to 5 MB.</span
        ></pl-file-input
      >`)},R={render:()=>N(i`<pl-file-input id="file" multiple accept="image/*"
        >Photos</pl-file-input
      >`)},z={render:()=>N([i`<pl-file-input id="empty" label="Empty"></pl-file-input>`,i`<pl-file-input id="filled" label="Filled"></pl-file-input>`,i`<pl-file-input
        id="several"
        label="Several"
        multiple
      ></pl-file-input>`,i`<pl-file-input
        id="disabled"
        label="Disabled"
        disabled
      ></pl-file-input>`,i`<pl-file-input
        id="invalid"
        label="Invalid"
        required
      ></pl-file-input>`]),play:async({canvasElement:e})=>{let t=t=>e.querySelector(`#${t}`);t(`filled`).files=[P(`report.txt`)],t(`several`).files=[P(`one.txt`),P(`two.txt`)];let n=t(`invalid`);await n.updateComplete,n.checkValidity(),await n.updateComplete}},B={render:()=>i`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-file-input
          id="photos"
          name="photos"
          multiple
          accept="image/*"
          required
          >Photos</pl-file-input
        >
        <pl-file-input id="doc" name="doc">Document</pl-file-input>
      </fieldset>
    </form>
  `},V={parameters:{a11y:{options:{rules:{"aria-allowed-attr":{enabled:!1},"aria-valid-attr-value":{enabled:!1}}}}},render:()=>N(i`
      <label for="file">Resume</label>
      <pl-file-input
        id="file"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
      ></pl-file-input>
      <span id="hint">A PDF, up to 5 MB.</span>
      <span id="problem">Choose a file.</span>
    `)},H={render:()=>N(i`<pl-field id="field" invalid>
        <label slot="label">Resume</label>
        <pl-file-input id="file" accept=".pdf"></pl-file-input>
        <span slot="description">A PDF, up to 5 MB.</span>
        <span slot="error">Choose a file.</span>
      </pl-field>`)},U={render:()=>N(i`<pl-file-input label="Attachment" multiple></pl-file-input>`),globals:{dir:`rtl`}},W={render:()=>N(i`<pl-file-input label="Attachment"></pl-file-input>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},G=[`Playground`,`Default`,`Labelled`,`Multiple`,`States`,`InForm`,`AriaForwarded`,`InField`,`Rtl`,`Glass`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Attachment", multiple: false, disabled: false }, [
    "pl-change",
  ]),
  render: ({ label, multiple, disabled }) =>
    html\`<pl-file-input
      label=\${label}
      ?multiple=\${multiple}
      ?disabled=\${disabled}
    ></pl-file-input>\`,
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-file-input id="file" label="Attachment"></pl-file-input>\`,
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-file-input id="file" accept=".pdf,image/*"
        >Resume<span slot="description"
          >A PDF or an image, up to 5 MB.</span
        ></pl-file-input
      >\`,
    ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-file-input id="file" multiple accept="image/*"
        >Photos</pl-file-input
      >\`,
    ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-file-input id="empty" label="Empty"></pl-file-input>\`,
      html\`<pl-file-input id="filled" label="Filled"></pl-file-input>\`,
      html\`<pl-file-input
        id="several"
        label="Several"
        multiple
      ></pl-file-input>\`,
      html\`<pl-file-input
        id="disabled"
        label="Disabled"
        disabled
      ></pl-file-input>\`,
      html\`<pl-file-input
        id="invalid"
        label="Invalid"
        required
      ></pl-file-input>\`,
    ]),
  play: async ({ canvasElement }) => {
    const find = (id: string) =>
      canvasElement.querySelector<PlFileInput>(\`#\${id}\`)!;
    find("filled").files = [sample("report.txt")];
    find("several").files = [sample("one.txt"), sample("two.txt")];
    const invalid = find("invalid");
    await invalid.updateComplete;
    // checkValidity fires \`invalid\` like a blocked submit, without the browser's own bubble.
    invalid.checkValidity();
    await invalid.updateComplete;
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-file-input
          id="photos"
          name="photos"
          multiple
          accept="image/*"
          required
          >Photos</pl-file-input
        >
        <pl-file-input id="doc" name="doc">Document</pl-file-input>
      </fieldset>
    </form>
  \`,
}`,...B.parameters?.docs?.source},description:{story:`In a form the control submits its files and follows reset, fieldset and validity.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    // The host attributes are forwarded to the inner button, which is where they apply.
    a11y: {
      options: {
        rules: {
          "aria-allowed-attr": { enabled: false },
          "aria-valid-attr-value": { enabled: false },
        },
      },
    },
  },
  render: () =>
    column(html\`
      <label for="file">Resume</label>
      <pl-file-input
        id="file"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
      ></pl-file-input>
      <span id="hint">A PDF, up to 5 MB.</span>
      <span id="problem">Choose a file.</span>
    \`),
}`,...V.parameters?.docs?.source},description:{story:"The host's `aria-*` attributes reach the button, as they do on `pl-input`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-field id="field" invalid>
        <label slot="label">Resume</label>
        <pl-file-input id="file" accept=".pdf"></pl-file-input>
        <span slot="description">A PDF, up to 5 MB.</span>
        <span slot="error">Choose a file.</span>
      </pl-field>\`,
    ),
}`,...H.parameters?.docs?.source},description:{story:"Inside a `pl-field` the field supplies the label, description and error.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`<pl-file-input label="Attachment" multiple></pl-file-input>\`),
  globals: { dir: "rtl" },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`<pl-file-input label="Attachment"></pl-file-input>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...W.parameters?.docs?.source}}}})))()}K();export{V as AriaForwarded,I as Default,W as Glass,H as InField,B as InForm,L as Labelled,R as Multiple,F as Playground,U as Rtl,z as States,G as __namedExportsOrder,M as default};