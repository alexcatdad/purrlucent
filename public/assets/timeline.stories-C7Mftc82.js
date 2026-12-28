import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s}from"./lit-DkQ7ggbD.js";var c,l;function u(){return(u=e((()=>{s(),c=r`:host{color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:block}:host([hidden]){display:none}[part=list]{margin:0;padding:0;list-style:none}`,l=r`:host{grid-template-columns:var(--pl-space-4) minmax(0, 1fr);gap:var(--pl-space-2);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:grid}:host([hidden]){display:none}[part=marker]{position:relative}[part=marker]:before,[part=marker]:after{margin-inline:auto;position:absolute;inset-inline:0}[part=marker]:before{content:"";inline-size:var(--pl-space-2);block-size:var(--pl-space-2);border-radius:var(--pl-radius-full);background-color:var(--pl-color-accent-mark);inset-block-start:calc((1lh - var(--pl-space-2)) / 2)}:host(:state(connector)) [part=marker]:after{content:"";inset-block:calc((1lh + var(--pl-space-2)) / 2) calc((var(--pl-space-2) - 1lh) / 2);background-color:var(--pl-color-border);pointer-events:none;inline-size:1px}[part=body]{overflow-wrap:anywhere}:host(:state(connector)) [part=body]{padding-block-end:var(--pl-space-4)}[part=time]{color:var(--pl-color-muted-foreground);display:block}[part=heading]{font-weight:var(--pl-weight-bold)}@media (forced-colors:active){[part=marker]:before,[part=marker]:after{forced-color-adjust:none;background-color:canvastext}}`})))()}var d,f,p;function m(){return(m=e((()=>{s(),u(),d=Symbol(`setConnector`),f=class extends a{static styles=l;static properties={datetime:{},time:{},heading:{}};#e=this.attachInternals();constructor(){super(),this.datetime=``,this.time=``,this.heading=``}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`)}disconnectedCallback(){super.disconnectedCallback(),this[d](!1)}[d](e){e?this.#e.states.add(`connector`):this.#e.states.delete(`connector`)}render(){return o`
      <span part="marker" aria-hidden="true"></span>
      <div part="body">
        ${this.datetime?o`<time part="time" datetime=${this.datetime}
                >${this.time||this.datetime}</time
              >`:this.time?o`<span part="time">${this.time}</span>`:i}
        ${this.heading?o`<div part="heading">${this.heading}</div>`:i}
        <div part="content"><slot></slot></div>
      </div>
    `}},p=class extends a{static styles=c;static properties={label:{}};#e=new MutationObserver(e=>{e.some(({target:e})=>e.parentNode===this)&&this.#t()});constructor(){super(),this.label=``}connectedCallback(){super.connectedCallback(),this.#e.observe(this,{attributes:!0,attributeFilter:[`hidden`],subtree:!0}),this.#t()}disconnectedCallback(){super.disconnectedCallback(),this.#e.disconnect()}#t=()=>{let e=!1;for(let t of Array.from(this.children).reverse()){if(!(t instanceof f))continue;let n=!t.hidden&&!t.slot;t[d](n&&e),e||=n}};render(){return o`
      <ol part="list" role="list" aria-label=${this.label||i}>
        <slot @slotchange=${this.#t}></slot>
      </ol>
    `}},customElements.define(`pl-timeline`,p),customElements.define(`pl-timeline-event`,f)})))()}var h,g,_,v,y;function b(){return(b=e((()=>{n(),s(),m(),t(),{expect:h}=__STORYBOOK_MODULE_TEST__,g={title:`Data/Timeline`,component:`pl-timeline`,tags:[`autodocs`]},_={render:()=>o`
    <pl-timeline label="Order history">
      <pl-timeline-event
        heading="Order received"
        datetime="2026-04-03T09:30:00Z"
        time="Apr 3, 9:30 AM UTC"
      >
        The warehouse confirmed the order.
      </pl-timeline-event>
      <pl-timeline-event
        heading="Shipped"
        datetime="2026-04-04T15:40:00Z"
        time="Apr 4, 3:40 PM UTC"
      >
        <a href="#tracking">Track the package</a>
      </pl-timeline-event>
      <pl-timeline-event heading="Delivered" datetime="2026-04-06" time="Apr 6">
        The courier left the package at reception.
      </pl-timeline-event>
    </pl-timeline>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(`pl-timeline`),n=t.querySelector(`pl-timeline-event`);await Promise.all([t.updateComplete,n.updateComplete]),await h(t.shadowRoot.querySelector(`ol`)).toHaveAccessibleName(`Order history`);let r=n.shadowRoot.querySelector(`time`);await h(r).toHaveAttribute(`datetime`,`2026-04-03T09:30:00Z`),await h(r).toHaveTextContent(`Apr 3, 9:30 AM UTC`)}},v={render:()=>o`
    <pl-timeline label="سجل الطلب">
      <pl-timeline-event
        heading="تم استلام الطلب"
        datetime="2026-04-03"
        time="٣ أبريل"
      >
        أكد المستودع الطلب.
      </pl-timeline-event>
      <pl-timeline-event
        heading="تم الشحن"
        datetime="2026-04-04"
        time="٤ أبريل"
      >
        <a href="#tracking">تتبع الشحنة</a>
      </pl-timeline-event>
    </pl-timeline>
  `,globals:{dir:`rtl`}},y=[`Default`,`Rtl`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-timeline label="Order history">
      <pl-timeline-event
        heading="Order received"
        datetime="2026-04-03T09:30:00Z"
        time="Apr 3, 9:30 AM UTC"
      >
        The warehouse confirmed the order.
      </pl-timeline-event>
      <pl-timeline-event
        heading="Shipped"
        datetime="2026-04-04T15:40:00Z"
        time="Apr 4, 3:40 PM UTC"
      >
        <a href="#tracking">Track the package</a>
      </pl-timeline-event>
      <pl-timeline-event heading="Delivered" datetime="2026-04-06" time="Apr 6">
        The courier left the package at reception.
      </pl-timeline-event>
    </pl-timeline>
  \`,
  play: async ({ canvasElement }) => {
    const timeline = canvasElement.querySelector("pl-timeline")!;
    const first = timeline.querySelector("pl-timeline-event")!;
    await Promise.all([timeline.updateComplete, first.updateComplete]);
    await expect(timeline.shadowRoot!.querySelector("ol")).toHaveAccessibleName(
      "Order history",
    );
    const time = first.shadowRoot!.querySelector("time");
    await expect(time).toHaveAttribute("datetime", "2026-04-03T09:30:00Z");
    await expect(time).toHaveTextContent("Apr 3, 9:30 AM UTC");
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-timeline label="سجل الطلب">
      <pl-timeline-event
        heading="تم استلام الطلب"
        datetime="2026-04-03"
        time="٣ أبريل"
      >
        أكد المستودع الطلب.
      </pl-timeline-event>
      <pl-timeline-event
        heading="تم الشحن"
        datetime="2026-04-04"
        time="٤ أبريل"
      >
        <a href="#tracking">تتبع الشحنة</a>
      </pl-timeline-event>
    </pl-timeline>
  \`,
  globals: { dir: "rtl" },
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as Default,v as Rtl,y as __namedExportsOrder,g as default};