import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s}from"./lit-DkQ7ggbD.js";import{n as c,t as l}from"./lens-CK59bb23.js";import{i as u,n as d}from"./locale-CKvC9sI2.js";import{t as f}from"./native-events-D91l1t09.js";import{n as p,r as m}from"./input.css-3U-qBtWb.js";import{t as h}from"./match-DolPLNax.js";import{n as g}from"./button-CwBVBUmn.js";import{n as _,t as v}from"./playground-Dyv60RE3.js";import{t as y}from"./dialog-CMWehYV6.js";var b,x,S;function C(){return(C=e((()=>{s(),b=r`:host{gap:var(--pl-space-2);inline-size:100%;display:grid}[part=list]{box-sizing:border-box;overscroll-behavior:contain;max-block-size:calc(var(--pl-size-row) * 8 + var(--pl-pad-surface) * 2);padding:var(--pl-pad-surface);overflow-y:auto}[part=empty]{box-sizing:border-box;min-block-size:var(--pl-size-row);padding-inline:var(--pl-pad-item);color:var(--pl-color-muted-foreground);align-items:center;display:flex}@media (forced-colors:active){[part=empty]{color:graytext}}`,x=r`:host{box-sizing:border-box;min-block-size:var(--pl-size-row);border-radius:var(--pl-radius-row);padding-block:max(0px, calc((var(--pl-size-row) - 1lh) / 2));padding-inline:var(--pl-pad-item);cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out), color var(--pl-duration-fast) var(--pl-ease-out);align-items:center;display:flex;position:relative}:host([data-filtered]),:host([hidden]){display:none}::slotted([slot=icon]){inline-size:var(--pl-icon-sm);block-size:var(--pl-icon-sm);fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;flex:none;margin-inline-end:var(--pl-gap-icon)}[part=label]{min-inline-size:0;overflow-wrap:anywhere;flex:1;margin-inline-end:var(--pl-space-2)}[part=detail]{color:var(--pl-color-muted-foreground);direction:ltr}:host(:not([disabled])[data-active]){background:var(--pl-color-selected);color:var(--pl-color-selected-foreground)}:host(:not([disabled])[data-active]) [part=detail]{color:inherit}:host([disabled]){cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}@media (forced-colors:active){:host(:not([disabled])[data-active]){color:highlighttext;forced-color-adjust:none;background:highlight}:host([disabled]){color:graytext}}`,S=r`:host{display:block}:host([data-filtered]),:host([hidden]){display:none}[part=heading]{box-sizing:border-box;min-block-size:var(--pl-size-row);padding-inline:var(--pl-pad-item);color:var(--pl-color-muted-foreground);font-weight:var(--pl-weight-bold);overflow-wrap:anywhere;align-items:center;display:flex}@media (forced-colors:active){[part=heading]{color:canvastext}}`})))()}var w,T,E,D,O;function k(){return(k=e((()=>{c(),s(),p(),C(),d(),w=o`<svg part="glyph" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
  <path d="M21 21l-6 -6" />
</svg>`,T=o`<svg viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z"
  />
</svg>`,E=class extends a{static styles=x;static properties={value:{reflect:!0},disabled:{type:Boolean,reflect:!0},detail:{reflect:!0}};constructor(){super(),this.value=``,this.disabled=!1,this.detail=``}get label(){return[...this.childNodes].filter(e=>e instanceof Element?!e.slot:e.nodeType===Node.TEXT_NODE).map(e=>e.textContent).join(``).trim()}get itemValue(){return this.value||this.label}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`)}updated(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return o`<slot name="icon"></slot><span part="label"><slot></slot></span
      ><span part="detail"><slot name="detail">${this.detail}</slot></span>`}},D=class extends a{static styles=S;static properties={label:{reflect:!0}};constructor(){super(),this.label=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`group`)}updated(){this.label?this.setAttribute(`aria-label`,this.label):this.removeAttribute(`aria-label`)}render(){return o`<div part="heading" aria-hidden="true">${this.label}</div>
      <slot></slot>`}},O=class extends a{static shadowRootOptions={...a.shadowRootOptions,delegatesFocus:!0};static styles=[m,b];static properties={label:{reflect:!0},placeholder:{reflect:!0},query:{reflect:!0},emptyLabel:{attribute:`empty-label`},clearLabel:{attribute:`clear-label`},_active:{state:!0}};#e=this.attachInternals();#t=new MutationObserver(()=>this.requestUpdate());constructor(){super(),new l(this,`[part=field]`),this.label=``,this.placeholder=``,this.query=``,this.emptyLabel=``,this.clearLabel=``,this._active=null,this.addEventListener(`click`,this.#d)}get#n(){return[...this.querySelectorAll(`pl-command-item`)]}get#r(){return this.#n.filter(e=>!e.hasAttribute(`data-filtered`))}get#i(){return this.#r.filter(e=>!e.disabled)}get#a(){return this.shadowRoot.querySelector(`[part=control]`)}get#o(){return this.shadowRoot.querySelector(`[part=list]`)}#s(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#c(e){this.query=e,this.#s(`pl-input`,{query:e})}#l(){this.#c(``),this.#a.focus(),f(this,`input`)}#u(e){e.disabled||this.#s(`pl-select`,{value:e.itemValue})}#d=e=>{let t=e.target.closest?.(`pl-command-item`);t&&this.contains(t)&&(this.#a.focus(),this.#u(t))};#f=!1;#p=e=>{let t=e.target.closest?.(`pl-command-item`);t&&!t.disabled&&(this._active=t)};#m=e=>{this.#c(e.target.value)};#h=e=>{if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;let{key:t}=e,n=this.#i;if(this.#f=[`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t),t===`ArrowDown`||t===`ArrowUp`){if(e.preventDefault(),!n.length)return;let r=t===`ArrowDown`,i=this._active?n.indexOf(this._active):-1,a=i<0?r?0:n.length-1:(i+(r?1:-1)+n.length)%n.length;this._active=n[a]}else t===`Home`||t===`End`?(e.preventDefault(),this._active=(t===`Home`?n[0]:n.at(-1))??null):t===`Enter`?(e.preventDefault(),this._active&&this.#u(this._active)):t===`Escape`&&this.query&&(e.preventDefault(),this.#l())};connectedCallback(){super.connectedCallback(),this.#t.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`disabled`]})}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect()}willUpdate(e){let t=this.#n,n=(this.query??``).trim(),r=new Set(h(t.map(e=>e.label),n));t.forEach((e,t)=>e.toggleAttribute(`data-filtered`,!r.has(t)));for(let e of this.querySelectorAll(`pl-command-group`))e.toggleAttribute(`data-filtered`,!e.querySelector(`pl-command-item:not([data-filtered])`));let i=this.#i;!e.has(`query`)&&this._active&&i.includes(this._active)||(this._active=i[0]??null,this.#f=!0)}updated(){for(let e of this.#n)e.toggleAttribute(`data-active`,e===this._active);this.#a.ariaActiveDescendantElement=this._active,this.query?this.#e.states.add(`clearable`):this.#e.states.delete(`clearable`),this.#f&&(this.#f=!1,this._active===this.#i[0]?this.#o.scrollTop=0:this._active?.scrollIntoView({block:`nearest`}))}render(){let e=!this.#r.length;return o`<div part="field">
        ${w}
        <input
          part="control"
          type="text"
          role="combobox"
          autocomplete="off"
          spellcheck="false"
          aria-expanded="true"
          aria-controls="list"
          aria-autocomplete="list"
          aria-label=${this.label||u(this).commands}
          placeholder=${this.placeholder||u(this).search}
          .value=${this.query}
          @input=${this.#m}
          @keydown=${this.#h}
        />
        ${this.query?o`<button
                part="clear"
                type="button"
                aria-label=${this.clearLabel||u(this).clear}
                @mousedown=${e=>e.preventDefault()}
                @click=${()=>this.#l()}
              >
                ${T}
              </button>`:i}
      </div>
      <div
        part="list"
        id="list"
        role="listbox"
        aria-label=${this.label||u(this).commands}
        @mousedown=${e=>e.preventDefault()}
        @pointerover=${this.#p}
      >
        <slot></slot>
        ${e?o`<div part="empty" role="option" aria-disabled="true">
                ${this.emptyLabel||u(this).noResults}
              </div>`:i}
      </div>`}},customElements.define(`pl-command-item`,E),customElements.define(`pl-command-group`,D),customElements.define(`pl-command`,O)})))()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{n(),s(),g(),y(),k(),v(),t(),{expect:A,userEvent:j}=__STORYBOOK_MODULE_TEST__,M={title:`Menus/Command`,component:`pl-command`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},N=o`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M14 3v4a1 1 0 0 0 1 1h4" />
  <path
    d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
  />
</svg>`,P=o`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  <path d="M12 3v3" />
  <path d="M12 18v3" />
  <path d="M3 12h3" />
  <path d="M18 12h3" />
</svg>`,F=o`
  <pl-command-group label="Files">
    <pl-command-item value="new" detail="⌘N">${N}New file</pl-command-item>
    <pl-command-item value="open" detail="⌘O">${N}Open file</pl-command-item>
    <pl-command-item value="save" detail="⌘S" disabled
      >${N}Save all</pl-command-item
    >
  </pl-command-group>
  <pl-command-group label="Settings">
    <pl-command-item value="prefs" detail="⌘,"
      >${P}Preferences</pl-command-item
    >
    <pl-command-item value="keys">${P}Keyboard shortcuts</pl-command-item>
    <pl-command-item value="out">${P}Sign out</pl-command-item>
  </pl-command-group>
`,I=e=>o`<div
    style="padding:var(--pl-space-4);max-inline-size:calc(var(--pl-spacing) * 100)"
  >
    ${e}
  </div>`,L=async e=>{let t=e.querySelector(`#command`);return await t.updateComplete,{el:t,input:t.shadowRoot.querySelector(`input`)}},R={..._({placeholder:`Search commands`},[`pl-input`,`pl-select`]),render:({placeholder:e})=>I(o`<pl-command label="Commands" placeholder=${e}
        >${F}</pl-command
      >`)},z={render:()=>I(o`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >${F}</pl-command
      >`)},B={render:()=>I(o`<pl-command id="command" label="Commands">
        <pl-command-item value="new" detail="⌘N">New file</pl-command-item>
        <pl-command-item value="open" detail="⌘O">Open file</pl-command-item>
        <pl-command-item value="prefs" detail="⌘,">Preferences</pl-command-item>
      </pl-command>`)},V={render:()=>I(o`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >${F}</pl-command
      >`),play:async({canvasElement:e})=>{let{el:t,input:n}=await L(e);await j.type(n,`file`),await t.updateComplete,A(t.query).toBe(`file`)}},H={render:()=>I(o`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >${F}</pl-command
      >`),play:async({canvasElement:e})=>{let{el:t,input:n}=await L(e);await j.type(n,`zzz`),await t.updateComplete,A(t.shadowRoot.querySelector(`[part=empty]`)).not.toBeNull()}},U={render:()=>I(o`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >${F}</pl-command
      >`),play:async({canvasElement:e})=>{let{el:t,input:n}=await L(e);await j.click(n),await j.keyboard(`{ArrowDown}`),await t.updateComplete,A(t.querySelectorAll(`[data-active]`).length).toBe(1)}},W=o`<div style="padding:var(--pl-space-4)">
  <pl-button
    id="trigger"
    @click=${e=>e.currentTarget.nextElementSibling.show()}
    >Open command palette</pl-button
  >
  <pl-dialog id="dialog" label="Command palette">
    <pl-command id="command" autofocus placeholder="Search commands"
      >${F}</pl-command
    >
    <pl-button slot="actions" size="lg" cancel data-close="cancel"
      >Close</pl-button
    >
  </pl-dialog>
</div>`,G={render:()=>W,play:async({canvasElement:e})=>{await j.click(e.querySelector(`#trigger`));let t=e.querySelector(`#dialog`);await t.updateComplete,A(t.open).toBe(!0)}},K={render:()=>I(o`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >${F}</pl-command
      >`),globals:{dir:`rtl`}},q={render:()=>W,play:async({canvasElement:e})=>{await j.click(e.querySelector(`#trigger`)),await e.querySelector(`#dialog`).updateComplete},globals:{material:`glass`,theme:`dark`,contrast:`more`}},J=[`Playground`,`Default`,`Ungrouped`,`Filtered`,`NoResults`,`Active`,`InDialog`,`Rtl`,`Glass`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...playground({ placeholder: "Search commands" }, ["pl-input", "pl-select"]),
  render: ({ placeholder }) =>
    column(
      html\`<pl-command label="Commands" placeholder=\${placeholder}
        >\${commands}</pl-command
      >\`,
    ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >\${commands}</pl-command
      >\`,
    ),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-command id="command" label="Commands">
        <pl-command-item value="new" detail="⌘N">New file</pl-command-item>
        <pl-command-item value="open" detail="⌘O">Open file</pl-command-item>
        <pl-command-item value="prefs" detail="⌘,">Preferences</pl-command-item>
      </pl-command>\`,
    ),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >\${commands}</pl-command
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const { el, input } = await palette(canvasElement);
    await userEvent.type(input, "file");
    await el.updateComplete;
    expect(el.query).toBe("file");
  },
}`,...V.parameters?.docs?.source},description:{story:`Typing narrows the list; a group with nothing left hides.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >\${commands}</pl-command
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const { el, input } = await palette(canvasElement);
    await userEvent.type(input, "zzz");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("[part=empty]")).not.toBeNull();
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >\${commands}</pl-command
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const { el, input } = await palette(canvasElement);
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}");
    await el.updateComplete;
    expect(el.querySelectorAll("[data-active]").length).toBe(1);
  },
}`,...U.parameters?.docs?.source},description:{story:`The list is always showing and the first item is active before any key.`,...U.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => dialog,
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector("#trigger")!);
    const el = canvasElement.querySelector<PlDialog>("#dialog")!;
    await el.updateComplete;
    expect(el.open).toBe(true);
  },
}`,...G.parameters?.docs?.source},description:{story:`Inside a dialog: the search field takes focus, and Escape clears the text before it closes the dialog.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-command
        id="command"
        label="Commands"
        placeholder="Search commands"
        >\${commands}</pl-command
      >\`,
    ),
  globals: { dir: "rtl" },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => dialog,
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector("#trigger")!);
    await canvasElement.querySelector<PlDialog>("#dialog")!.updateComplete;
  },
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...q.parameters?.docs?.source}}}})))()}Y();export{U as Active,z as Default,V as Filtered,q as Glass,G as InDialog,H as NoResults,R as Playground,K as Rtl,B as Ungrouped,J as __namedExportsOrder,M as default};