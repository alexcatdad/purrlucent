import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{i as r,n as i}from"./iframe-Cod5QeOj.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./under-glass-omdZExaG.js";import{n as c,t as l}from"./playground-Dyv60RE3.js";import{t as u}from"./attachment-wRe7Rp0t.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{i(),n(),a(),u(),s(),l(),d={title:`Cards & Lists/Attachment`,component:`pl-attachment`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f=e=>t`<div style="max-inline-size:28rem">${e}</div>`,p=e=>t`<div
    style="display:flex;flex-direction:column;gap:0.75rem;max-inline-size:28rem"
  >
    ${e}
  </div>`,m=t`<svg slot="media" viewBox="0 0 24 24" aria-hidden="true">
  <g
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
  >
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path
      d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2"
    />
  </g>
</svg>`,h=(e=``)=>t`<img
    slot="media"
    alt=${e}
    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%2388b'/%3E%3Ccircle cx='2' cy='1.5' r='1' fill='%23cce'/%3E%3C/svg%3E"
  />`,g=e=>t`<pl-button slot="actions" icon aria-label="Remove ${e}"
    ><svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      /></svg
  ></pl-button>`,_={...c({filename:`Quarterly report.pdf`,size:[`default`,`sm`,`xs`],clickable:!1},[`pl-press`]),render:({filename:e,size:n,clickable:r})=>f(t`<pl-attachment size=${n} ?clickable=${r}
        >${m}<span slot="title">${e}</span
        ><span slot="description">PDF, 2.4 MB</span></pl-attachment
      >`)},v={render:()=>f(t`<pl-attachment pl-texture=${r()}>
        ${m}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        ${g(`Quarterly report.pdf`)}
      </pl-attachment>`)},y={render:()=>f(t`<pl-attachment media="image">
        ${h()}
        <span slot="title">Sketch.png</span>
        <span slot="description">PNG, 640 KB</span>
      </pl-attachment>`)},b={render:()=>f(t`<pl-attachment><span slot="title">notes.txt</span></pl-attachment>`)},x={render:()=>p(t`<pl-attachment id="state-idle" state="idle">
          ${m}
          <span slot="title">idle.pdf</span>
          <span slot="description">Waiting</span>
        </pl-attachment>
        <pl-attachment id="state-uploading" state="uploading">
          ${m}
          <span slot="title">uploading.pdf</span>
          <span slot="description">Uploading, 40%</span>
        </pl-attachment>
        <pl-attachment id="state-processing" state="processing">
          ${m}
          <span slot="title">processing.pdf</span>
          <span slot="description">Reading the file</span>
        </pl-attachment>
        <pl-attachment
          pl-texture=${r()}
          id="state-error"
          state="error"
        >
          ${m}
          <span slot="title">error.pdf</span>
          <span slot="description">File is too large. The limit is 10 MB.</span>
          ${g(`error.pdf`)}
        </pl-attachment>
        <pl-attachment id="state-done" state="done">
          ${m}
          <span slot="title">done.pdf</span>
          <span slot="description">PDF, 2.4 MB</span>
        </pl-attachment>`)},S={render:()=>f(t`<pl-attachment pl-texture=${r()} state="uploading">
        ${m}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">Uploading, 40%</span>
        ${g(`Quarterly report.pdf`)}
      </pl-attachment>`)},C={render:()=>f(t`<pl-attachment pl-texture=${r()} state="error">
        ${m}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">File is too large. The limit is 10 MB.</span>
        ${g(`Quarterly report.pdf`)}
      </pl-attachment>`)},w={render:()=>p(t`${[`default`,`sm`,`xs`].map(e=>t`<pl-attachment id=${`size-${e}`} size=${e}>
            ${m}
            <span slot="title">Quarterly report.pdf</span>
            <span slot="description">PDF, 2.4 MB</span>
          </pl-attachment>`)}`)},T={render:()=>t`<div style="max-inline-size:14rem">
      <pl-attachment
        pl-texture=${r()}
        orientation="vertical"
        media="image"
      >
        ${h()}
        <span slot="title">Sketch.png</span>
        <span slot="description">PNG, 640 KB</span>
        ${g(`Sketch.png`)}
      </pl-attachment>
    </div>`},E={render:()=>f(t`<pl-attachment pl-texture=${r()} href="#report">
        ${m}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        ${g(`Quarterly report.pdf`)}
      </pl-attachment>`)},D={render:()=>f(t`<pl-attachment
        pl-texture=${r()}
        id="clickable"
        clickable
      >
        ${m}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        ${g(`Quarterly report.pdf`)}
      </pl-attachment>`)},O={render:()=>f(t`<pl-attachment size="xs" href="#report">
        ${m}
        <span slot="title">Quarterly report.pdf</span>
      </pl-attachment>`)},k={render:()=>f(t`<pl-attachment pl-texture=${r()} href="#long">
        ${m}
        <span slot="title"
          >A file name that is long enough that it has to wrap onto a second
          line</span
        >
        <span slot="description"
          >A description that is also long enough to wrap, with a veryveryvery
          longwordthatmustbreak inside it</span
        >
        ${g(`long file`)}
      </pl-attachment>`)},A=[`Report.pdf`,`Budget.xlsx`,`Notes.txt`,`Slides.key`,`Photo.png`],j={render:()=>t`<div style="max-inline-size:28rem">
      <pl-attachment-group label="Attachments">
        ${A.map(e=>t`<pl-attachment href=${`#${e}`}>
              ${m}
              <span slot="title">${e}</span>
              <span slot="description">Shared today</span>
            </pl-attachment>`)}
      </pl-attachment-group>
    </div>`},M=()=>t`<div style="max-inline-size:28rem">
    <pl-attachment-group label="Attached files">
      ${A.map(e=>t`<pl-attachment>
            ${m}
            <span slot="title">${e}</span>
            <span slot="description">Shared today</span>
          </pl-attachment>`)}
    </pl-attachment-group>
  </div>`,N={render:M},P={render:()=>t`<div style="max-inline-size:40rem">
      <pl-attachment-group label="Attached files">
        <pl-attachment>
          ${m}
          <span slot="title">Report.pdf</span>
        </pl-attachment>
      </pl-attachment-group>
    </div>`},F={render:()=>f(t`<pl-attachment pl-texture=${r()} href="#report">
        ${m}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        ${g(`Quarterly report.pdf`)}
      </pl-attachment>`),globals:{dir:`rtl`}},I={render:M,globals:{dir:`rtl`}},L={render:()=>o(f(t`<pl-attachment href="#report">
          ${m}
          <span slot="title">Quarterly report.pdf</span>
          <span slot="description">PDF, 2.4 MB</span>
        </pl-attachment>`)),globals:{material:`glass`,theme:`dark`,contrast:`more`}},R=[`Playground`,`Default`,`Image`,`TitleOnly`,`States`,`Uploading`,`ErrorState`,`Sizes`,`Vertical`,`Link`,`Clickable`,`CompactLink`,`LongText`,`Group`,`GroupPresentational`,`GroupFew`,`Rtl`,`GroupRtl`,`Glass`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      filename: "Quarterly report.pdf",
      size: ["default", "sm", "xs"],
      clickable: false,
    },
    ["pl-press"],
  ),
  render: ({ filename, size, clickable }) =>
    box(
      html\`<pl-attachment size=\${size} ?clickable=\${clickable}
        >\${doc}<span slot="title">\${filename}</span
        ><span slot="description">PDF, 2.4 MB</span></pl-attachment
      >\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment pl-texture=\${previewTexture()}>
        \${doc}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        \${remove("Quarterly report.pdf")}
      </pl-attachment>\`,
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment media="image">
        \${picture()}
        <span slot="title">Sketch.png</span>
        <span slot="description">PNG, 640 KB</span>
      </pl-attachment>\`,
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment><span slot="title">notes.txt</span></pl-attachment>\`,
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    stack(
      html\`<pl-attachment id="state-idle" state="idle">
          \${doc}
          <span slot="title">idle.pdf</span>
          <span slot="description">Waiting</span>
        </pl-attachment>
        <pl-attachment id="state-uploading" state="uploading">
          \${doc}
          <span slot="title">uploading.pdf</span>
          <span slot="description">Uploading, 40%</span>
        </pl-attachment>
        <pl-attachment id="state-processing" state="processing">
          \${doc}
          <span slot="title">processing.pdf</span>
          <span slot="description">Reading the file</span>
        </pl-attachment>
        <pl-attachment
          pl-texture=\${previewTexture()}
          id="state-error"
          state="error"
        >
          \${doc}
          <span slot="title">error.pdf</span>
          <span slot="description">File is too large. The limit is 10 MB.</span>
          \${remove("error.pdf")}
        </pl-attachment>
        <pl-attachment id="state-done" state="done">
          \${doc}
          <span slot="title">done.pdf</span>
          <span slot="description">PDF, 2.4 MB</span>
        </pl-attachment>\`,
    ),
}`,...x.parameters?.docs?.source},description:{story:`Uploading and processing shimmer the title; error uses the destructive colors with the reason in the description.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment pl-texture=\${previewTexture()} state="uploading">
        \${doc}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">Uploading, 40%</span>
        \${remove("Quarterly report.pdf")}
      </pl-attachment>\`,
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment pl-texture=\${previewTexture()} state="error">
        \${doc}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">File is too large. The limit is 10 MB.</span>
        \${remove("Quarterly report.pdf")}
      </pl-attachment>\`,
    ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    stack(
      html\`\${(["default", "sm", "xs"] as const).map(
        (size) =>
          html\`<pl-attachment id=\${\`size-\${size}\`} size=\${size}>
            \${doc}
            <span slot="title">Quarterly report.pdf</span>
            <span slot="description">PDF, 2.4 MB</span>
          </pl-attachment>\`,
      )}\`,
    ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style="max-inline-size:14rem">
      <pl-attachment
        pl-texture=\${previewTexture()}
        orientation="vertical"
        media="image"
      >
        \${picture()}
        <span slot="title">Sketch.png</span>
        <span slot="description">PNG, 640 KB</span>
        \${remove("Sketch.png")}
      </pl-attachment>
    </div>\`,
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment pl-texture=\${previewTexture()} href="#report">
        \${doc}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        \${remove("Quarterly report.pdf")}
      </pl-attachment>\`,
    ),
}`,...E.parameters?.docs?.source},description:{story:`The whole card is one link; the button stays separate.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment
        pl-texture=\${previewTexture()}
        id="clickable"
        clickable
      >
        \${doc}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        \${remove("Quarterly report.pdf")}
      </pl-attachment>\`,
    ),
}`,...D.parameters?.docs?.source},description:{story:`The whole card is one button that fires pl-press.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment size="xs" href="#report">
        \${doc}
        <span slot="title">Quarterly report.pdf</span>
      </pl-attachment>\`,
    ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment pl-texture=\${previewTexture()} href="#long">
        \${doc}
        <span slot="title"
          >A file name that is long enough that it has to wrap onto a second
          line</span
        >
        <span slot="description"
          >A description that is also long enough to wrap, with a veryveryvery
          longwordthatmustbreak inside it</span
        >
        \${remove("long file")}
      </pl-attachment>\`,
    ),
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style="max-inline-size:28rem">
      <pl-attachment-group label="Attachments">
        \${files.map(
          (name) =>
            html\`<pl-attachment href=\${\`#\${name}\`}>
              \${doc}
              <span slot="title">\${name}</span>
              <span slot="description">Shared today</span>
            </pl-attachment>\`,
        )}
      </pl-attachment-group>
    </div>\`,
}`,...j.parameters?.docs?.source},description:{story:`A scrolling, snapping row of linked cards.`,...j.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ render: presentational }`,...N.parameters?.docs?.source},description:{story:`Nothing inside takes focus, so the group is the tab stop that scrolls.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div style="max-inline-size:40rem">
      <pl-attachment-group label="Attached files">
        <pl-attachment>
          \${doc}
          <span slot="title">Report.pdf</span>
        </pl-attachment>
      </pl-attachment-group>
    </div>\`,
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () =>
    box(
      html\`<pl-attachment pl-texture=\${previewTexture()} href="#report">
        \${doc}
        <span slot="title">Quarterly report.pdf</span>
        <span slot="description">PDF, 2.4 MB</span>
        \${remove("Quarterly report.pdf")}
      </pl-attachment>\`,
    ),
  globals: { dir: "rtl" },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: presentational,
  globals: { dir: "rtl" },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      box(
        html\`<pl-attachment href="#report">
          \${doc}
          <span slot="title">Quarterly report.pdf</span>
          <span slot="description">PDF, 2.4 MB</span>
        </pl-attachment>\`,
      ),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...L.parameters?.docs?.source}}}})))()}z();export{D as Clickable,O as CompactLink,v as Default,C as ErrorState,L as Glass,j as Group,P as GroupFew,N as GroupPresentational,I as GroupRtl,y as Image,E as Link,k as LongText,_ as Playground,F as Rtl,w as Sizes,x as States,b as TitleOnly,S as Uploading,T as Vertical,R as __namedExportsOrder,d as default};