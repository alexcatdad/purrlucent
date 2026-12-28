import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";var s;function c(){return(c=e((()=>{o(),s=r`:host{column-width:var(--pl-masonry-width,calc(var(--pl-spacing) * 48));column-gap:var(--pl-gap-controls);min-inline-size:0;display:block}::slotted(*){box-sizing:border-box;break-inside:avoid;margin-block-end:var(--pl-gap-controls)}::slotted(img){border-radius:var(--pl-radius-control);block-size:auto;inline-size:100%;display:block}:host([hidden]){display:none}`})))()}var l;function u(){return(u=e((()=>{o(),c(),l=class extends i{static styles=s;render(){return a`<slot></slot>`}},customElements.define(`pl-masonry`,l)})))()}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o(),u(),t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Containers/Masonry`,component:`pl-masonry`,tags:[`autodocs`]},p=[[`Sunrise`,`180`,`#ffc381`,`#ab4741`],[`Bay`,`260`,`#9ed5e4`,`#196082`],[`Dusk`,`210`,`#a58bcd`,`#524187`],[`Grove`,`310`,`#bbdc96`,`#347364`],[`Foothills`,`220`,`#e7bbab`,`#8d574e`],[`Snow`,`170`,`#c5e1fc`,`#4775aa`]],m=()=>p.map(([e,t,n,r])=>{let i=`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="${t}" viewBox="0 0 300 ${t}"><rect width="300" height="100%" fill="${n}"/><circle cx="185" cy="68" r="32" fill="#fff5c9"/><path d="M0 125Q90 26 180 140T320 85V330H0Z" fill="${r}"/><path d="M0 145Q100 220 310 94V330H0Z" fill="#19263c" opacity=".35"/></svg>`;return a`<img
      width="300"
      height=${t}
      alt=${e}
      src=${`data:image/svg+xml,`+encodeURIComponent(i)}
    />`}),h={render:()=>a`<pl-masonry style="max-inline-size:calc(var(--pl-spacing)*160)"
      >${m()}</pl-masonry
    >`,play:async({canvasElement:e})=>{let t=e.querySelectorAll(`img`);await d(t).toHaveLength(6),await d(t[0]).toHaveAccessibleName(`Sunrise`)}},g={...h,globals:{dir:`rtl`}},_={render:()=>a`<pl-masonry style="--pl-masonry-width: calc(var(--pl-spacing)*32)"
      >${m()}</pl-masonry
    >`},v=[`Default`,`Rtl`,`Compact`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-masonry style="max-inline-size:calc(var(--pl-spacing)*160)"
      >\${images()}</pl-masonry
    >\`,
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll("img");
    await expect(images).toHaveLength(6);
    await expect(images[0]).toHaveAccessibleName("Sunrise");
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, globals: { dir: "rtl" } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-masonry style="--pl-masonry-width: calc(var(--pl-spacing)*32)"
      >\${images()}</pl-masonry
    >\`,
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Compact,h as Default,g as Rtl,v as __namedExportsOrder,f as default};