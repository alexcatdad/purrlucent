import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s}from"./button-CwBVBUmn.js";var c;function l(){return(l=e((()=>{o(),c=r`:host{max-inline-size:100%;display:inline-flex}pl-button{min-inline-size:var(--pl-size-hit-min);flex:1}:host([hidden]){display:none}`})))()}var u;function d(){return(d=e((()=>{o(),l(),s(),u=class extends i{static styles=c;static properties={action:{attribute:!1},disabled:{type:Boolean,reflect:!0},_state:{state:!0}};static shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0};#e;constructor(){super(),this.disabled=!1,this._state=`idle`}disconnectedCallback(){super.disconnectedCallback(),this.#e?.abort(),this._state=`idle`}async#t(){if(!this.action||this.disabled||this._state===`pending`)return;let e=this.#e=new AbortController;this._state=`pending`;let t,n;try{t=await this.action(e.signal),n=`success`}catch(e){t=e,n=`error`}if(e.signal.aborted)return;this._state=n;let r={detail:t,bubbles:!0,composed:!0};n===`success`?this.dispatchEvent(new CustomEvent(`pl-success`,r)):this.dispatchEvent(new CustomEvent(`pl-error`,r))}render(){let e=a`<slot></slot>`;return a`<pl-button
      variant="primary"
      ?disabled=${this.disabled||!this.action}
      ?busy=${this._state===`pending`}
      @pl-press=${this.#t}
      ><span aria-live="polite"
        >${this._state===`idle`?e:a`<slot name=${this._state}>${e}</slot>`}</span
      ></pl-button
    >`}},customElements.define(`pl-async-button`,u)})))()}var f,p,m,h;function g(){return(g=e((()=>{n(),o(),d(),t(),{expect:f}=__STORYBOOK_MODULE_TEST__,p={title:`Actions/Async Button`,component:`pl-async-button`,tags:[`autodocs`]},m={render:()=>a`<pl-async-button .action=${async()=>`saved`}
      >Save draft<span slot="pending">Saving</span
      ><span slot="success">Saved</span
      ><span slot="error">Retry</span></pl-async-button
    >`,play:async({canvasElement:e})=>{let t=e.querySelector(`pl-async-button`),n=t.shadowRoot.querySelector(`pl-button`);await f(n.disabled).toBe(!1),await f(n.busy).toBe(!1),await f(t.shadowRoot.querySelector(`slot`).assignedNodes()[0]?.textContent?.trim()).toBe(`Save draft`)}},h=[`Default`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-async-button .action=\${async () => "saved"}
      >Save draft<span slot="pending">Saving</span
      ><span slot="success">Saved</span
      ><span slot="error">Retry</span></pl-async-button
    >\`,
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector("pl-async-button")!;
    const button = host.shadowRoot!.querySelector("pl-button")!;
    await expect(button.disabled).toBe(false);
    await expect(button.busy).toBe(false);
    await expect(
      host
        .shadowRoot!.querySelector("slot")!
        .assignedNodes()[0]
        ?.textContent?.trim(),
    ).toBe("Save draft");
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Default,h as __namedExportsOrder,p as default};