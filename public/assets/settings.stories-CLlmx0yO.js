import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{n as o,r as s}from"./iframe-Cod5QeOj.js";import{n as c,t as l}from"./lens-CK59bb23.js";import{t as u}from"./checkbox-6E-W3_Ya.js";import{n as d}from"./select-DDEvX_ZO.js";import{n as f}from"./button-CwBVBUmn.js";import{r as p,t as m}from"./isolate-Dw2Yrcnw.js";import{t as h}from"./input-DAPhrMlt.js";import{t as g}from"./field-DizlntCw.js";import{t as _}from"./dialog-CMWehYV6.js";import{t as v}from"./switch-D1-eOa-C.js";import{t as y}from"./radio-group-Jx_PsoEU.js";import{t as b}from"./tabs-CPcFZTzu.js";import{n as x}from"./toast-lJWDQS5z.js";var S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{o(),c(),a(),m(),f(),u(),_(),g(),h(),y(),d(),v(),b(),x(),S={title:`Patterns/Settings`},C=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,w=e=>{let t=e.trim();return t?C.test(t)?``:`Enter an address such as name@example.com.`:`Enter your email address.`},T=class extends r{static properties={email:{},attempted:{type:Boolean},tab:{state:!0}};constructor(){super(),new l(this),this.email=`sam@example.test`,this.attempted=!1,this.tab=`general`}get#e(){return this.renderRoot.querySelector(`pl-toaster`)}#t=async()=>{if(this.attempted=!0,w(this.email)){this.tab=`general`,await this.updateComplete,await this.renderRoot.querySelector(`pl-tabs`).updateComplete;let e=this.renderRoot.querySelector(`pl-input#email`);await e?.updateComplete,e?.focus()}else this.attempted=!1,this.#e.show({title:`Settings saved`})};#n=()=>this.renderRoot.querySelector(`pl-dialog#delete`).show();#r=e=>{e.detail.returnValue===`delete`&&this.#e.show({title:`Account deleted`,description:`Your data will be removed within 30 days.`})};render(){let e=this.attempted?w(this.email):``;return i`
      <h1>Settings</h1>
      <pl-tabs
        label="Settings"
        .value=${this.tab}
        @pl-change=${e=>{e.target===e.currentTarget&&(this.tab=e.detail.value)}}
      >
        <pl-tab value="general">General</pl-tab>
        <pl-tab value="notifications">Notifications</pl-tab>
        <pl-tab value="privacy">Privacy</pl-tab>

        <pl-tab-panel value="general">
          <div class="stack">
            <pl-field>
              <label slot="label">Display name</label>
              <pl-input
                id="name"
                value="Sam Rivera"
                autocomplete="name"
              ></pl-input>
              <span slot="description">Shown next to your messages.</span>
            </pl-field>
            <pl-field id="email-field" ?invalid=${!!e}>
              <label slot="label">Email</label>
              <pl-input
                id="email"
                inputmode="email"
                autocomplete="email"
                .value=${this.email}
                @pl-input=${e=>this.email=e.detail.value}
              ></pl-input>
              <span slot="description"
                >We send receipts and security notices here.</span
              >
              ${e?i`<span slot="error">${e}</span>`:n}
            </pl-field>
            <pl-field>
              <label slot="label">Language</label>
              <pl-select id="language">
                <pl-option value="en" selected>English</pl-option>
                <pl-option value="es">Español</pl-option>
                <pl-option value="fr">Français</pl-option>
                <pl-option value="de">Deutsch</pl-option>
              </pl-select>
            </pl-field>
            <pl-field>
              <span slot="label">Appearance</span>
              <pl-radio-group
                id="appearance"
                label="Appearance"
                name="appearance"
              >
                <pl-radio value="light">Light</pl-radio>
                <pl-radio value="dark">Dark</pl-radio>
                <pl-radio value="auto" checked>Automatic</pl-radio>
              </pl-radio-group>
              <span slot="description"
                >Automatic follows your device setting.</span
              >
            </pl-field>
          </div>
        </pl-tab-panel>

        <pl-tab-panel value="notifications">
          <pl-fieldset>
            <span slot="legend">Notify me by</span>
            <span slot="description"
              >Choose how you hear about activity in your workspace.</span
            >
            <div class="stack">
              <pl-field orientation="horizontal">
                <label slot="label">Email</label>
                <pl-switch checked></pl-switch>
                <span slot="description">Replies and mentions.</span>
              </pl-field>
              <pl-field orientation="horizontal">
                <label slot="label">Push</label>
                <pl-switch checked></pl-switch>
                <span slot="description">Alerts on this device.</span>
              </pl-field>
              <pl-field orientation="horizontal">
                <label slot="label">Weekly summary</label>
                <pl-switch></pl-switch>
                <span slot="description">A digest every Monday morning.</span>
              </pl-field>
            </div>
          </pl-fieldset>
        </pl-tab-panel>

        <pl-tab-panel value="privacy">
          <div class="stack">
            <pl-field orientation="horizontal">
              <label slot="label">Share usage data</label>
              <pl-checkbox></pl-checkbox>
              <span slot="description"
                >Anonymous diagnostics help us fix problems sooner.</span
              >
            </pl-field>
            <section class="danger">
              <h2>Delete account</h2>
              <p>
                This removes your profile and everything you saved. It cannot be
                undone.
              </p>
              <pl-button id="ask" destructive @click=${this.#n}
                >Delete account</pl-button
              >
            </section>
          </div>
        </pl-tab-panel>
      </pl-tabs>

      <div class="actions">
        <pl-button id="save" variant="primary" @click=${this.#t}
          >Save</pl-button
        >
      </div>

      <pl-dialog id="delete" variant="alert" @pl-close=${this.#r}>
        <h2 slot="title">Delete your account?</h2>
        All of your messages, files and settings will be removed. This cannot be
        undone.
        <pl-button slot="actions" size="lg" cancel data-close="cancel"
          >Cancel</pl-button
        >
        <pl-button slot="actions" size="lg" destructive data-close="delete"
          >Delete</pl-button
        >
      </pl-dialog>
      <pl-toaster></pl-toaster>
    `}static styles=t`
    ${p}

    :host {
      display: block;
      box-sizing: border-box;
      inline-size: min(100%, calc(var(--pl-spacing) * 160));
      margin-inline: auto;
      padding: var(--pl-space-6);
      border: 1px solid var(--pl-color-border);
      border-radius: var(--pl-radius-panel);
      ${s}
      color: var(--pl-color-foreground);
      font: 400 var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);
    }

    h1 {
      margin: 0 0 var(--pl-space-4);
      font: 600 var(--pl-text-xl) / var(--pl-leading-tight) var(--pl-font-sans);
    }

    h2 {
      margin: 0;
      font: 600 var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);
    }

    p {
      margin: 0;
    }

    .stack {
      display: grid;
      gap: var(--pl-space-5);
      padding-block: var(--pl-space-4);
    }

    pl-fieldset {
      margin-block: var(--pl-space-4);
    }

    .danger {
      display: grid;
      justify-items: start;
      gap: var(--pl-space-2);
      padding-block-start: var(--pl-space-5);
      border-block-start: 1px solid var(--pl-color-border);
    }

    .danger p {
      color: var(--pl-color-muted-foreground);
      font-size: var(--pl-text-sm);
    }

    .danger pl-button {
      margin-block-start: var(--pl-space-2);
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      padding-block-start: var(--pl-space-4);
      border-block-start: 1px solid var(--pl-color-border);
    }
  `},customElements.get(`settings-demo`)||customElements.define(`settings-demo`,T),E=e=>i`<div style="padding:var(--pl-space-4)">${e}</div>`,D={render:()=>E(i`<settings-demo></settings-demo>`)},O={render:()=>E(i`<settings-demo email="" attempted></settings-demo>`)},k={render:()=>E(i`<settings-demo></settings-demo>`),globals:{dir:`rtl`}},A={render:()=>E(i`<settings-demo></settings-demo>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},j=[`Default`,`Errors`,`Rtl`,`Glass`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<settings-demo></settings-demo>\`),
}`,...D.parameters?.docs?.source},description:{story:`Three tabs of settings. Save checks the email; a valid save shows a toast.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<settings-demo email="" attempted></settings-demo>\`),
}`,...O.parameters?.docs?.source},description:{story:`After a failed save: the email is empty, its field is invalid and says what to fix.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<settings-demo></settings-demo>\`),
  globals: { dir: "rtl" },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<settings-demo></settings-demo>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...A.parameters?.docs?.source}}}})))()}M();export{D as Default,O as Errors,A as Glass,k as Rtl,j as __namedExportsOrder,S as default};