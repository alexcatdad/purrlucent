import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s,u as c}from"./lit-DkQ7ggbD.js";import{n as l,t as u}from"./lens-CK59bb23.js";import{i as d,t as f}from"./glyphs-DrO1xFQn.js";import{i as p,n as m,t as h}from"./locale-CKvC9sI2.js";import{n as g}from"./button-CwBVBUmn.js";import{n as _,t as v}from"./playground-Dyv60RE3.js";var y,b;function x(){return(x=e((()=>{s(),y=r`:host{--_size:max(var(--pl-size-md), var(--pl-size-hit-min));color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);display:block}:host([hidden]){display:none}[part=viewport]{overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:var(--pl-radius-control);display:flex;overflow:auto hidden}[part=viewport]::-webkit-scrollbar{display:none}[part=viewport]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(var(--pl-ring-width) * -1)}[part=controls]{justify-content:center;align-items:center;gap:var(--pl-space-1);margin-block-start:var(--pl-space-2);display:flex}[part=controls][hidden]{display:none}ul{flex-wrap:wrap;justify-content:center;align-items:center;margin:0;padding:0;list-style:none;display:flex}li{display:flex}button{box-sizing:border-box;min-inline-size:var(--_size);min-block-size:var(--_size);color:inherit;font:inherit;cursor:var(--pl-cursor-interactive);user-select:none;background-color:#0000;border:0;justify-content:center;align-items:center;padding:0;display:inline-flex}[part=previous],[part=next]{border-radius:var(--pl-radius-control);background-color:var(--pl-material-capsule);backdrop-filter:var(--pl-lens,) var(--pl-material-control-filter);box-shadow:var(--pl-material-edge);transition:background-color var(--pl-duration-fast) var(--pl-ease-out)}button svg{inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md);flex:none}:host(:dir(rtl)) button svg{transform:scaleX(-1)}[part~=page]:before{content:"";inline-size:calc(var(--pl-spacing) * 2);block-size:calc(var(--pl-spacing) * 2);border-radius:var(--pl-radius-full);background-color:var(--pl-color-muted-foreground);transition:inline-size var(--pl-duration-fast) var(--pl-ease-out), background-color var(--pl-duration-fast) var(--pl-ease-out)}[part~=page][aria-current=true]:before{inline-size:calc(var(--pl-spacing) * 5);background-color:var(--pl-color-foreground)}@media (hover:hover){[part=previous]:not(:disabled):hover,[part=next]:not(:disabled):hover{background-color:var(--pl-color-muted-3)}}[part=previous]:not(:disabled):active,[part=next]:not(:disabled):active{background-color:var(--pl-color-muted-pressed)}button:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}button:disabled{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}@media (forced-colors:active){[part=previous],[part=next],[part~=page]:before{transition:none}button:focus-visible{outline-color:highlight}button:disabled{color:graytext}[part~=page]:before{forced-color-adjust:none;background-color:canvastext}[part~=page][aria-current=true]:before{background-color:highlight}[part=viewport]:focus-visible{outline-color:highlight}}`,b=r`:host{box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always;flex:0 0 100%;min-inline-size:0;display:block}:host([hidden]){display:none}`})))()}var S,C,w,T;function E(){return(E=e((()=>{l(),s(),d(),x(),m(),S=c`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6 6.5-6 6.5" /></svg>`,C=150,w=class extends a{static styles=b;connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`group`)}updated(){this.setAttribute(`aria-roledescription`,p(this).slide)}render(){return o`<slot></slot>`}},T=class extends a{static styles=y;static properties={label:{},previousLabel:{attribute:`previous-label`},nextLabel:{attribute:`next-label`},pageLabel:{attribute:`page-label`},slideLabel:{attribute:`slide-label`},index:{state:!0},count:{state:!0}};#e=0;#t=0;#n=0;#r=null;constructor(){super(),new u(this,`[part=previous], [part=next]`),this.label=``,this.previousLabel=``,this.nextLabel=``,this.pageLabel=``,this.slideLabel=``,this.index=0,this.count=0}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`region`)}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.#e),clearTimeout(this.#t)}willUpdate(e){e.has(`label`)&&(this.label?this.setAttribute(`aria-label`,this.label):(this.removeAttribute(`aria-label`),console.warn(`pl-carousel needs a label.`)))}updated(){this.setAttribute(`aria-roledescription`,p(this).carousel),this.#o();let e=this.#r;if(!e)return;let t=this.renderRoot;if(t.querySelector(`[part=${e}]`)?.disabled){let n=e===`next`?`previous`:`next`;this.#r=n,t.querySelector(`[part=${n}]`)?.focus()}}get#i(){return this.renderRoot.querySelector(`[part="viewport"]`)}get#a(){return[...this.querySelectorAll(`:scope > pl-carousel-item`)]}#o(){let e=this.#a;e.forEach((t,n)=>t.setAttribute(`aria-label`,h(this.slideLabel||p(this).slideOf,{page:n+1,total:e.length})))}#s(){let e=this.#i.getBoundingClientRect(),t=e.left+e.width/2,n=0,r=1/0;return this.#a.forEach((e,i)=>{let a=e.getBoundingClientRect(),o=Math.abs(a.left+a.width/2-t);o<r&&(r=o,n=i)}),n}#c(){this.count=this.#a.length,this.#o(),this.index=Math.min(this.#s(),Math.max(this.count-1,0)),this.#n=this.index}#l(){cancelAnimationFrame(this.#e),this.#e=requestAnimationFrame(()=>{this.index=this.#s()}),clearTimeout(this.#t),this.#t=window.setTimeout(()=>this.#u(),C)}#u(){clearTimeout(this.#t),cancelAnimationFrame(this.#e),this.index=this.#s(),this.index!==this.#n&&(this.#n=this.index,this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{index:this.index},bubbles:!0,composed:!0})))}goTo(e){let t=this.#a[Math.min(Math.max(e,0),this.count-1)];if(!t)return;let n=this.#i,r=matchMedia(`(prefers-reduced-motion: reduce)`).matches;n.scrollTo({left:n.scrollLeft+t.getBoundingClientRect().left-n.getBoundingClientRect().left,behavior:r?`auto`:`smooth`})}#d(e){if(e.target!==e.currentTarget||e.altKey||e.ctrlKey)return;let t=getComputedStyle(this).direction===`rtl`,n={ArrowRight:t?-1:1,ArrowLeft:t?1:-1}[e.key],r=e.key===`Home`?0:e.key===`End`?this.count-1:n===void 0?void 0:this.index+n;r!==void 0&&(e.preventDefault(),this.goTo(r))}#f(e){let t=e.target.getAttribute(`part`);this.#r=t===`previous`||t===`next`?t:null}#p(e){let t=e.currentTarget;e.target.disabled||t.contains(e.relatedTarget)||(this.#r=null)}render(){let{index:e,count:t}=this;return o`<div
        part="viewport"
        tabindex="0"
        @scroll=${this.#l}
        @scrollend=${this.#u}
        @keydown=${this.#d}
      >
        <slot @slotchange=${this.#c}></slot>
      </div>
      <div
        part="controls"
        ?hidden=${t<2}
        @focusin=${this.#f}
        @focusout=${this.#p}
      >
        <button
          part="previous"
          type="button"
          aria-label=${this.previousLabel||p(this).previousSlide}
          ?disabled=${e<=0}
          @click=${()=>this.goTo(e-1)}
        >
          ${f}
        </button>
        <ul part="pages" role="list">
          ${Array.from({length:t},(t,n)=>o`<li>
                <button
                  part=${n===e?`page current`:`page`}
                  type="button"
                  aria-label=${h(this.pageLabel||p(this).goToSlide,{page:n+1})}
                  aria-current=${n===e?`true`:i}
                  @click=${()=>this.goTo(n)}
                ></button>
              </li>`)}
        </ul>
        <button
          part="next"
          type="button"
          aria-label=${this.nextLabel||p(this).nextSlide}
          ?disabled=${e>=t-1}
          @click=${()=>this.goTo(e+1)}
        >
          ${S}
        </button>
      </div>`}},customElements.define(`pl-carousel-item`,w),customElements.define(`pl-carousel`,T)})))()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{n(),s(),g(),E(),v(),t(),{expect:D,userEvent:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A={title:`Containers/Carousel`,component:`pl-carousel`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},j=e=>o`
  <pl-carousel-item>
    <div
      style="display: grid; place-items: center; block-size: calc(var(--pl-spacing) * 40); background: var(--pl-color-muted-1); color: var(--pl-color-foreground); font-size: var(--pl-text-xl); text-align: center; white-space: nowrap;"
    >
      Slide ${e}
    </div>
  </pl-carousel-item>
`,M=()=>o`
  <pl-carousel id="control" label="Featured">
    ${[1,2,3,4,5].map(j)}
  </pl-carousel>
`,N=async e=>{let t=e.querySelector(`#control`);return await t.updateComplete,t},P={..._({slideCount:[5,3,1]},[`pl-change`]),render:({slideCount:e})=>o`<pl-carousel label="Featured"
      >${Array.from({length:e},(e,t)=>j(t+1))}</pl-carousel
    >`},F={render:M},I={render:M,globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},L={render:M,globals:{theme:`light`}},R={render:M,globals:{theme:`dark`}},z={render:M,globals:{contrast:`more`}},B={render:()=>o`
    <pl-carousel id="control" label="Offers">
      ${[1,2,3].map(e=>o`<pl-carousel-item>
            <div
              style="display: grid; place-items: center; gap: var(--pl-space-3); block-size: calc(var(--pl-spacing) * 40); background: var(--pl-color-muted-1); color: var(--pl-color-foreground);"
            >
              Offer ${e}
              <pl-button>Read more</pl-button>
            </div>
          </pl-carousel-item>`)}
    </pl-carousel>
  `},V={render:()=>o`
    <pl-carousel id="control" label="Single">${j(1)}</pl-carousel>
  `},H={render:M,globals:{dir:`rtl`}},U={render:M,play:async({canvasElement:e})=>{let t=await N(e);D(t.index).toBe(0),t.shadowRoot.querySelector(`[part="viewport"]`).focus(),await O.keyboard(`{ArrowRight}`),await k(()=>D(t.index).toBe(1))}},W=[`Playground`,`Default`,`Glass`,`Light`,`Dark`,`MoreContrast`,`WithButtons`,`SingleSlide`,`Rtl`,`Keyboard`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...playground({ slideCount: [5, 3, 1] }, ["pl-change"]),
  render: ({ slideCount }) =>
    html\`<pl-carousel label="Featured"
      >\${Array.from({ length: slideCount }, (_, i) => slide(i + 1))}</pl-carousel
    >\`,
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{ render }`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render,
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "light" } }`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render,
  globals: { contrast: "more" },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-carousel id="control" label="Offers">
      \${[1, 2, 3].map(
        (n) =>
          html\`<pl-carousel-item>
            <div
              style="display: grid; place-items: center; gap: var(--pl-space-3); block-size: calc(var(--pl-spacing) * 40); background: var(--pl-color-muted-1); color: var(--pl-color-foreground);"
            >
              Offer \${n}
              <pl-button>Read more</pl-button>
            </div>
          </pl-carousel-item>\`,
      )}
    </pl-carousel>
  \`,
}`,...B.parameters?.docs?.source},description:{story:`Slides may hold focusable content; focusing it scrolls its slide into view.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-carousel id="control" label="Single">\${slide(1)}</pl-carousel>
  \`,
}`,...V.parameters?.docs?.source},description:{story:`With one slide there is nothing to page through, so the controls are hidden.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ render, globals: { dir: "rtl" } }`,...H.parameters?.docs?.source},description:{story:`Under right-to-left the slides run from the right and the arrows swap sides.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    expect(el.index).toBe(0);
    // Tab does not reliably reach a control inside a shadow root here: focus it.
    el.shadowRoot!.querySelector<HTMLElement>('[part="viewport"]')!.focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(el.index).toBe(1));
  },
}`,...U.parameters?.docs?.source},description:{story:`Focus the scrolling area and press the arrow keys: the page changes.`,...U.parameters?.docs?.description}}}})))()}G();export{R as Dark,F as Default,I as Glass,U as Keyboard,L as Light,z as MoreContrast,P as Playground,H as Rtl,V as SingleSlide,B as WithButtons,W as __namedExportsOrder,A as default};