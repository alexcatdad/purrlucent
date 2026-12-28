import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{t as s}from"./native-events-D91l1t09.js";import{n as c}from"./button-CwBVBUmn.js";import{n as l,t as u}from"./repeat-BQ_CvqZW.js";function d(e,t){let n=new Set(t),r=new Set,i={available:[],selected:[]};for(let t of e)r.has(t.value)||(r.add(t.value),i[n.has(t.value)?`selected`:`available`].push(t));return i}function f(e,t,n,r){let i=d(e,t)[r].filter(e=>!e.disabled&&n.has(e.value)).map(e=>e.value);if(!i.length)return;let a=new Set(t);for(let e of i)r===`available`?a.add(e):a.delete(e);let o=[];for(let t of e)a.delete(t.value)&&o.push(t.value);return o.push(...a),{value:o,moved:i}}var p;function m(){return(m=e((()=>{o(),p=r`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block;container-type:inline-size}:host([hidden]){display:none}fieldset{border:0;min-inline-size:0;margin:0;padding:0}legend{font-weight:var(--pl-weight-bold);overflow-wrap:anywhere;padding:0}.layout{gap:var(--pl-gap-form);grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);margin-block-start:var(--pl-space-2);display:grid}.column{gap:var(--pl-space-1);min-inline-size:0;display:grid}label{font-weight:var(--pl-weight-semibold);overflow-wrap:anywhere}select{box-sizing:border-box;inline-size:100%;min-inline-size:0;min-block-size:var(--pl-touch-min);padding:var(--pl-space-1);border:1px solid var(--pl-color-input-border);border-radius:var(--pl-radius-control);background-color:var(--pl-color-input);color:var(--pl-color-foreground);font:inherit}select:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}@media (forced-colors:none){select:enabled option:enabled:checked{background-color:var(--pl-color-selected);color:var(--pl-color-selected-foreground)}@supports ((-moz-appearance:none)){select:focus option:enabled:checked{color:light-dark(var(--pl-color-paper),var(--pl-color-ink));box-shadow:inset 0 0 0 100vmax light-dark(var(--pl-color-ink),var(--pl-color-paper))}}}select:disabled,option:disabled{color:var(--pl-color-disabled-foreground)}[part=actions]{align-self:center;align-items:flex-start;gap:var(--pl-gap-controls);flex-direction:column;display:flex}@container (width<=36rem){.layout{grid-template-columns:minmax(0,1fr)}[part=actions]{flex-flow:wrap}}@media (forced-colors:active){select{border-color:buttontext}select:focus-visible{outline-color:highlight}select:disabled,option:disabled{color:graytext}}`})))()}var h,g;function _(){return(_=e((()=>{o(),u(),c(),m(),h=[`available`,`selected`],g=class extends i{static styles=p;static properties={options:{type:Array,useDefault:!0},value:{type:Array,useDefault:!0},label:{useDefault:!0},availableLabel:{attribute:`available-label`,useDefault:!0},selectedLabel:{attribute:`selected-label`,useDefault:!0},addLabel:{attribute:`add-label`,useDefault:!0},removeLabel:{attribute:`remove-label`,useDefault:!0},disabled:{type:Boolean,reflect:!0}};#e=d([],[]);#t={available:new Set,selected:new Set};constructor(){super(),this.options=[],this.value=[],this.label=`Transfer items`,this.availableLabel=`Available`,this.selectedLabel=`Selected`,this.addLabel=`Move to selected`,this.removeLabel=`Move to available`,this.disabled=!1}willUpdate(){this.#e=d(this.#n,this.#r);for(let e of h)this.#t[e]=new Set(this.#e[e].filter(t=>!t.disabled&&this.#t[e].has(t.value)).map(e=>e.value))}get#n(){return Array.isArray(this.options)?this.options:[]}get#r(){return Array.isArray(this.value)?this.value:[]}#i=e=>{e.stopPropagation();let t=e.currentTarget;this.disabled||(this.#t[t.id]=new Set(Array.from(t.selectedOptions).filter(e=>!e.disabled).map(e=>e.value)),this.requestUpdate())};#a=e=>e.stopPropagation();#o=async(e,t)=>{if(e.stopPropagation(),this.disabled)return;let n=f(this.#n,this.#r,this.#t[t],t);if(!n)return;let r=t===`available`?`selected`:`available`;this.#t[t].clear(),this.#t[r]=new Set(n.moved),this.value=n.value,this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{value:[...n.value],moved:n.moved,from:t},bubbles:!0,composed:!0})),s(this,`input`,`change`),await this.updateComplete,this.isConnected&&!this.disabled&&this.renderRoot.querySelector(`#${r}`)?.focus()};#s(e,t){return a`
      <div class="column">
        <label for=${e}>${t}</label>
        <select
          id=${e}
          part=${e}
          multiple
          size="6"
          ?disabled=${this.disabled}
          @input=${this.#a}
          @change=${this.#i}
        >
          ${l(this.#e[e],e=>e.value,t=>a`
              <option
                value=${t.value}
                ?disabled=${t.disabled}
                .selected=${this.#t[e].has(t.value)}
              >
                ${t.label}
              </option>
            `)}
        </select>
      </div>
    `}render(){return a`
      <fieldset part="group" ?disabled=${this.disabled}>
        <legend part="legend">${this.label||`Transfer items`}</legend>
        <div class="layout">
          ${this.#s(`available`,this.availableLabel||`Available`)}
          <div part="actions">
            <pl-button
              part="add"
              ?disabled=${this.disabled||!this.#t.available.size}
              @pl-press=${e=>this.#o(e,`available`)}
              >${this.addLabel||`Move to selected`}</pl-button
            >
            <pl-button
              part="remove"
              ?disabled=${this.disabled||!this.#t.selected.size}
              @pl-press=${e=>this.#o(e,`selected`)}
              >${this.removeLabel||`Move to available`}</pl-button
            >
          </div>
          ${this.#s(`selected`,this.selectedLabel||`Selected`)}
        </div>
      </fieldset>
    `}},customElements.define(`pl-transfer-list`,g)})))()}var v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),o(),_(),t(),{expect:v,userEvent:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x={title:`Forms/Transfer List`,component:`pl-transfer-list`,tags:[`autodocs`]},S=[{value:`ada`,label:`Ada Lovelace`},{value:`annie`,label:`Annie Easley`,disabled:!0},{value:`grace`,label:`Grace Hopper`},{value:`katherine`,label:`Katherine Johnson`,disabled:!0},{value:`mary`,label:`Mary Jackson`}],C=(e=!1)=>a`
  <pl-transfer-list
    label="Project team"
    available-label="Available people"
    selected-label="Team members"
    add-label="Add to team"
    remove-label="Remove from team"
    .options=${S}
    .value=${[`grace`,`katherine`]}
    ?disabled=${e}
  ></pl-transfer-list>
`,w={render:()=>C()},T={render:()=>C(),play:async({canvasElement:e})=>{let t=e.querySelector(`pl-transfer-list`);await t.updateComplete;let n=t.shadowRoot.querySelector(`#available`),r=t.shadowRoot.querySelector(`#selected`),i=t.shadowRoot.querySelector(`pl-button[part="add"]`),a=t.shadowRoot.querySelector(`pl-button[part="remove"]`);await v(n).toHaveAccessibleName(`Available people`),await v(r).toHaveAccessibleName(`Team members`),await y.selectOptions(n,[`ada`,`mary`]),await y.click(i),await b(()=>{v(t.value).toEqual([`ada`,`grace`,`katherine`,`mary`]),v(t.shadowRoot.activeElement).toBe(r)}),await y.click(a),await b(()=>{v(t.value).toEqual([`grace`,`katherine`]),v(t.shadowRoot.activeElement).toBe(n)})}},E={render:()=>C(!0)},D={render:()=>a`
    <pl-transfer-list
      label="فريق المشروع"
      available-label="الأشخاص المتاحون"
      selected-label="أعضاء الفريق"
      add-label="إضافة إلى الفريق"
      remove-label="إزالة من الفريق"
      .options=${[{value:`ali`,label:`علي`},{value:`maryam`,label:`مريم`},{value:`layla`,label:`ليلى`}]}
      .value=${[`maryam`]}
    ></pl-transfer-list>
  `,globals:{dir:`rtl`}},O=[`Default`,`MoveAndReturn`,`Disabled`,`Rtl`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ render: () => team() }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => team(),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector("pl-transfer-list")!;
    await component.updateComplete;
    const available =
      component.shadowRoot!.querySelector<HTMLSelectElement>("#available")!;
    const selected =
      component.shadowRoot!.querySelector<HTMLSelectElement>("#selected")!;
    const add = component.shadowRoot!.querySelector('pl-button[part="add"]')!;
    const remove = component.shadowRoot!.querySelector(
      'pl-button[part="remove"]',
    )!;
    await expect(available).toHaveAccessibleName("Available people");
    await expect(selected).toHaveAccessibleName("Team members");
    await userEvent.selectOptions(available, ["ada", "mary"]);
    await userEvent.click(add);
    await waitFor(() => {
      expect(component.value).toEqual(["ada", "grace", "katherine", "mary"]);
      expect(component.shadowRoot!.activeElement).toBe(selected);
    });
    await userEvent.click(remove);
    await waitFor(() => {
      expect(component.value).toEqual(["grace", "katherine"]);
      expect(component.shadowRoot!.activeElement).toBe(available);
    });
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ render: () => team(true) }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-transfer-list
      label="فريق المشروع"
      available-label="الأشخاص المتاحون"
      selected-label="أعضاء الفريق"
      add-label="إضافة إلى الفريق"
      remove-label="إزالة من الفريق"
      .options=\${[
        { value: "ali", label: "علي" },
        { value: "maryam", label: "مريم" },
        { value: "layla", label: "ليلى" },
      ]}
      .value=\${["maryam"]}
    ></pl-transfer-list>
  \`,
  globals: { dir: "rtl" },
}`,...D.parameters?.docs?.source}}}})))()}k();export{w as Default,E as Disabled,T as MoveAndReturn,D as Rtl,O as __namedExportsOrder,x as default};