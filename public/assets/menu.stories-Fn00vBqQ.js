import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{n as c}from"./menu-DO6RM3qu.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),i(),a(),c(),s(),t(),{expect:l,userEvent:u}=__STORYBOOK_MODULE_TEST__,d={title:`Menus/Menu`,component:`pl-menu`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},f=e=>r`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d=${e} />
  </svg>`,p=`M9 14l-4 -4l4 -4 M5 10h11a4 4 0 1 1 0 8h-1`,m=`M15 14l4 -4l-4 -4 M19 10h-11a4 4 0 1 0 0 8h1`,h=`M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666`,g=`M4 7l16 0 M10 11l0 6 M14 11l0 6 M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12 M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3`,_=`M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M21 21l-6 -6`,v=`M9 6l11 0 M9 12l11 0 M9 18l11 0`,y=e=>r`<pl-button slot="trigger"
    >${e}<svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6l6 -6" /></svg
  ></pl-button>`,b=e=>r`<div
    style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4);min-block-size:calc(var(--pl-spacing) * 90)"
  >
    ${e}
  </div>`,x=r`
  <pl-menu id="menu" label="Edit">
    ${y(`Edit`)}
    <pl-menu-item detail="⌘Z">${f(p)}Undo</pl-menu-item>
    <pl-menu-item detail="⇧⌘Z">${f(m)}Redo</pl-menu-item>
    <pl-menu-separator></pl-menu-separator>
    <pl-menu-label>Clipboard</pl-menu-label>
    <pl-menu-item detail="⌘C">${f(h)}Copy</pl-menu-item>
    <pl-menu-item detail="⌘V" disabled>${f(h)}Paste</pl-menu-item>
    <pl-menu-separator></pl-menu-separator>
    <pl-menu-item id="delete" destructive>${f(g)}Delete</pl-menu-item>
    <pl-menu-separator></pl-menu-separator>
    <pl-menu-item id="find">
      ${f(_)}Find
      <pl-menu slot="submenu" label="Find">
        <pl-menu-item>${f(_)}<bdi>Find…</bdi></pl-menu-item>
        <pl-menu-item>${f(_)}Find Next</pl-menu-item>
        <pl-menu-item>${f(_)}Find Previous</pl-menu-item>
        <pl-menu-item disabled>${f(h)}Use Selection</pl-menu-item>
      </pl-menu>
    </pl-menu-item>
  </pl-menu>
`,S=r`
  <pl-menu id="menu" label="View">
    ${y(`View`)}
    <pl-menu-item type="checkbox" checked detail="⌘1"
      >${f(v)}as Icons</pl-menu-item
    >
    <pl-menu-item type="checkbox" detail="⌘2"
      >${f(v)}as List</pl-menu-item
    >
    <pl-menu-item type="checkbox" checked disabled
      >${f(v)}Show Path Bar</pl-menu-item
    >
    <pl-menu-separator></pl-menu-separator>
    <pl-menu-label>Sort By</pl-menu-label>
    <pl-menu-item type="radio" checked>Name</pl-menu-item>
    <pl-menu-item type="radio">Date Modified</pl-menu-item>
    <pl-menu-item type="radio">Size</pl-menu-item>
  </pl-menu>
`,C=e=>e.querySelector(`#menu`),w=e=>Promise.all([...document.getAnimations(),...[...e.querySelectorAll(`pl-menu`)].flatMap(e=>e.shadowRoot?.getAnimations()??[])].map(e=>e.finished)),T=async e=>{let t=C(e);return await t.updateComplete,await u.click(t.querySelector(`[slot=trigger]`)),await t.updateComplete,l(t.open).toBe(!0),await w(e),t},E=async e=>{let t=await T(e);t.querySelector(`#find`).focus();let n=getComputedStyle(t).direction===`rtl`;return await u.keyboard(n?`{ArrowLeft}`:`{ArrowRight}`),await u.keyboard(`{ArrowDown}`),await w(e),t},D={...o({triggerLabel:`Edit`,placement:[`bottom-start`,`bottom-end`,`top-start`,`top-end`]},[`pl-select`,`pl-toggle`]),render:({triggerLabel:e,placement:t})=>b(r`<pl-menu label=${e} placement=${t}
        >${y(e)}<pl-menu-item>Undo</pl-menu-item
        ><pl-menu-item>Redo</pl-menu-item></pl-menu
      >`)},O={render:()=>b(x)},k={render:()=>b(x),play:async({canvasElement:e})=>{await T(e)}},A={render:()=>b(S),play:async({canvasElement:e})=>{await T(e)}},j={render:()=>b(x),play:async({canvasElement:e})=>{await E(e)}},M={render:()=>b(x),play:async({canvasElement:e})=>{(await T(e)).querySelector(`#delete`).focus()}},N={render:()=>b(r`
      <pl-menu id="menu" label="Actions">
        ${y(`Actions`)}
        <pl-menu-item disabled>Cut</pl-menu-item>
        <pl-menu-item>Copy</pl-menu-item>
        <pl-menu-item disabled destructive>Delete</pl-menu-item>
      </pl-menu>
    `),play:async({canvasElement:e})=>{await T(e)}},P={render:()=>b(r`
      <div
        id="area"
        tabindex="0"
        aria-label="File area with a context menu"
        style="box-sizing:border-box;color:var(--pl-color-foreground);font:var(--pl-text-sm) var(--pl-font-sans);inline-size:calc(var(--pl-spacing) * 90);block-size:calc(var(--pl-spacing) * 57.5);padding:var(--pl-space-3);border:1px dashed var(--pl-color-muted-foreground);border-radius:var(--pl-radius-control)"
        @contextmenu=${e=>{e.preventDefault(),C(document.body).showAt(e.clientX,e.clientY)}}
      >
        Right-click here
      </div>
      <pl-menu id="menu" label="File actions">
        <pl-menu-item>Open</pl-menu-item>
        <pl-menu-item>Get Info</pl-menu-item>
        <pl-menu-item>Rename</pl-menu-item>
        <pl-menu-item disabled>Compress</pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item>Duplicate</pl-menu-item>
        <pl-menu-item destructive>Move to Trash</pl-menu-item>
      </pl-menu>
    `),play:async({canvasElement:e})=>{let t=C(e);await t.updateComplete;let n=e.querySelector(`#area`).getBoundingClientRect();t.showAt(n.left+n.width/2,n.top+n.height/4),await t.updateComplete,l(t.open).toBe(!0)}},F={render:()=>b(x),globals:{dir:`rtl`},play:async({canvasElement:e})=>{await E(e)}},I={render:()=>b(x),globals:{material:`glass`,theme:`dark`,contrast:`more`},play:async({canvasElement:e})=>{await E(e)}},L=r`
  <pl-menu id="menu" label="Account">
    ${y(`Account`)}
    <div
      slot="header"
      id="header"
      style="display:grid;gap:var(--pl-space-1);padding-block:var(--pl-space-1)"
    >
      <strong>Alex Doe</strong>
      <span style="color:var(--pl-color-muted-foreground)"
        >alex@example.com</span
      >
    </div>
    <pl-menu-separator></pl-menu-separator>
    <pl-menu-item href="#profile">Profile</pl-menu-item>
    <pl-menu-item href="#billing" description="Plans and invoices"
      >Billing</pl-menu-item
    >
    <pl-menu-item href="https://example.com/help" target="_blank" rel="noopener"
      >Help</pl-menu-item
    >
    <pl-menu-item href="#archive" disabled>Archive</pl-menu-item>
    <pl-menu-separator></pl-menu-separator>
    <pl-menu-item destructive>Sign Out</pl-menu-item>
  </pl-menu>
`,R={render:()=>b(L),play:async({canvasElement:e})=>{await T(e)}},z={render:()=>b(r`
      <pl-menu id="menu" label="Sharing">
        ${y(`Sharing`)}
        <pl-menu-item description="Anyone with the link can view"
          >Public</pl-menu-item
        >
        <pl-menu-item>
          Team
          <span slot="description">Only people in your team</span>
        </pl-menu-item>
        <pl-menu-item detail="⌘P" description="Only you">Private</pl-menu-item>
      </pl-menu>
    `),play:async({canvasElement:e})=>{(await T(e)).querySelectorAll(`pl-menu-item`)[1].focus()}},B={render:()=>b(L),play:async({canvasElement:e})=>{await T(e)}},V=e=>r`
  <pl-menu id="menu" label="Edit" placement=${e}>
    ${y(`Edit`)}
    <pl-menu-item>Undo</pl-menu-item>
    <pl-menu-item>Redo</pl-menu-item>
    <pl-menu-item>Copy</pl-menu-item>
  </pl-menu>
`,H={render:()=>r`<div
      style="display:grid;place-items:center;min-block-size:calc(var(--pl-spacing) * 90)"
    >
      ${V(`end`)}
    </div>`,play:async({canvasElement:e})=>{await T(e)}},U=e=>r`<div
    style="display:grid;place-items:center;min-block-size:calc(var(--pl-spacing) * 90)"
  >
    ${V(e)}
  </div>`,W={render:()=>U(`end-start`)},G={render:()=>U(`end-end`)},K={render:()=>b(x),play:async({canvasElement:e})=>{let t=C(e);await t.updateComplete,t.show(),await t.updateComplete,l(t.open).toBe(!0),await w(e)}},q=[`Playground`,`Default`,`Open`,`Checked`,`Submenu`,`Destructive`,`Disabled`,`ContextMenu`,`Rtl`,`Glass`,`Links`,`Description`,`Header`,`PlacementEnd`,`PlacementEndStart`,`PlacementEndEnd`,`FromCode`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      triggerLabel: "Edit",
      placement: ["bottom-start", "bottom-end", "top-start", "top-end"],
    },
    ["pl-select", "pl-toggle"],
  ),
  render: ({ triggerLabel, placement }) =>
    column(
      html\`<pl-menu label=\${triggerLabel} placement=\${placement}
        >\${pullDown(triggerLabel)}<pl-menu-item>Undo</pl-menu-item
        ><pl-menu-item>Redo</pl-menu-item></pl-menu
      >\`,
    ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ render: () => column(edit) }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => column(edit),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => column(view),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => column(edit),
  play: async ({ canvasElement }) => {
    await openSubmenu(canvasElement);
  },
}`,...j.parameters?.docs?.source},description:{story:`The submenu opens beside its row, with its second item highlighted.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => column(edit),
  play: async ({ canvasElement }) => {
    const el = await openMenu(canvasElement);
    el.querySelector<PlMenuItem>("#delete")!.focus();
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`
      <pl-menu id="menu" label="Actions">
        \${pullDown("Actions")}
        <pl-menu-item disabled>Cut</pl-menu-item>
        <pl-menu-item>Copy</pl-menu-item>
        <pl-menu-item disabled destructive>Delete</pl-menu-item>
      </pl-menu>
    \`),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`
      <div
        id="area"
        tabindex="0"
        aria-label="File area with a context menu"
        style="box-sizing:border-box;color:var(--pl-color-foreground);font:var(--pl-text-sm) var(--pl-font-sans);inline-size:calc(var(--pl-spacing) * 90);block-size:calc(var(--pl-spacing) * 57.5);padding:var(--pl-space-3);border:1px dashed var(--pl-color-muted-foreground);border-radius:var(--pl-radius-control)"
        @contextmenu=\${(event: MouseEvent) => {
          event.preventDefault();
          menuOf(document.body).showAt(event.clientX, event.clientY);
        }}
      >
        Right-click here
      </div>
      <pl-menu id="menu" label="File actions">
        <pl-menu-item>Open</pl-menu-item>
        <pl-menu-item>Get Info</pl-menu-item>
        <pl-menu-item>Rename</pl-menu-item>
        <pl-menu-item disabled>Compress</pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item>Duplicate</pl-menu-item>
        <pl-menu-item destructive>Move to Trash</pl-menu-item>
      </pl-menu>
    \`),
  play: async ({ canvasElement }) => {
    const el = menuOf(canvasElement);
    await el.updateComplete;
    const area = canvasElement.querySelector("#area")!.getBoundingClientRect();
    el.showAt(area.left + area.width / 2, area.top + area.height / 4);
    await el.updateComplete;
    expect(el.open).toBe(true);
  },
}`,...P.parameters?.docs?.source},description:{story:`A menu without a trigger, placed at the pointer.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => column(edit),
  globals: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    await openSubmenu(canvasElement);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => column(edit),
  globals: { material: "glass", theme: "dark", contrast: "more" },
  play: async ({ canvasElement }) => {
    await openSubmenu(canvasElement);
  },
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => column(account),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...R.parameters?.docs?.source},description:{story:"Items with `href` are real links: open in a new tab, copy link and middle-click work.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () =>
    column(html\`
      <pl-menu id="menu" label="Sharing">
        \${pullDown("Sharing")}
        <pl-menu-item description="Anyone with the link can view"
          >Public</pl-menu-item
        >
        <pl-menu-item>
          Team
          <span slot="description">Only people in your team</span>
        </pl-menu-item>
        <pl-menu-item detail="⌘P" description="Only you">Private</pl-menu-item>
      </pl-menu>
    \`),
  play: async ({ canvasElement }) => {
    const el = await openMenu(canvasElement);
    el.querySelectorAll<PlMenuItem>("pl-menu-item")[1]!.focus();
  },
}`,...z.parameters?.docs?.source},description:{story:"The `description` slot or attribute adds a second, muted line.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => column(account),
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...B.parameters?.docs?.source},description:{story:"The `header` slot holds non-interactive content above the items.",...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      style="display:grid;place-items:center;min-block-size:calc(var(--pl-spacing) * 90)"
    >
      \${placed("end")}
    </div>\`,
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement);
  },
}`,...H.parameters?.docs?.source},description:{story:"`placement` picks the side and edge the menu opens from, like `pl-popover`.",...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => centred("end-start"),
}`,...W.parameters?.docs?.source},description:{story:"`end-start` opens beside the trigger with the menu's top level with the trigger's.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => centred("end-end"),
}`,...G.parameters?.docs?.source},description:{story:"`end-end` opens beside the trigger with the menu's bottom level with the trigger's. `start-start` and `start-end` do the same on the other side.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => column(edit),
  play: async ({ canvasElement }) => {
    const el = menuOf(canvasElement);
    await el.updateComplete;
    el.show();
    await el.updateComplete;
    expect(el.open).toBe(true);
    await settled(canvasElement);
  },
}`,...K.parameters?.docs?.source},description:{story:"A menu opened from code with `show()` focuses its first item.",...K.parameters?.docs?.description}}}})))()}J();export{A as Checked,P as ContextMenu,O as Default,z as Description,M as Destructive,N as Disabled,K as FromCode,I as Glass,B as Header,R as Links,k as Open,H as PlacementEnd,G as PlacementEndEnd,W as PlacementEndStart,D as Playground,F as Rtl,j as Submenu,q as __namedExportsOrder,d as default};