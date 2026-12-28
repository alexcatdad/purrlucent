import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./under-glass-omdZExaG.js";import{n as l,t as u}from"./playground-Dyv60RE3.js";import{t as d}from"./avatar-tE_dAI21.js";var f;function p(){return(p=e((()=>{o(),f=r`:host{inline-size:100%;block-size:calc(var(--pl-spacing) * 4);border-radius:var(--pl-radius-control);background-color:var(--pl-color-muted-1);display:block}:host([hidden]){display:none}:host([shape=circle]){inline-size:calc(var(--pl-spacing) * 10);aspect-ratio:1;border-radius:var(--pl-radius-full);block-size:auto}:host([shimmer]){background-image:linear-gradient(to right, transparent 30%, var(--pl-color-muted-3) 50%, transparent 70%);animation:pl-skeleton-sweep calc(var(--pl-duration-slow) * 5) linear infinite;background-repeat:no-repeat;background-size:300% 100%}:host([shimmer]:dir(rtl)){background-image:linear-gradient(to left, transparent 30%, var(--pl-color-muted-3) 50%, transparent 70%);animation-direction:reverse}@keyframes pl-skeleton-sweep{0%{background-position:100% 0}to{background-position:0 0}}@media (prefers-reduced-motion:reduce){:host([shimmer]),:host([shimmer]:dir(rtl)){background-image:none;animation:none}}@media (forced-colors:active){:host{forced-color-adjust:none;background:canvas;border:1px solid graytext}:host([shimmer]),:host([shimmer]:dir(rtl)){background-image:none;animation:none}}`})))()}var m;function h(){return(h=e((()=>{o(),p(),m=class extends i{static styles=f;static properties={shape:{reflect:!0},shimmer:{type:Boolean,reflect:!0}};constructor(){super(),this.shape=`rect`,this.shimmer=!1}connectedCallback(){super.connectedCallback(),this.hasAttribute(`aria-hidden`)||this.setAttribute(`aria-hidden`,`true`)}},customElements.define(`pl-skeleton`,m)})))()}var g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),o(),d(),h(),c(),u(),t(),{expect:g}=__STORYBOOK_MODULE_TEST__,_={title:`Feedback/Skeleton`,component:`pl-skeleton`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},v=e=>a`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,y={...l({shape:[`rect`,`circle`],shimmer:!1}),render:({shape:e,shimmer:t})=>v(a`<pl-skeleton
        shape=${e}
        ?shimmer=${t}
        style=${e===`rect`?`inline-size:calc(var(--pl-spacing) * 50)`:``}
      ></pl-skeleton>`)},b={render:()=>v(a`<pl-skeleton
        id="skeleton"
        style="inline-size:calc(var(--pl-spacing) * 50)"
      ></pl-skeleton>`)},x={render:()=>a`<div
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-skeleton id="circle" shape="circle"></pl-skeleton>
      <pl-skeleton
        id="rect"
        style="inline-size:calc(var(--pl-spacing) * 40)"
      ></pl-skeleton>
    </div>`},S={render:()=>v(a`<pl-skeleton
        id="skeleton"
        shimmer
        style="inline-size:calc(var(--pl-spacing) * 50)"
      ></pl-skeleton>`)},C={render:()=>a`<section
      id="region"
      aria-label="Profile"
      aria-busy="true"
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-skeleton shape="circle" shimmer></pl-skeleton>
      <div
        style="display:grid;gap:var(--pl-space-2);inline-size:calc(var(--pl-spacing) * 50)"
      >
        <pl-skeleton shimmer></pl-skeleton>
        <pl-skeleton shimmer style="inline-size:60%"></pl-skeleton>
      </div>
    </section>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#region`);g(t.getAttribute(`aria-busy`)).toBe(`true`);for(let e of t.querySelectorAll(`pl-skeleton`))g(e.getAttribute(`aria-hidden`)).toBe(`true`)}},w={render:()=>a`<section
      aria-label="Profile"
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-avatar name="Ada Lovelace"></pl-avatar>
      <div>
        <strong>Ada Lovelace</strong>
        <div>Mathematician</div>
      </div>
    </section>`},T={render:()=>s(v(a`<pl-skeleton
          shimmer
          style="inline-size:calc(var(--pl-spacing) * 50)"
        ></pl-skeleton>`)),globals:{material:`glass`,theme:`dark`,contrast:`more`}},E=[`Playground`,`Default`,`Shapes`,`Shimmer`,`LoadingRegion`,`Loaded`,`Glass`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...playground({ shape: ["rect", "circle"], shimmer: false }),
  render: ({ shape, shimmer }) =>
    column(
      html\`<pl-skeleton
        shape=\${shape}
        ?shimmer=\${shimmer}
        style=\${shape === "rect" ? "inline-size:calc(var(--pl-spacing) * 50)" : ""}
      ></pl-skeleton>\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-skeleton
        id="skeleton"
        style="inline-size:calc(var(--pl-spacing) * 50)"
      ></pl-skeleton>\`,
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-skeleton id="circle" shape="circle"></pl-skeleton>
      <pl-skeleton
        id="rect"
        style="inline-size:calc(var(--pl-spacing) * 40)"
      ></pl-skeleton>
    </div>\`,
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-skeleton
        id="skeleton"
        shimmer
        style="inline-size:calc(var(--pl-spacing) * 50)"
      ></pl-skeleton>\`,
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<section
      id="region"
      aria-label="Profile"
      aria-busy="true"
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-skeleton shape="circle" shimmer></pl-skeleton>
      <div
        style="display:grid;gap:var(--pl-space-2);inline-size:calc(var(--pl-spacing) * 50)"
      >
        <pl-skeleton shimmer></pl-skeleton>
        <pl-skeleton shimmer style="inline-size:60%"></pl-skeleton>
      </div>
    </section>\`,
  play: async ({ canvasElement }) => {
    const region = canvasElement.querySelector("#region")!;
    expect(region.getAttribute("aria-busy")).toBe("true");
    for (const el of region.querySelectorAll("pl-skeleton"))
      expect(el.getAttribute("aria-hidden")).toBe("true");
  },
}`,...C.parameters?.docs?.source},description:{story:"The region carries `aria-busy`; the placeholders inside it are hidden.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<section
      aria-label="Profile"
      style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
    >
      <pl-avatar name="Ada Lovelace"></pl-avatar>
      <div>
        <strong>Ada Lovelace</strong>
        <div>Mathematician</div>
      </div>
    </section>\`,
}`,...w.parameters?.docs?.source},description:{story:`The same region once its content has arrived.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      column(
        html\`<pl-skeleton
          shimmer
          style="inline-size:calc(var(--pl-spacing) * 50)"
        ></pl-skeleton>\`,
      ),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...T.parameters?.docs?.source}}}})))()}D();export{b as Default,T as Glass,w as Loaded,C as LoadingRegion,y as Playground,x as Shapes,S as Shimmer,E as __namedExportsOrder,_ as default};