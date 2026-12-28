import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{n as r,t as i}from"./playground-Dyv60RE3.js";import{t as a}from"./message-scroller-BtFyqF0B.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),a(),i(),o={title:`AI & Chat/Message Scroller`,component:`pl-message-scroller`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},s=`block-size:calc(var(--pl-spacing) * 80);inline-size:calc(var(--pl-spacing) * 100)`,c=e=>Array.from({length:e},(e,n)=>{let r=n%2==0;return t`<pl-message-scroller-item
      message-id="m${n+1}"
      ?scroll-anchor=${r}
    >
      <p style="margin:0">
        ${r?`You`:`Assistant`}, message ${n+1}. A reply can run to
        several lines, so the rows have different heights.
        ${r?``:`More text to fill the second line of the reply.`}
      </p>
    </pl-message-scroller-item>`}),l={...r({messageCount:[30,10,3]},[`pl-scroll`]),render:({messageCount:e})=>t`<pl-message-scroller style=${s}
      >${c(e)}</pl-message-scroller
    >`},u={render:()=>t`<pl-message-scroller id="scroller" style=${s}
      >${c(30)}</pl-message-scroller
    >`},d={render:()=>t`<pl-message-scroller
      id="scroller"
      default-scroll-position="end"
      style=${s}
      >${c(30)}</pl-message-scroller
    >`},f={render:()=>t`<pl-message-scroller
      id="scroller"
      default-scroll-position="last-anchor"
      style=${s}
      >${c(30)}
      <pl-message-scroller-item message-id="last" scroll-anchor>
        <p style="margin:0">You, the last question.</p>
      </pl-message-scroller-item>
      <pl-message-scroller-item message-id="long-reply">
        ${Array.from({length:20},(e,n)=>t`<p style="margin:0">Reply line ${n+1}.</p>`)}
      </pl-message-scroller-item></pl-message-scroller
    >`},p={render:()=>t`<pl-message-scroller id="scroller" style=${s}
      >${c(2)}</pl-message-scroller
    >`},m={render:()=>t`<pl-message-scroller
      id="scroller"
      auto-scroll
      busy
      default-scroll-position="end"
      style=${s}
      >${c(20)}</pl-message-scroller
    >`},h={render:()=>t`<pl-message-scroller id="scroller" peek="16" style=${s}
      >${c(30)}</pl-message-scroller
    >`},g={render:()=>t`<pl-message-scroller id="scroller" style=${s}
      >${c(30)}<pl-message-scroller-button
        slot="button"
        label="Jump to the newest message"
      ></pl-message-scroller-button
    ></pl-message-scroller>`},_={render:()=>t`<pl-message-scroller id="scroller" style=${s}
      >${c(30)}</pl-message-scroller
    >`,globals:{dir:`rtl`}},v={render:()=>t`<pl-message-scroller id="scroller" style=${s}
      >${c(30)}</pl-message-scroller
    >`,globals:{material:`glass`,theme:`dark`,contrast:`more`}},y=[`Playground`,`Default`,`StartAtEnd`,`LastAnchor`,`Short`,`Streaming`,`Peek`,`CustomButton`,`Rtl`,`Glass`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...playground({ messageCount: [30, 10, 3] }, ["pl-scroll"]),
  render: ({ messageCount }) =>
    html\`<pl-message-scroller style=\${frame}
      >\${rows(messageCount)}</pl-message-scroller
    >\`,
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller id="scroller" style=\${frame}
      >\${rows(30)}</pl-message-scroller
    >\`,
}`,...u.parameters?.docs?.source},description:{story:`Scrolls from the start; the bottom edge fades and the button is drawn while there is more below.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller
      id="scroller"
      default-scroll-position="end"
      style=\${frame}
      >\${rows(30)}</pl-message-scroller
    >\`,
}`,...d.parameters?.docs?.source},description:{story:`The first render opens at the latest message.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller
      id="scroller"
      default-scroll-position="last-anchor"
      style=\${frame}
      >\${rows(30)}
      <pl-message-scroller-item message-id="last" scroll-anchor>
        <p style="margin:0">You, the last question.</p>
      </pl-message-scroller-item>
      <pl-message-scroller-item message-id="long-reply">
        \${Array.from(
          { length: 20 },
          (_, i) => html\`<p style="margin:0">Reply line \${i + 1}.</p>\`,
        )}
      </pl-message-scroller-item></pl-message-scroller
    >\`,
}`,...f.parameters?.docs?.source},description:{story:"The first render opens at the last row with `scroll-anchor`, a peek of the row before it showing above.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller id="scroller" style=\${frame}
      >\${rows(2)}</pl-message-scroller
    >\`,
}`,...p.parameters?.docs?.source},description:{story:`Nothing to scroll to: no fades, and the button is inert.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller
      id="scroller"
      auto-scroll
      busy
      default-scroll-position="end"
      style=\${frame}
      >\${rows(20)}</pl-message-scroller
    >\`,
}`,...m.parameters?.docs?.source},description:{story:"A reply is streaming: the log is `aria-busy` and `auto-scroll` follows it while the reader is at the end.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller id="scroller" peek="16" style=\${frame}
      >\${rows(30)}</pl-message-scroller
    >\`,
}`,...h.parameters?.docs?.source},description:{story:"A numeric `peek` replaces the default peek of the previous row.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller id="scroller" style=\${frame}
      >\${rows(30)}<pl-message-scroller-button
        slot="button"
        label="Jump to the newest message"
      ></pl-message-scroller-button
    ></pl-message-scroller>\`,
}`,...g.parameters?.docs?.source},description:{story:"A button in the `button` slot takes the built-in button's place.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller id="scroller" style=\${frame}
      >\${rows(30)}</pl-message-scroller
    >\`,
  globals: { dir: "rtl" },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<pl-message-scroller id="scroller" style=\${frame}
      >\${rows(30)}</pl-message-scroller
    >\`,
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as CustomButton,u as Default,v as Glass,f as LastAnchor,h as Peek,l as Playground,_ as Rtl,p as Short,d as StartAtEnd,m as Streaming,y as __namedExportsOrder,o as default};