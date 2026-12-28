import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{n as r}from"./button-CwBVBUmn.js";import{n as i,t as a}from"./playground-Dyv60RE3.js";import{t as o}from"./avatar-tE_dAI21.js";import{n as s,t as c}from"./isolate-Dw2Yrcnw.js";import{t as l}from"./message-BJMQ6CLO.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),c(),o(),r(),l(),a(),u={title:`AI & Chat/Message`,component:`pl-message`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},d=e=>t`<div
    style="display:grid;gap:var(--pl-space-4);max-inline-size:32rem;padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,f=(e,n=!1)=>t`<div
    style="padding:var(--pl-space-2) var(--pl-space-3);border-radius:var(--pl-radius-control);background:var(--pl-color-muted-1);color:var(--pl-color-foreground)"
  >
    ${s(n,e)}
  </div>`,p=t`<pl-button slot="footer" size="sm" aria-label="Copy message"
  >Copy</pl-button
>`,m=(e=!1)=>t`<pl-message>
    <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
    <span slot="header">${s(e,`Purr Assistant`)}</span>
    ${f(`Here is the summary you asked for.`,e)}
    <span slot="footer">10:41</span>
  </pl-message>`,h={...i({author:`Alex`,text:`Can you shorten it?`,align:[`end`,`start`]}),render:({author:e,text:n,align:r})=>d(t`<pl-message align=${r}
        ><pl-avatar slot="avatar" name=${e}></pl-avatar
        ><span slot="header">${e}</span>${f(n)}</pl-message
      >`)},g={render:()=>d(m())},_={render:()=>d(t`<pl-message align="end">
        <pl-avatar slot="avatar" name="Alex Cat"></pl-avatar>
        <span slot="header">Alex Cat</span>
        ${f(`Can you shorten it?`)}
        <span slot="footer">Delivered</span>
      </pl-message>`)},v=`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%208%208%22%3E%3Crect%20width%3D%228%22%20height%3D%228%22%20fill%3D%22%23457b9d%22%2F%3E%3C%2Fsvg%3E`,y={render:()=>d(t`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant" src=${v}></pl-avatar>
        ${f(`The avatar is a loaded image.`)}
      </pl-message>`)},b={render:()=>d(t`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        ${f(`No header and no footer.`)}
      </pl-message>`)},x={render:()=>d(t`<pl-message>${f(`No avatar, no gap for it.`)}</pl-message>`)},S={render:()=>d(t`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        ${f(`Footer actions follow the message side.`)} ${p}
        <pl-button slot="footer" size="sm" aria-label="Retry">Retry</pl-button>
      </pl-message>`)},C={render:()=>d(t`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        ${f(`First block.`)} ${f(`Second block, stacked below.`)}
      </pl-message>`)},w={render:()=>d(t`<pl-message-group label="Purr Assistant">
        ${[`One.`,`Two.`,`Three.`].map(e=>t`<pl-message>
              <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
              ${f(e)}
            </pl-message>`)}
      </pl-message-group>`)},T={render:()=>d(t`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        <span slot="header"
          >A sender name that is long enough to wrap onto a second line</span
        >
        ${f(`A message that is long enough to wrap, with a veryveryveryveryvery longwordthatmustbreakinsidethebubble in it.`)}
        <span slot="footer"
          >A status that is also long enough to wrap onto a second line</span
        >
      </pl-message>`)},E={render:()=>d([m(!0),t`<pl-message align="end">
        <pl-avatar slot="avatar" name="Alex Cat"></pl-avatar>
        ${f(`Can you shorten it?`,!0)}
        <span slot="footer">${s(!0,`Delivered`)}</span>
      </pl-message>`]),globals:{dir:`rtl`}},D=[`Playground`,`Default`,`Own`,`WithAvatarImage`,`WithoutFooter`,`WithoutAvatar`,`FooterActions`,`MultipleBlocks`,`Group`,`LongText`,`Rtl`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground({
    author: "Alex",
    text: "Can you shorten it?",
    align: ["end", "start"],
  }),
  render: ({ author, text, align }) =>
    thread(
      html\`<pl-message align=\${align}
        ><pl-avatar slot="avatar" name=\${author}></pl-avatar
        ><span slot="header">\${author}</span>\${bubble(text)}</pl-message
      >\`,
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => thread(reply()),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message align="end">
        <pl-avatar slot="avatar" name="Alex Cat"></pl-avatar>
        <span slot="header">Alex Cat</span>
        \${bubble("Can you shorten it?")}
        <span slot="footer">Delivered</span>
      </pl-message>\`,
    ),
}`,..._.parameters?.docs?.source},description:{story:'`align="end"`: the person\'s own message, mirrored.',..._.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant" src=\${photo}></pl-avatar>
        \${bubble("The avatar is a loaded image.")}
      </pl-message>\`,
    ),
}`,...y.parameters?.docs?.source},description:{story:`A loaded avatar image, which has no text baseline.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        \${bubble("No header and no footer.")}
      </pl-message>\`,
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message>\${bubble("No avatar, no gap for it.")}</pl-message>\`,
    ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        \${bubble("Footer actions follow the message side.")} \${copy}
        <pl-button slot="footer" size="sm" aria-label="Retry">Retry</pl-button>
      </pl-message>\`,
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        \${bubble("First block.")} \${bubble("Second block, stacked below.")}
      </pl-message>\`,
    ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message-group label="Purr Assistant">
        \${["One.", "Two.", "Three."].map(
          (text) =>
            html\`<pl-message>
              <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
              \${bubble(text)}
            </pl-message>\`,
        )}
      </pl-message-group>\`,
    ),
}`,...w.parameters?.docs?.source},description:{story:`Only the last message of a group shows its avatar.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread(
      html\`<pl-message>
        <pl-avatar slot="avatar" name="Purr Assistant"></pl-avatar>
        <span slot="header"
          >A sender name that is long enough to wrap onto a second line</span
        >
        \${bubble(
          "A message that is long enough to wrap, with a veryveryveryveryvery longwordthatmustbreakinsidethebubble in it.",
        )}
        <span slot="footer"
          >A status that is also long enough to wrap onto a second line</span
        >
      </pl-message>\`,
    ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    thread([
      reply(true),
      html\`<pl-message align="end">
        <pl-avatar slot="avatar" name="Alex Cat"></pl-avatar>
        \${bubble("Can you shorten it?", true)}
        <span slot="footer">\${isolate(true, "Delivered")}</span>
      </pl-message>\`,
    ]),
  globals: { dir: "rtl" },
}`,...E.parameters?.docs?.source}}}})))()}O();export{g as Default,S as FooterActions,w as Group,T as LongText,C as MultipleBlocks,_ as Own,h as Playground,E as Rtl,y as WithAvatarImage,x as WithoutAvatar,b as WithoutFooter,D as __namedExportsOrder,u as default};