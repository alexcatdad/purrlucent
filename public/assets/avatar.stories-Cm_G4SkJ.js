import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./under-glass-omdZExaG.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";import{t as l}from"./avatar-tE_dAI21.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),i(),l(),o(),c(),t(),{expect:u}=__STORYBOOK_MODULE_TEST__,d={title:`Cards & Lists/Avatar`,component:`pl-avatar`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f=`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%208%208%22%3E%3Crect%20width%3D%228%22%20height%3D%228%22%20fill%3D%22%23457b9d%22%2F%3E%3Ccircle%20cx%3D%224%22%20cy%3D%223%22%20r%3D%221.6%22%20fill%3D%22%23f1faee%22%2F%3E%3Crect%20x%3D%221.6%22%20y%3D%225%22%20width%3D%224.8%22%20height%3D%223%22%20rx%3D%222%22%20fill%3D%22%23f1faee%22%2F%3E%3C%2Fsvg%3E`,p=`data:image/png;base64,AAAA`,m=e=>r`<div
    style="display:flex;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,h={...s({name:`Ada Lovelace`,size:[`md`,`sm`,`lg`,`xl`],showPhoto:!1}),render:({name:e,size:t,showPhoto:n})=>r`<pl-avatar
      name=${e}
      size=${t}
      .src=${n?f:``}
    ></pl-avatar>`},g={render:()=>r`<pl-avatar id="avatar" name="Ada Lovelace" src=${f}></pl-avatar>`},_={render:()=>m([r`<pl-avatar id="two" name="Ada Lovelace"></pl-avatar>`,r`<pl-avatar id="one" name="Grace"></pl-avatar>`,r`<pl-avatar id="three" name="Mary Jane Watson"></pl-avatar>`])},v={render:()=>r`<pl-avatar id="avatar" name="Ada Lovelace" src=${p}></pl-avatar>`},y={render:()=>m([`sm`,`md`,`lg`,`xl`].map(e=>r`<pl-avatar
            id=${e}
            size=${e}
            name="Ada Lovelace"
            src=${f}
          ></pl-avatar>`))},b={render:()=>r`<pl-avatar id="avatar" src=${f}></pl-avatar>`},x={render:()=>r`<pl-avatar id="avatar" name="Ada Lovelace"></pl-avatar>`,play:async({canvasElement:e})=>{let t=e.querySelector(`#avatar`);await t.updateComplete,u(t.getAttribute(`role`)).toBe(`img`),u(t.getAttribute(`aria-label`)).toBe(`Ada Lovelace`),u(t.shadowRoot.querySelector(`[part=initials]`).textContent.trim()).toBe(`AL`)}},S={render:()=>a(m([r`<pl-avatar name="Ada Lovelace" src=${f}></pl-avatar>`,r`<pl-avatar name="Grace Hopper"></pl-avatar>`])),globals:{material:`glass`,theme:`dark`,contrast:`more`}},C=[`Playground`,`Default`,`Initials`,`Fallback`,`Sizes`,`Decorative`,`Semantics`,`Glass`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground({
    name: "Ada Lovelace",
    size: ["md", "sm", "lg", "xl"],
    showPhoto: false,
  }),
  render: ({ name, size, showPhoto }) =>
    html\`<pl-avatar
      name=\${name}
      size=\${size}
      .src=\${showPhoto ? photo : ""}
    ></pl-avatar>\`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-avatar id="avatar" name="Ada Lovelace" src=\${photo}></pl-avatar>\`,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    row([
      html\`<pl-avatar id="two" name="Ada Lovelace"></pl-avatar>\`,
      html\`<pl-avatar id="one" name="Grace"></pl-avatar>\`,
      html\`<pl-avatar id="three" name="Mary Jane Watson"></pl-avatar>\`,
    ]),
}`,..._.parameters?.docs?.source},description:{story:"With no `src`, the initials of the name show.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-avatar id="avatar" name="Ada Lovelace" src=\${broken}></pl-avatar>\`,
}`,...v.parameters?.docs?.source},description:{story:`An image that fails to load falls back to the initials.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      (["sm", "md", "lg", "xl"] as const).map(
        (size) =>
          html\`<pl-avatar
            id=\${size}
            size=\${size}
            name="Ada Lovelace"
            src=\${photo}
          ></pl-avatar>\`,
      ),
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:'{\n  render: () => html`<pl-avatar id="avatar" src=${photo}></pl-avatar>`,\n}',...b.parameters?.docs?.source},description:{story:"Without a `name` the avatar is decorative: no role, no name.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-avatar id="avatar" name="Ada Lovelace"></pl-avatar>\`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlAvatar>("#avatar")!;
    await el.updateComplete;
    expect(el.getAttribute("role")).toBe("img");
    expect(el.getAttribute("aria-label")).toBe("Ada Lovelace");
    expect(
      el.shadowRoot!.querySelector("[part=initials]")!.textContent!.trim(),
    ).toBe("AL");
  },
}`,...x.parameters?.docs?.source},description:{story:`The name is on the host; the picture and the initials are hidden.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      row([
        html\`<pl-avatar name="Ada Lovelace" src=\${photo}></pl-avatar>\`,
        html\`<pl-avatar name="Grace Hopper"></pl-avatar>\`,
      ]),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...S.parameters?.docs?.source}}}})))()}w();export{b as Decorative,g as Default,v as Fallback,S as Glass,_ as Initials,h as Playground,x as Semantics,y as Sizes,C as __namedExportsOrder,d as default};