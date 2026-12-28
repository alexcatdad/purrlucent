import"./shared-DKXCsAgB.js";import"./button-CT1nzldX.js";import{a as e,n as t,r as n,t as r}from"./lit-DQKkt9tB.js";import{n as i,r as a}from"./locale-JMj2T1bN.js";var o=e`
  :host {
    display: block;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]),
  :host(:not(:state(has-errors))) {
    display: none;
  }

  [part="summary"] {
    padding: var(--pl-space-3) var(--pl-space-4);
    border: var(--pl-ring-offset) solid var(--pl-color-destructive-text);
    border-radius: var(--pl-radius-control);
    background: var(--pl-color-surface-content);
  }

  [part="heading"] {
    margin: 0;
    color: var(--pl-color-destructive-text);
    font-size: var(--pl-text-base);
    font-weight: var(--pl-weight-bold);
    line-height: var(--pl-leading-body);
  }

  [part="list"] {
    margin: var(--pl-space-1) 0 0;
    padding: 0;
    list-style: none;
    overflow-wrap: anywhere;
  }

  [part="link"] {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--pl-size-hit-min);
    color: var(--pl-color-destructive-text);
    overflow-wrap: anywhere;
  }

  [part="summary"]:focus,
  [part="link"]:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  @media (forced-colors: active) {
    [part="link"] {
      color: LinkText;
    }

    [part="summary"]:focus,
    [part="link"]:focus-visible {
      outline-color: Highlight;
    }
  }
`,s=class extends r{static styles=o;static properties={errors:{attribute:!1},heading:{},form:{}};#e=this.attachInternals();#t=new MutationObserver(()=>this.requestUpdate());#n=new Set;#r;constructor(){super(),this.errors=[],this.heading=``}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect(),this.#r=void 0}willUpdate(){this.errors.length?this.#e.states.add(`has-errors`):this.#e.states.delete(`has-errors`)}updated(){let e=this.isConnected&&this.errors.length?this.#i():void 0;if(e!==this.#r&&(this.#t.disconnect(),this.#r=e,e&&this.#t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`class`,`disabled`,`form`,`hidden`,`id`,`inert`,`name`,`style`,`type`]})),e)for(let t of e.querySelectorAll(`[name]:not(:defined)`)){let e=t.localName;if(!e.includes(`-`)||this.#n.has(e)||!this.errors.some(({name:e})=>e===t.getAttribute(`name`)))continue;this.#n.add(e);let n=new WeakRef(this);customElements.whenDefined(e).then(()=>{let t=n.deref();t&&(t.#n.delete(e),t.requestUpdate())},()=>{let t=n.deref();t&&t.#n.delete(e)})}}focus(e){this.renderRoot?.querySelector(`[part="summary"]`)?.focus(e)}#i(){if(this.form)for(let e of[this.getRootNode(),this.assignedSlot?.getRootNode()]){if(!(e instanceof Document||e instanceof ShadowRoot))continue;let t=e.getElementById(this.form);if(t instanceof HTMLFormElement)return t}else return this.closest(`form`)??this.assignedSlot?.closest(`form`)??void 0}#a(e){let t=this.#i();if(!t)return;let n=t.elements.namedItem(e),r=(n instanceof RadioNodeList?[...n]:[n]).filter(t=>t instanceof HTMLElement&&t.getAttribute(`name`)===e&&!t.matches(`:disabled, input[type=hidden]`)&&!t.closest(`[inert]`)&&t.checkVisibility({visibilityProperty:!0}));return r.find(e=>e.matches(`:invalid`))??r[0]}render(){return this.errors.length?n`<div
      part="summary"
      role="group"
      aria-labelledby="heading"
      tabindex="-1"
    >
      <p id="heading" part="heading">
        ${this.heading||a(this).checkForm}
      </p>
      <ul part="list" role="list">
        ${this.errors.map(({name:e,message:t})=>{let r=this.#a(e);return n`<li>
            ${r?n`<a
                    part="link"
                    href=${`#${encodeURIComponent(r.id||e)}`}
                    @click=${t=>{t.preventDefault();let n=this.#a(e);n?.focus(),n!==r&&this.requestUpdate()}}
                    >${t}</a
                  >`:t}
          </li>`})}
      </ul>
    </div>`:t}};customElements.define(`pl-error-summary`,s);var c=e`
  :host {
    display: block;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  [part="list"] {
    display: flex;
    flex-wrap: wrap;
    gap: var(--pl-space-2) var(--pl-space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  [part="step"] {
    display: flex;
    align-items: center;
    gap: var(--pl-gap-icon);
    min-inline-size: 0;
    color: var(--pl-color-muted-foreground);
    overflow-wrap: anywhere;
  }

  [part="number"] {
    display: grid;
    flex: none;
    place-items: center;
    min-inline-size: var(--pl-space-6);
    min-block-size: var(--pl-space-6);
    border-radius: var(--pl-radius-full);
    background: var(--pl-color-muted-2);
    font-variant-numeric: tabular-nums;
  }

  [aria-current="step"] {
    color: var(--pl-color-foreground);
    font-weight: var(--pl-weight-bold);
  }

  [aria-current="step"] [part="number"] {
    background: var(--pl-color-selected);
    color: var(--pl-color-selected-foreground);
  }

  @media (forced-colors: active) {
    [part="number"] {
      outline: var(--pl-ring-offset) solid GrayText;
      outline-offset: calc(-1 * var(--pl-ring-offset));
    }

    [aria-current="step"] [part="number"] {
      outline-color: Highlight;
      color: CanvasText;
    }
  }
`,l=class extends r{static styles=c;static properties={steps:{type:Array},currentStep:{type:Number,attribute:`current-step`,useDefault:!0},label:{}};constructor(){super(),this.steps=[],this.currentStep=1,this.label=``}render(){if(!Array.isArray(this.steps)||!this.steps.length)return t;let e=new Intl.NumberFormat(i(this));return n`<ol part="list" role="list" aria-label=${this.label||t}>
      ${this.steps.map((r,i)=>n`<li
            part="step"
            aria-current=${i+1===this.currentStep?`step`:t}
          >
            <span part="number" aria-hidden="true"
              >${e.format(i+1)}</span
            >
            <span>${r}</span>
          </li>`)}
    </ol>`}};customElements.define(`pl-step-indicator`,l);var u=document.querySelector(`main`),d=[...u.querySelectorAll(`[data-flow]`)],f=[...document.querySelectorAll(`.flow-menu nav a`)],p=new Set(f.map(e=>e.hash.slice(1))),m=`create-account`,h;function g(e){for(let t of e.querySelectorAll(`input[type="password"]`))t.value=``,t.setCustomValidity(``)}function _(e){let t=location.hash.slice(1),n=d.findIndex(e=>e.id===t),r=d[n],i=r?d.slice(0,n+1).findLast(e=>e.dataset.flow===r.dataset.flow&&p.has(e.id)):d.find(e=>e.id===m);if(i&&(t&&t!==`main`&&t!==i.id&&history.replaceState(history.state,``,`#${i.id}`),i!==h)){if(h){g(h);let e=h.querySelector(`form`);e&&b(e)}for(let e of d)e.hidden=e!==i;for(let e of f)e.hash===`#${i.dataset.flow}`?e.setAttribute(`aria-current`,`location`):e.removeAttribute(`aria-current`);h=i,e&&i.querySelector(`h1`)?.focus()}}var v=e=>[...e.querySelectorAll(`input[name]`)];function y(e,t){let n=document.getElementById(`${e.id}-error`);n&&(n.textContent=t,n.hidden=!t),t?e.setAttribute(`aria-invalid`,`true`):e.removeAttribute(`aria-invalid`)}function b(e){let t=e.querySelector(`pl-error-summary`);t&&(t.errors=[]);for(let t of v(e))y(t,``)}function x(e){let t=e.querySelector(`[name="password"]`),n=e.querySelector(`[name="password-confirmation"]`);if(t&&n){let e=n.value&&n.value!==t.value;n.setCustomValidity(e?`Enter the same password again.`:``)}let r=[];for(let t of v(e)){let e=``;if(!t.validity.valid){let{requiredMessage:n,invalidMessage:i}=t.dataset;e=t.validity.valueMissing?n??t.validationMessage:i??t.validationMessage,r.push({name:t.name,message:e})}y(t,e)}return r}for(let e of document.querySelectorAll(`form[data-next]`)){let t=e.querySelector(`pl-error-summary`),n=e.closest(`[data-flow]`),r=d.slice(d.indexOf(n)+1).filter(e=>e.dataset.flow===n.dataset.flow);e.addEventListener(`input`,()=>{for(let e of r)p.delete(e.id)}),e.addEventListener(`change`,()=>{t?.errors.length&&(t.errors=x(e))}),e.addEventListener(`submit`,async n=>{n.preventDefault();let r=x(e);if(r.length&&t){t.errors=r,await t.updateComplete,h?.contains(e)&&t.focus();return}let i=e.dataset.next;i&&(p.add(i),location.hash=i)})}_(!1),document.querySelector(`.kit-skip`)?.addEventListener(`click`,e=>{e.preventDefault(),u.focus()}),window.addEventListener(`hashchange`,()=>_(!0)),window.addEventListener(`pagehide`,()=>g(document)),document.getElementById(`onboarding-unavailable`).hidden=!0;