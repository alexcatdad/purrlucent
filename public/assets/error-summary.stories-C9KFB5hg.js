import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s}from"./lit-DkQ7ggbD.js";import{i as c,n as l}from"./locale-CKvC9sI2.js";import{t as u}from"./input-DAPhrMlt.js";var d;function f(){return(f=e((()=>{s(),d=r`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]),:host(:not(:state(has-errors))){display:none}[part=summary]{padding:var(--pl-space-3) var(--pl-space-4);border:var(--pl-ring-offset) solid var(--pl-color-destructive-text);border-radius:var(--pl-radius-control);background:var(--pl-color-surface-content)}[part=heading]{color:var(--pl-color-destructive-text);font-size:var(--pl-text-base);font-weight:var(--pl-weight-bold);line-height:var(--pl-leading-body);margin:0}[part=list]{margin:var(--pl-space-1) 0 0;overflow-wrap:anywhere;padding:0;list-style:none}[part=link]{min-block-size:var(--pl-size-hit-min);color:var(--pl-color-destructive-text);overflow-wrap:anywhere;align-items:center;display:inline-flex}[part=summary]:focus,[part=link]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}@media (forced-colors:active){[part=link]{color:linktext}[part=summary]:focus,[part=link]:focus-visible{outline-color:highlight}}`})))()}var p;function m(){return(m=e((()=>{s(),l(),f(),p=class extends a{static styles=d;static properties={errors:{attribute:!1},heading:{},form:{}};#e=this.attachInternals();#t=new MutationObserver(()=>this.requestUpdate());#n=new Set;#r;constructor(){super(),this.errors=[],this.heading=``}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect(),this.#r=void 0}willUpdate(){this.errors.length?this.#e.states.add(`has-errors`):this.#e.states.delete(`has-errors`)}updated(){let e=this.isConnected&&this.errors.length?this.#i():void 0;if(e!==this.#r&&(this.#t.disconnect(),this.#r=e,e&&this.#t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`class`,`disabled`,`form`,`hidden`,`id`,`inert`,`name`,`style`,`type`]})),e)for(let t of e.querySelectorAll(`[name]:not(:defined)`)){let e=t.localName;if(!e.includes(`-`)||this.#n.has(e)||!this.errors.some(({name:e})=>e===t.getAttribute(`name`)))continue;this.#n.add(e);let n=new WeakRef(this);customElements.whenDefined(e).then(()=>{let t=n.deref();t&&(t.#n.delete(e),t.requestUpdate())},()=>{let t=n.deref();t&&t.#n.delete(e)})}}focus(e){this.renderRoot?.querySelector(`[part="summary"]`)?.focus(e)}#i(){if(this.form)for(let e of[this.getRootNode(),this.assignedSlot?.getRootNode()]){if(!(e instanceof Document||e instanceof ShadowRoot))continue;let t=e.getElementById(this.form);if(t instanceof HTMLFormElement)return t}else return this.closest(`form`)??this.assignedSlot?.closest(`form`)??void 0}#a(e){let t=this.#i();if(!t)return;let n=t.elements.namedItem(e),r=(n instanceof RadioNodeList?[...n]:[n]).filter(t=>t instanceof HTMLElement&&t.getAttribute(`name`)===e&&!t.matches(`:disabled, input[type=hidden]`)&&!t.closest(`[inert]`)&&t.checkVisibility({visibilityProperty:!0}));return r.find(e=>e.matches(`:invalid`))??r[0]}render(){return this.errors.length?o`<div
      part="summary"
      role="group"
      aria-labelledby="heading"
      tabindex="-1"
    >
      <p id="heading" part="heading">
        ${this.heading||c(this).checkForm}
      </p>
      <ul part="list" role="list">
        ${this.errors.map(({name:e,message:t})=>{let n=this.#a(e);return o`<li>
            ${n?o`<a
                    part="link"
                    href=${`#${encodeURIComponent(n.id||e)}`}
                    @click=${t=>{t.preventDefault();let r=this.#a(e);r?.focus(),r!==n&&this.requestUpdate()}}
                    >${t}</a
                  >`:t}
          </li>`})}
      </ul>
    </div>`:i}},customElements.define(`pl-error-summary`,p)})))()}var h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),s(),u(),m(),t(),{expect:h}=__STORYBOOK_MODULE_TEST__,g={title:`Feedback/Error Summary`,component:`pl-error-summary`,tags:[`autodocs`]},_=[{name:`email`,message:`Enter your email address.`},{name:`workspace`,message:`Enter a workspace name.`}],v=o`
  <div>
    <label for="summary-email">Email address</label>
    <input id="summary-email" type="email" name="email" required />
  </div>
  <pl-input id="summary-workspace" name="workspace" required
    >Workspace</pl-input
  >
`,y={render:()=>o`
    <form>
      <pl-error-summary
        .errors=${[..._,{name:`region`,message:`Choose a region.`},{name:`phone`,message:`Enter a phone number.`}]}
      ></pl-error-summary>
      <input
        id="hidden-email"
        name="email"
        aria-label="Alternate email address"
        required
        style="visibility: hidden"
      />
      <input name="region" aria-label="Region" disabled />
      ${v}
    </form>
  `,play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`pl-error-summary`),i=r.shadowRoot,a=i.querySelector(`[role="group"]`),o=i.querySelectorAll(`a`);await h(o).toHaveLength(2),await h(i.querySelector(`ul`)).toHaveTextContent(`Choose a region.`),await h(i.querySelector(`ul`)).toHaveTextContent(`Enter a phone number.`);let[s,c]=o;await h(s).toHaveAttribute(`href`,`#summary-email`),r.focus(),await h(i.activeElement).toBe(a),await n.click(s),await h(e.getByRole(`textbox`,{name:`Email address`})).toHaveFocus(),await n.click(c);let l=t.querySelector(`pl-input`);await h(l?.shadowRoot?.activeElement).toBe(l?.shadowRoot?.querySelector(`input`))}},b={render:()=>o`
    <pl-error-summary
      form="team-settings"
      heading="Review your team settings"
      .errors=${_}
    ></pl-error-summary>
    <form id="team-settings">${v}</form>
  `,play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`pl-error-summary`)?.shadowRoot?.querySelector(`a`);await n.click(r),await h(e.getByRole(`textbox`,{name:`Email address`})).toHaveFocus()}},x={render:()=>o`
    <form>
      <pl-error-summary></pl-error-summary>
      ${v}
    </form>
  `},S=[`Default`,`SeparateForm`,`Empty`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form>
      <pl-error-summary
        .errors=\${[
          ...errors,
          { name: "region", message: "Choose a region." },
          { name: "phone", message: "Enter a phone number." },
        ]}
      ></pl-error-summary>
      <input
        id="hidden-email"
        name="email"
        aria-label="Alternate email address"
        required
        style="visibility: hidden"
      />
      <input name="region" aria-label="Region" disabled />
      \${fields}
    </form>
  \`,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const component = canvasElement.querySelector("pl-error-summary")!;
    const summary = component.shadowRoot!;
    const group = summary.querySelector('[role="group"]');
    const links = summary.querySelectorAll("a");
    await expect(links).toHaveLength(2);
    await expect(summary.querySelector("ul")).toHaveTextContent(
      "Choose a region.",
    );
    await expect(summary.querySelector("ul")).toHaveTextContent(
      "Enter a phone number.",
    );
    const [emailLink, workspaceLink] = links;
    await expect(emailLink).toHaveAttribute("href", "#summary-email");

    component.focus();
    await expect(summary.activeElement).toBe(group);
    await userEvent.click(emailLink!);
    await expect(
      canvas.getByRole("textbox", { name: "Email address" }),
    ).toHaveFocus();

    await userEvent.click(workspaceLink!);
    const workspace = canvasElement.querySelector("pl-input");
    await expect(workspace?.shadowRoot?.activeElement).toBe(
      workspace?.shadowRoot?.querySelector("input"),
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-error-summary
      form="team-settings"
      heading="Review your team settings"
      .errors=\${errors}
    ></pl-error-summary>
    <form id="team-settings">\${fields}</form>
  \`,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const link = canvasElement
      .querySelector("pl-error-summary")
      ?.shadowRoot?.querySelector("a");
    await userEvent.click(link!);
    await expect(
      canvas.getByRole("textbox", { name: "Email address" }),
    ).toHaveFocus();
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form>
      <pl-error-summary></pl-error-summary>
      \${fields}
    </form>
  \`,
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Default,x as Empty,b as SeparateForm,S as __namedExportsOrder,g as default};