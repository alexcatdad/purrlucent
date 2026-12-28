import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{n as r,t as i}from"./under-glass-omdZExaG.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{t as s}from"./bubble-8tkDM-m5.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),s(),i(),o(),c={title:`AI & Chat/Bubble`,component:`pl-bubble`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},l=e=>t`<div
    style="display:grid;gap:var(--pl-space-3);padding:var(--pl-space-4);color:var(--pl-color-foreground)"
  >
    ${e}
  </div>`,u=[`default`,`secondary`,`muted`,`tinted`,`outline`,`ghost`],d={...a({text:`Can you summarize the meeting notes?`,align:[`end`,`start`],variant:[`default`,`secondary`,`muted`,`tinted`,`outline`,`ghost`]}),render:({text:e,align:n,variant:r})=>l(t`<pl-bubble align=${n} variant=${r}>${e}</pl-bubble>`)},f={render:()=>l(t`<pl-bubble align="end"
          >Can you summarize the meeting notes?</pl-bubble
        >
        <pl-bubble variant="ghost"
          >Here is a summary: the team agreed on the release date and the open
          risks are tracked in the planning document.</pl-bubble
        >`)},p={render:()=>l([...u.map(e=>t`<pl-bubble variant=${e} align="end"
            >A ${e} bubble</pl-bubble
          >`),t`<pl-bubble variant="destructive"
        >The message could not be sent. Check the connection and try
        again.</pl-bubble
      >`])},m={render:()=>l(t`<pl-bubble variant="secondary">Aligned to the start</pl-bubble>
        <pl-bubble align="end">Aligned to the end</pl-bubble>`)},h={render:()=>l(t`<pl-bubble variant="secondary"
          >A long message wraps at four fifths of the container instead of
          running the full width, so lines stay short enough to read
          comfortably.
          Supercalifragilisticexpialidocious_and_a_very_long_identifier_that_has_no_break_points</pl-bubble
        >
        <pl-bubble variant="ghost"
          >A ghost bubble has no maximum width, so its text runs the full width
          of the container.</pl-bubble
        >`)},g={render:()=>l(t`<pl-bubble variant="secondary">
          Shipped the fix this morning.
          <pl-bubble-reactions slot="reactions" label="2 likes, 1 laugh"
            >👍 2 😂 1</pl-bubble-reactions
          >
        </pl-bubble>
        <pl-bubble variant="secondary" align="end">
          Shipped the fix this morning.
          <pl-bubble-reactions
            slot="reactions"
            side="top"
            align="start"
            label="1 heart"
            >❤️ 1</pl-bubble-reactions
          >
        </pl-bubble>
        <pl-bubble variant="secondary">
          Shipped the fix this morning.
          <pl-bubble-reactions
            slot="reactions"
            side="top"
            align="end"
            label="1 heart"
            >❤️ 1</pl-bubble-reactions
          >
        </pl-bubble>
        <pl-bubble variant="secondary" align="end">
          Shipped the fix this morning.
          <pl-bubble-reactions slot="reactions" align="start" label="1 heart"
            >❤️ 1</pl-bubble-reactions
          >
        </pl-bubble>`)},_={render:()=>l(t`<pl-bubble variant="secondary">
        Shipped the fix this morning.
        <pl-bubble-reactions slot="reactions" interactive label="Reactions">
          <button type="button" aria-label="Like, 2 reactions">👍 2</button>
          <button type="button" aria-label="Laugh, 1 reaction">😂 1</button>
        </pl-bubble-reactions>
      </pl-bubble>`)},v={render:()=>l(t`<pl-bubble variant="tinted" href="https://example.com/report"
          >Open the report</pl-bubble
        >
        <pl-bubble variant="secondary" interactive
          >Regenerate response</pl-bubble
        >`)},y={render:()=>l(t`<pl-bubble variant="ghost">
        <p>Two steps remain:</p>
        <ul>
          <li>Run the build.</li>
          <li>Publish the package.</li>
        </ul>
        <pre><code>bun run build</code></pre>
      </pl-bubble>`)},b={render:()=>l(t`<pl-bubble-group label="You">
        <pl-bubble align="end">First message</pl-bubble>
        <pl-bubble align="end">Second message</pl-bubble>
        <pl-bubble align="end">Third message</pl-bubble>
      </pl-bubble-group>`)},x={render:()=>l(t`<pl-bubble variant="secondary"
        >Starts at the right edge
        <pl-bubble-reactions slot="reactions" align="start" label="1 heart"
          >❤️ 1</pl-bubble-reactions
        ></pl-bubble
      >`),globals:{dir:`rtl`}},S={render:()=>r(l(t`<pl-bubble variant="secondary" align="end"
            >A secondary bubble</pl-bubble
          >
          <pl-bubble variant="outline">An outline bubble</pl-bubble>
          <pl-bubble variant="muted">A muted bubble</pl-bubble>`)),globals:{material:`glass`,theme:`dark`,contrast:`more`}},C=[`Playground`,`Default`,`Variants`,`Alignment`,`LongText`,`Reactions`,`InteractiveReactions`,`Controls`,`Assistant`,`Group`,`Rtl`,`Glass`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...playground({
    text: "Can you summarize the meeting notes?",
    align: ["end", "start"],
    variant: ["default", "secondary", "muted", "tinted", "outline", "ghost"],
  }),
  render: ({ text, align, variant }) =>
    column(
      html\`<pl-bubble align=\${align} variant=\${variant}>\${text}</pl-bubble>\`,
    ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble align="end"
          >Can you summarize the meeting notes?</pl-bubble
        >
        <pl-bubble variant="ghost"
          >Here is a summary: the team agreed on the release date and the open
          risks are tracked in the planning document.</pl-bubble
        >\`,
    ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () =>
    column([
      ...variants.map(
        (variant) =>
          html\`<pl-bubble variant=\${variant} align="end"
            >A \${variant} bubble</pl-bubble
          >\`,
      ),
      html\`<pl-bubble variant="destructive"
        >The message could not be sent. Check the connection and try
        again.</pl-bubble
      >\`,
    ]),
}`,...p.parameters?.docs?.source},description:{story:`Each variant, with the fill and label color made for it.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble variant="secondary">Aligned to the start</pl-bubble>
        <pl-bubble align="end">Aligned to the end</pl-bubble>\`,
    ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble variant="secondary"
          >A long message wraps at four fifths of the container instead of
          running the full width, so lines stay short enough to read
          comfortably.
          Supercalifragilisticexpialidocious_and_a_very_long_identifier_that_has_no_break_points</pl-bubble
        >
        <pl-bubble variant="ghost"
          >A ghost bubble has no maximum width, so its text runs the full width
          of the container.</pl-bubble
        >\`,
    ),
}`,...h.parameters?.docs?.source},description:{story:`Long text wraps at the maximum width; a long word breaks instead of overflowing.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble variant="secondary">
          Shipped the fix this morning.
          <pl-bubble-reactions slot="reactions" label="2 likes, 1 laugh"
            >👍 2 😂 1</pl-bubble-reactions
          >
        </pl-bubble>
        <pl-bubble variant="secondary" align="end">
          Shipped the fix this morning.
          <pl-bubble-reactions
            slot="reactions"
            side="top"
            align="start"
            label="1 heart"
            >❤️ 1</pl-bubble-reactions
          >
        </pl-bubble>
        <pl-bubble variant="secondary">
          Shipped the fix this morning.
          <pl-bubble-reactions
            slot="reactions"
            side="top"
            align="end"
            label="1 heart"
            >❤️ 1</pl-bubble-reactions
          >
        </pl-bubble>
        <pl-bubble variant="secondary" align="end">
          Shipped the fix this morning.
          <pl-bubble-reactions slot="reactions" align="start" label="1 heart"
            >❤️ 1</pl-bubble-reactions
          >
        </pl-bubble>\`,
    ),
}`,...g.parameters?.docs?.source},description:{story:`Reactions overlap the bubble's top or bottom edge, at its start or end.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble variant="secondary">
        Shipped the fix this morning.
        <pl-bubble-reactions slot="reactions" interactive label="Reactions">
          <button type="button" aria-label="Like, 2 reactions">👍 2</button>
          <button type="button" aria-label="Laugh, 1 reaction">😂 1</button>
        </pl-bubble-reactions>
      </pl-bubble>\`,
    ),
}`,..._.parameters?.docs?.source},description:{story:`Interactive reactions are real buttons, each with its own name.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble variant="tinted" href="https://example.com/report"
          >Open the report</pl-bubble
        >
        <pl-bubble variant="secondary" interactive
          >Regenerate response</pl-bubble
        >\`,
    ),
}`,...v.parameters?.docs?.source},description:{story:`With an href the body is a link; with interactive it is a button.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble variant="ghost">
        <p>Two steps remain:</p>
        <ul>
          <li>Run the build.</li>
          <li>Publish the package.</li>
        </ul>
        <pre><code>bun run build</code></pre>
      </pl-bubble>\`,
    ),
}`,...y.parameters?.docs?.source},description:{story:`Assistant text and code: unframed, full width, the content slotted as rendered markdown.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble-group label="You">
        <pl-bubble align="end">First message</pl-bubble>
        <pl-bubble align="end">Second message</pl-bubble>
        <pl-bubble align="end">Third message</pl-bubble>
      </pl-bubble-group>\`,
    ),
}`,...b.parameters?.docs?.source},description:{story:`A run of messages from one sender: touching corners are tight.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(
      html\`<pl-bubble variant="secondary"
        >Starts at the right edge
        <pl-bubble-reactions slot="reactions" align="start" label="1 heart"
          >❤️ 1</pl-bubble-reactions
        ></pl-bubble
      >\`,
    ),
  globals: { dir: "rtl" },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      column(
        html\`<pl-bubble variant="secondary" align="end"
            >A secondary bubble</pl-bubble
          >
          <pl-bubble variant="outline">An outline bubble</pl-bubble>
          <pl-bubble variant="muted">A muted bubble</pl-bubble>\`,
      ),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...S.parameters?.docs?.source}}}})))()}w();export{m as Alignment,y as Assistant,v as Controls,f as Default,S as Glass,b as Group,_ as InteractiveReactions,h as LongText,d as Playground,g as Reactions,x as Rtl,p as Variants,C as __namedExportsOrder,c as default};