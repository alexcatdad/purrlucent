import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,i,n as a,s as o,t as s}from"./lit-DkQ7ggbD.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./glyphs-DrO1xFQn.js";var m;function h(){return(h=e((()=>{s(),m=r`:host{vertical-align:middle;inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md);fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;flex:none;display:inline-flex}:host([size=sm]){inline-size:var(--pl-icon-sm);block-size:var(--pl-icon-sm)}:host([size=lg]){inline-size:var(--pl-icon-lg);block-size:var(--pl-icon-lg)}span,svg,::slotted(svg){block-size:100%;inline-size:100%;display:block}:host([name=back]:dir(rtl)) svg{transform:scaleX(-1)}:host([hidden]){display:none}`})))()}var g,_;function v(){return(v=e((()=>{s(),h(),l(),g={back:p,close:u,error:f,success:c,warning:d},_=class extends a{static styles=m;static properties={name:{reflect:!0},size:{reflect:!0},label:{}};constructor(){super(),this.label=``,this.size=`md`}render(){let e=this.label?.trim();return o`<span
      role=${e?`img`:i}
      aria-label=${e||i}
      aria-hidden=${e?i:`true`}
      >${this.name&&Object.hasOwn(g,this.name)?g[this.name]:o`<span aria-hidden="true"><slot></slot></span>`}</span
    >`}},customElements.define(`pl-icon`,_)})))()}var y,b,x,S,C;function w(){return(w=e((()=>{n(),s(),v(),t(),{expect:y}=__STORYBOOK_MODULE_TEST__,b={title:`Text/Icon`,component:`pl-icon`,tags:[`autodocs`]},x={render:()=>o`<pl-icon name="back"></pl-icon> Back
      <pl-icon name="success" label="Saved" size="lg"></pl-icon>
      <pl-icon label="Add"
        ><svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 4v16M4 12h16" /></svg
      ></pl-icon>`,play:async({canvasElement:e})=>{let[t,n]=e.querySelectorAll(`pl-icon`);await y(t.shadowRoot.querySelector(`span`)).toHaveAttribute(`aria-hidden`,`true`),await y(n.shadowRoot.querySelector(`span`)).toHaveAccessibleName(`Saved`)}},S={...x,globals:{dir:`rtl`}},C=[`Default`,`Rtl`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-icon name="back"></pl-icon> Back
      <pl-icon name="success" label="Saved" size="lg"></pl-icon>
      <pl-icon label="Add"
        ><svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 4v16M4 12h16" /></svg
      ></pl-icon>\`,
  play: async ({ canvasElement }) => {
    const [back, saved] = canvasElement.querySelectorAll("pl-icon");
    await expect(back!.shadowRoot!.querySelector("span")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(saved!.shadowRoot!.querySelector("span")).toHaveAccessibleName(
      "Saved",
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ ...Default, globals: { dir: "rtl" } }`,...S.parameters?.docs?.source}}}})))()}w();export{x as Default,S as Rtl,C as __namedExportsOrder,b as default};