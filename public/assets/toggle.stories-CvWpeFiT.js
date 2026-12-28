import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{n as o,t as s}from"./button-CwBVBUmn.js";import{n as c,t as l}from"./playground-Dyv60RE3.js";var u;function d(){return(d=e((()=>{a(),u=r`:host{--_face:var(--pl-color-muted-3);--_face-pressed:var(--pl-color-muted-1);--_face-disabled:var(--pl-color-muted-5)}:host([pressed]){--_face:color-mix(in srgb, var(--pl-color-selected) 97%, var(--pl-color-shade));--_face-pressed:color-mix(in srgb, var(--pl-color-selected) 85%, var(--pl-color-shade));--_face-disabled:color-mix(in srgb, var(--pl-color-selected) 45%, transparent);--_fg:var(--pl-color-selected-foreground);--_fg-disabled:color-mix(in srgb, var(--pl-color-selected-foreground) 50%, transparent)}:host([pressed]) ::slotted(svg){fill:currentColor}@media (forced-colors:active){:host([pressed]:not(:is([disabled],:disabled))){--pl-face:Highlight;--pl-face-hover:Highlight;--pl-face-pressed:Highlight;color:highlighttext;forced-color-adjust:none}}`})))()}var f;function p(){return(p=e((()=>{o(),d(),f=class extends s{static styles=[...s.styles,u];static properties={...s.properties,pressed:{type:Boolean,reflect:!0}};constructor(){super(),this.pressed=!1,this.addEventListener(`pl-press`,()=>{if(this.href)return;let e=!this.pressed;this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{pressed:e},bubbles:!0,composed:!0,cancelable:!0}))&&(this.pressed=e)})}updated(){super.updated(),this.href?this.removeAttribute(`aria-pressed`):this.setAttribute(`aria-pressed`,String(this.pressed))}},customElements.define(`pl-toggle`,f)})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),a(),p(),l(),t(),{useArgs:m}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:h,userEvent:g}=__STORYBOOK_MODULE_TEST__,_={title:`Actions/Toggle`,component:`pl-toggle`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},v=e=>i`<div
    style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,y=[`md`,`lg`,`xl`],b=i`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path
    d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"
  />
</svg>`,x={...c({label:`Favorite`,pressed:!1,size:[`md`,`lg`,`xl`],disabled:!1},[`pl-change`]),render:({label:e,pressed:t,size:n,disabled:r})=>{let[,a]=m();return i`<pl-toggle
      .pressed=${t}
      @pl-change=${e=>a({pressed:e.detail.pressed})}
      size=${n}
      ?disabled=${r}
      >${b}${e}</pl-toggle
    >`}},S={render:()=>i`<pl-toggle id="toggle">Favorite</pl-toggle>`},C={render:()=>v([i`<pl-toggle>${b}Favorite</pl-toggle>`,i`<pl-toggle pressed>${b}Favorite</pl-toggle>`,i`<pl-toggle>Favorite</pl-toggle>`,i`<pl-toggle pressed>Favorite</pl-toggle>`])},w={render:()=>v([...y.map(e=>i`<pl-toggle size=${e} pressed>${b}Favorite</pl-toggle>`),...y.map(e=>i`<pl-toggle size=${e} icon aria-label="Favorite"
            >${b}</pl-toggle
          >`),...y.map(e=>i`<pl-toggle size=${e} icon pressed aria-label="Favorite"
            >${b}</pl-toggle
          >`)])},T={render:()=>v([i`<pl-toggle disabled>${b}Favorite</pl-toggle>`,i`<pl-toggle disabled pressed>${b}Favorite</pl-toggle>`])},E={render:()=>i`<pl-toggle id="toggle">${b}Favorite</pl-toggle>`,play:async()=>{let e=document.getElementById(`toggle`),t=[];e.addEventListener(`pl-change`,e=>t.push(e.detail.pressed)),await g.click(e),h(e.pressed).toBe(!0),e.focus(),await g.keyboard(`{Enter}`),h(e.pressed).toBe(!1),await g.keyboard(` `),h(t).toEqual([!0,!1,!0]),e.pressed=!1,h(t).toHaveLength(3)}},D={render:()=>i`<pl-toggle id="toggle">${b}Favorite</pl-toggle>`,play:async()=>{let e=document.getElementById(`toggle`);e.addEventListener(`pl-change`,e=>e.preventDefault()),await g.click(e),h(e.pressed).toBe(!1)}},O={render:()=>i`<fieldset
      id="fieldset"
      disabled
      style="border:0;padding:var(--pl-space-4)"
    >
      <pl-toggle id="toggle" pressed>${b}Favorite</pl-toggle>
    </fieldset>`},k={render:()=>v([i`<pl-toggle>${b}Favorite</pl-toggle>`,i`<pl-toggle pressed>${b}Favorite</pl-toggle>`,i`<pl-toggle disabled pressed>${b}Favorite</pl-toggle>`]),globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`rtl`}},A=[`Playground`,`Default`,`States`,`Sizes`,`Disabled`,`Behavior`,`Cancelable`,`InFieldset`,`Glass`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Favorite",
      pressed: false,
      size: ["md", "lg", "xl"],
      disabled: false,
    },
    ["pl-change"],
  ),
  render: ({ label, pressed, size, disabled }) => {
    const [, updateArgs] = useArgs();
    return html\`<pl-toggle
      .pressed=\${pressed}
      @pl-change=\${(event: CustomEvent<{ pressed: boolean }>) => updateArgs({ pressed: event.detail.pressed })}
      size=\${size}
      ?disabled=\${disabled}
      >\${star}\${label}</pl-toggle
    >\`;
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-toggle id="toggle">Favorite</pl-toggle>\`,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:"{\n  render: () =>\n    row([\n      html`<pl-toggle>${star}Favorite</pl-toggle>`,\n      html`<pl-toggle pressed>${star}Favorite</pl-toggle>`,\n      html`<pl-toggle>Favorite</pl-toggle>`,\n      html`<pl-toggle pressed>Favorite</pl-toggle>`,\n    ]),\n}",...C.parameters?.docs?.source},description:{story:`Off and on, with and without an icon.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    row([
      ...sizes.map(
        (size) =>
          html\`<pl-toggle size=\${size} pressed>\${star}Favorite</pl-toggle>\`,
      ),
      ...sizes.map(
        (size) =>
          html\`<pl-toggle size=\${size} icon aria-label="Favorite"
            >\${star}</pl-toggle
          >\`,
      ),
      ...sizes.map(
        (size) =>
          html\`<pl-toggle size=\${size} icon pressed aria-label="Favorite"
            >\${star}</pl-toggle
          >\`,
      ),
    ]),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    row([
      html\`<pl-toggle disabled>\${star}Favorite</pl-toggle>\`,
      html\`<pl-toggle disabled pressed>\${star}Favorite</pl-toggle>\`,
    ]),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-toggle id="toggle">\${star}Favorite</pl-toggle>\`,
  play: async () => {
    const toggle = document.getElementById("toggle") as PlToggle;
    const changes: boolean[] = [];
    toggle.addEventListener("pl-change", (event) =>
      changes.push((event as CustomEvent<{ pressed: boolean }>).detail.pressed),
    );
    await userEvent.click(toggle);
    expect(toggle.pressed).toBe(true);
    toggle.focus();
    await userEvent.keyboard("{Enter}");
    expect(toggle.pressed).toBe(false);
    await userEvent.keyboard(" ");
    expect(changes).toEqual([true, false, true]);
    // Setting the property is not a user toggle and fires nothing.
    toggle.pressed = false;
    expect(changes).toHaveLength(3);
  },
}`,...E.parameters?.docs?.source},description:{story:`A click, Enter and Space each flip the state and fire pl-change.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-toggle id="toggle">\${star}Favorite</pl-toggle>\`,
  play: async () => {
    const toggle = document.getElementById("toggle") as PlToggle;
    toggle.addEventListener("pl-change", (event) => event.preventDefault());
    await userEvent.click(toggle);
    expect(toggle.pressed).toBe(false);
  },
}`,...D.parameters?.docs?.source},description:{story:`A listener that calls preventDefault on pl-change keeps the state.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<fieldset
      id="fieldset"
      disabled
      style="border:0;padding:var(--pl-space-4)"
    >
      <pl-toggle id="toggle" pressed>\${star}Favorite</pl-toggle>
    </fieldset>\`,
}`,...O.parameters?.docs?.source},description:{story:`A disabled fieldset disables the toggle.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:'{\n  render: () =>\n    row([\n      html`<pl-toggle>${star}Favorite</pl-toggle>`,\n      html`<pl-toggle pressed>${star}Favorite</pl-toggle>`,\n      html`<pl-toggle disabled pressed>${star}Favorite</pl-toggle>`,\n    ]),\n  globals: { material: "glass", theme: "dark", contrast: "more", dir: "rtl" },\n}',...k.parameters?.docs?.source}}}})))()}j();export{E as Behavior,D as Cancelable,S as Default,T as Disabled,k as Glass,O as InFieldset,x as Playground,w as Sizes,C as States,A as __namedExportsOrder,_ as default};