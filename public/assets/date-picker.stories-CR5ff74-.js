import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,r as c,t as l}from"./date-picker-DX3hL6O_.js";import{n as u,t as d}from"./playground-Dyv60RE3.js";import{n as f,t as p}from"./widths-Cz8BV31J.js";var m;function h(){return(h=e((()=>{o(),m=r`:host{justify-items:start;gap:var(--pl-space-3);display:grid}`})))()}var g;function _(){return(_=e((()=>{o(),c(),h(),g=class extends i{static styles=m;#e;#t;connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.#i()}disconnectedCallback(){super.disconnectedCallback(),this.#n()}#n(){this.#e?.[s](this),this.#t?.[s](this),this.#e=void 0,this.#t=void 0}#r(e){return this.renderRoot.querySelector(`slot[name=${e}]`)?.assignedElements().find(e=>e instanceof l)}#i=()=>{if(!this.isConnected)return;let e=this.#r(`start`),t=this.#r(`end`);(e!==this.#e||t!==this.#t)&&(this.#n(),this.#e=e,this.#t=t,e?.[s](this,{endpoint:`start`,peer:t}),t?.[s](this,{endpoint:`end`,peer:e}))};render(){return a`<slot name="start" @slotchange=${this.#i}></slot>
      <slot name="end" @slotchange=${this.#i}></slot>`}},customElements.define(`pl-date-range`,g)})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),o(),c(),_(),p(),d(),t(),{userEvent:v}=__STORYBOOK_MODULE_TEST__,y={title:`Forms/Date Picker`,component:`pl-date-picker`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},b=e=>a`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4) var(--pl-space-4) calc(var(--pl-spacing) * 90)"
  >
    ${e}
  </div>`,x={...u({label:`Date`,size:[`md`,`lg`,`xl`],disabled:!1},[`pl-input`,`pl-change`]),render:({label:e,size:t,disabled:n})=>a`<pl-date-picker
      locale="en-US"
      value="2026-11-18"
      size=${t}
      ?disabled=${n}
      >${e}</pl-date-picker
    >`},S={render:()=>b(a`<pl-date-picker id="picker" locale="en-US" value="2026-11-18"
        >Date</pl-date-picker
      >`)},C={render:()=>b(a`<pl-date-picker id="picker" locale="en-US" placeholder="mm/dd/yyyy"
        >Date</pl-date-picker
      >`)},w={render:()=>f((e,t)=>a`<pl-date-picker style=${e} locale="en-US" value="2026-11-18"
          >${t}</pl-date-picker
        >`)},T={render:()=>b([`md`,`lg`,`xl`].map(e=>a`<pl-date-picker
            size=${e}
            locale="en-US"
            value="2026-11-18"
            label="Size ${e}"
          ></pl-date-picker>`))},E={render:()=>b([a`<pl-date-picker
        label="Disabled"
        locale="en-US"
        value="2026-11-18"
        disabled
      ></pl-date-picker>`,a`<pl-date-picker
        label="Read only"
        locale="en-US"
        value="2026-11-18"
        readonly
      ></pl-date-picker>`,a`<pl-date-picker
        id="invalid"
        label="Invalid"
        locale="en-US"
      ></pl-date-picker>`]),play:async({canvasElement:e})=>{let t=e.querySelector(`#invalid`);await t.updateComplete,t.focus(),await v.keyboard(`13/45/2026`),await v.tab(),await t.updateComplete}},D={render:()=>b(a`<pl-date-picker id="picker" locale="en-US" value="2026-11-18"
        >Date</pl-date-picker
      >`),play:async({canvasElement:e})=>{let t=e.querySelector(`#picker`);await t.updateComplete,await v.click(t.shadowRoot.querySelector(`pl-button`)),await t.updateComplete}},O={render:()=>b(a`<form id="form">
        <fieldset id="fieldset" style="border:0;padding:0;margin:0">
          <pl-date-range>
            <pl-date-picker
              id="picker"
              slot="start"
              name="start"
              locale="en-US"
              value="2026-11-18"
              min="2026-11-09"
              max="2026-12-20"
              disabled-dates="2026-11-25"
              required
              >Start</pl-date-picker
            >
            <pl-date-picker
              id="end"
              slot="end"
              name="end"
              locale="en-US"
              value="2026-12-02"
              min="2026-11-09"
              max="2026-12-20"
              disabled-dates="2026-11-25"
              required
              >End</pl-date-picker
            >
          </pl-date-range>
        </fieldset>
      </form>`)},k={render:()=>b([`en-US`,`de`,`ja`,`ar`].map(e=>a`<pl-date-picker
            id=${e}
            locale=${e}
            value="2026-11-18"
            label=${e}
          ></pl-date-picker>`))},A={render:()=>a`<form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-date-picker
          id="picker"
          name="when"
          locale="en-US"
          value="2026-11-18"
          required
          >When</pl-date-picker
        >
        <pl-date-picker id="other" name="until" locale="en-US" required
          >Until</pl-date-picker
        >
      </fieldset>
    </form>`},j={parameters:{a11y:{options:{rules:{"aria-allowed-attr":{enabled:!1},"aria-valid-attr-value":{enabled:!1}}}}},render:()=>b(a`
      <pl-date-picker
        id="picker"
        locale="en-US"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
        >Date</pl-date-picker
      >
      <p id="hint" style="margin:0">Pick a day next week.</p>
      <p id="problem" style="margin:0">Choose a date.</p>
    `)},M={render:()=>b(a`<pl-date-picker id="picker" locale="ar" value="2026-11-18"
        >Date</pl-date-picker
      >`),globals:{dir:`rtl`}},N={render:()=>b(a`<pl-date-picker id="picker" locale="en-US" value="2026-11-18"
        >Date</pl-date-picker
      >`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},P=[`Playground`,`Default`,`Empty`,`Widths`,`Sizes`,`States`,`Open`,`Range`,`Locales`,`InForm`,`HostAria`,`Rtl`,`Glass`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Date", size: ["md", "lg", "xl"], disabled: false }, [
    "pl-input",
    "pl-change",
  ]),
  render: ({ label, size, disabled }) =>
    html\`<pl-date-picker
      locale="en-US"
      value="2026-11-18"
      size=\${size}
      ?disabled=\${disabled}
      >\${label}</pl-date-picker
    >\`,
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-date-picker id="picker" locale="en-US" value="2026-11-18"
        >Date</pl-date-picker
      >\`,
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-date-picker id="picker" locale="en-US" placeholder="mm/dd/yyyy"
        >Date</pl-date-picker
      >\`,
    ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    widths(
      (style, label) =>
        html\`<pl-date-picker style=\${style} locale="en-US" value="2026-11-18"
          >\${label}</pl-date-picker
        >\`,
    ),
}`,...w.parameters?.docs?.source},description:{story:"The width is the host's `inline-size`: small, medium, large and full.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      (["md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-date-picker
            size=\${size}
            locale="en-US"
            value="2026-11-18"
            label="Size \${size}"
          ></pl-date-picker>\`,
      ),
    ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      html\`<pl-date-picker
        label="Disabled"
        locale="en-US"
        value="2026-11-18"
        disabled
      ></pl-date-picker>\`,
      html\`<pl-date-picker
        label="Read only"
        locale="en-US"
        value="2026-11-18"
        readonly
      ></pl-date-picker>\`,
      html\`<pl-date-picker
        id="invalid"
        label="Invalid"
        locale="en-US"
      ></pl-date-picker>\`,
    ]),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlDatePicker>("#invalid")!;
    await el.updateComplete;
    el.focus();
    await userEvent.keyboard("13/45/2026");
    await userEvent.tab();
    await el.updateComplete;
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-date-picker id="picker" locale="en-US" value="2026-11-18"
        >Date</pl-date-picker
      >\`,
    ),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlDatePicker>("#picker")!;
    await el.updateComplete;
    await userEvent.click(el.shadowRoot!.querySelector("pl-button")!);
    await el.updateComplete;
  },
}`,...D.parameters?.docs?.source},description:{story:`The calendar open on the value, below the button.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<form id="form">
        <fieldset id="fieldset" style="border:0;padding:0;margin:0">
          <pl-date-range>
            <pl-date-picker
              id="picker"
              slot="start"
              name="start"
              locale="en-US"
              value="2026-11-18"
              min="2026-11-09"
              max="2026-12-20"
              disabled-dates="2026-11-25"
              required
              >Start</pl-date-picker
            >
            <pl-date-picker
              id="end"
              slot="end"
              name="end"
              locale="en-US"
              value="2026-12-02"
              min="2026-11-09"
              max="2026-12-20"
              disabled-dates="2026-11-25"
              required
              >End</pl-date-picker
            >
          </pl-date-range>
        </fieldset>
      </form>\`,
    ),
}`,...O.parameters?.docs?.source},description:{story:`A form with a start and an end date. Both fields enforce their own bounds, and the end must be on or after the start.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      ["en-US", "de", "ja", "ar"].map(
        (locale) =>
          html\`<pl-date-picker
            id=\${locale}
            locale=\${locale}
            value="2026-11-18"
            label=\${locale}
          ></pl-date-picker>\`,
      ),
    ),
}`,...k.parameters?.docs?.source},description:{story:`The text entry and the calendar follow the locale.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<form id="form" style="padding:var(--pl-space-4)">
      <fieldset
        id="fieldset"
        style="display:grid;justify-items:start;gap:var(--pl-space-3);border:0;padding:0;margin:0"
      >
        <pl-date-picker
          id="picker"
          name="when"
          locale="en-US"
          value="2026-11-18"
          required
          >When</pl-date-picker
        >
        <pl-date-picker id="other" name="until" locale="en-US" required
          >Until</pl-date-picker
        >
      </fieldset>
    </form>\`,
}`,...A.parameters?.docs?.source},description:{story:`In a form the field submits its value and follows reset, fieldset and validity.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    // The host attributes are forwarded to the inner control, which is where they apply.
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
      <pl-date-picker
        id="picker"
        locale="en-US"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="hint"
        aria-errormessage="problem"
        >Date</pl-date-picker
      >
      <p id="hint" style="margin:0">Pick a day next week.</p>
      <p id="problem" style="margin:0">Choose a date.</p>
    \`),
}`,...j.parameters?.docs?.source},description:{story:"A form that validates itself sets `aria-required`, `aria-describedby`, `aria-invalid` and `aria-errormessage` on the host; the field forwards them to its native input.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-date-picker id="picker" locale="ar" value="2026-11-18"
        >Date</pl-date-picker
      >\`,
    ),
  globals: { dir: "rtl" },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-date-picker id="picker" locale="en-US" value="2026-11-18"
        >Date</pl-date-picker
      >\`,
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...N.parameters?.docs?.source}}}})))()}F();export{S as Default,C as Empty,N as Glass,j as HostAria,A as InForm,k as Locales,D as Open,x as Playground,O as Range,M as Rtl,T as Sizes,E as States,w as Widths,P as __namedExportsOrder,y as default};