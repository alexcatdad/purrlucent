import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{t as c}from"./avatar-tE_dAI21.js";import{n as l}from"./menu-DO6RM3qu.js";import{t as u}from"./sidebar-Iy7aVElM.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),i(),c(),a(),l(),u(),s(),t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Navigation/Sidebar`,component:`pl-sidebar`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=({collapsed:e=!1,open:t=!1,child:n=!1}={})=>r`
  <pl-sidebar id="sidebar" label="Library" ?collapsed=${e}>
    <pl-sidebar-item id="home" href="#home" ?selected=${!n}
      >Home</pl-sidebar-item
    >
    <pl-sidebar-item id="albums" ?expanded=${t}>Albums</pl-sidebar-item>
    <pl-sidebar-item id="recent" level="2" href="#recent"
      >Recently added</pl-sidebar-item
    >
    <pl-sidebar-item
      id="favorites"
      level="2"
      href="#favorites"
      ?selected=${n}
      >Favorites</pl-sidebar-item
    >
    <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
  </pl-sidebar>
`,m={...o({selectChild:!1},[`pl-change`,`pl-collapse`]),render:({selectChild:e})=>p({child:e,open:e})},h={render:()=>p()},g={render:()=>p({open:!0})},_={render:()=>p({child:!0}),play:async({canvasElement:e})=>{let t=e.querySelector(`#albums`);await d(t?.hasAttribute(`expanded`)).toBe(!0)}},v={render:()=>r`
    <pl-sidebar id="sidebar" label="Library">
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="albums" href="#albums">Albums</pl-sidebar-item>
      <pl-sidebar-item id="recent" level="2" href="#recent"
        >Recently added</pl-sidebar-item
      >
      <pl-sidebar-item id="favorites" level="2" href="#favorites"
        >Favorites</pl-sidebar-item
      >
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
    </pl-sidebar>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(`#albums`);await d(t?.shadowRoot?.querySelector(`a`)).not.toBeNull(),await d(t?.shadowRoot?.querySelector(`.disclosure`)?.ariaExpanded).toBe(`false`)}},y={render:()=>p({collapsed:!0})},b={render:()=>p({open:!0}),globals:{material:`glass`,theme:`dark`,dir:`rtl`}},x={render:()=>p({open:!0}),globals:{contrast:`more`}},S=r`<svg
  slot="icon"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M4 13h4l1.5 3h5l1.5-3h4M5 5h14l2 8v6H3v-6z" />
</svg>`,C=({size:e=`md`,chevron:t=`end`}={})=>r`
  <pl-sidebar id="sidebar" label="Library" size=${e} chevron=${t}>
    <pl-sidebar-section id="library" label="Library">
      <pl-sidebar-item id="inbox" href="#inbox" selected
        >${S}Inbox<span slot="detail">Detail</span></pl-sidebar-item
      >
      <pl-sidebar-item id="today" href="#today"
        >${S}Today<span slot="detail">12</span></pl-sidebar-item
      >
      <pl-sidebar-item id="plain" href="#plain">Plain</pl-sidebar-item>
    </pl-sidebar-section>
    <pl-sidebar-section id="folders" label="Folders">
      <pl-sidebar-item id="work" expanded>${S}Work</pl-sidebar-item>
      <pl-sidebar-item id="reports" level="2" href="#reports"
        >${S}Reports</pl-sidebar-item
      >
      <pl-sidebar-item id="archive" href="#archive"
        >${S}Archive<span slot="detail">3</span></pl-sidebar-item
      >
    </pl-sidebar-section>
  </pl-sidebar>
`,w={render:()=>C(),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`pl-sidebar-section`);await d([...t].map(e=>e.getAttribute(`aria-label`))).toEqual([`Library`,`Folders`]),await d(e.querySelector(`#work`)?.hasAttribute(`expandable`)).toBe(!0),await d(e.querySelector(`#archive`)?.hasAttribute(`expandable`)).toBe(!1)}},T={render:()=>C({chevron:`start`})},E={render:()=>C({size:`lg`})},D={render:()=>C(),globals:{material:`glass`,theme:`dark`,dir:`rtl`}},O={render:()=>r`
    <pl-sidebar id="sidebar" label="Library">
      <span slot="header" id="brand">Acme</span>
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
      <span slot="footer" id="version">Version 1.2.0</span>
    </pl-sidebar>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(`pl-sidebar`)?.shadowRoot?.querySelector(`nav`);await d(t?.contains(e.querySelector(`#brand`))).toBe(!1)}},k={render:()=>r`
    <pl-sidebar id="sidebar" label="Library" collapse-below="900">
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
    </pl-sidebar>
  `},A=()=>document.querySelector(`#sidebar`),j={render:()=>r`
    <pl-sidebar
      id="sidebar"
      label="Library"
      no-toggle
      shortcut="mod+b"
      collapse-below="0"
    >
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
    </pl-sidebar>
    <div>
      <pl-button id="toggle" @click=${()=>A().toggle()}
        >Toggle</pl-button
      >
      <pl-button id="show" @click=${()=>A().show()}>Show</pl-button>
      <pl-button id="hide" @click=${()=>A().hide()}>Hide</pl-button>
    </div>
  `},M={render:()=>r`
    <pl-sidebar id="sidebar" label="Workspace">
      <pl-sidebar-item id="account" action
        ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
        Lovelace<span slot="description">ada@example.com</span></pl-sidebar-item
      >
      <pl-sidebar-item id="inbox" href="#inbox" selected
        >${S}Inbox<span slot="description">3 unread</span></pl-sidebar-item
      >
      <pl-sidebar-item id="big" href="#big" size="lg"
        >${S}Larger</pl-sidebar-item
      >
      <pl-sidebar-item id="new" action>${S}New folder</pl-sidebar-item>
    </pl-sidebar>
  `},N={render:()=>r`
    <pl-sidebar
      id="sidebar"
      label="Library"
      reorderable
      @pl-reorder=${e=>{let{from:t,to:n}=e.detail,r=e.target,i=[...r.parentElement.querySelectorAll(`:scope > pl-sidebar-item`)].filter(e=>e.level===1)[n];t<n?i.after(r):i.before(r)}}
    >
      <pl-sidebar-item id="first" href="#first" selected>First</pl-sidebar-item>
      <pl-sidebar-item id="second" href="#second">Second</pl-sidebar-item>
      <pl-sidebar-item id="third" href="#third">Third</pl-sidebar-item>
    </pl-sidebar>
  `},P={render:N.render,play:async({canvasElement:e,userEvent:t})=>{let n=e.querySelector(`#second`);await n.updateComplete;let r=n.shadowRoot.querySelector(`pl-menu`),i=r.querySelector(`button`);await t.click(i),await r.updateComplete;let a=r.querySelector(`pl-menu-item`);await d(a).toBeVisible(),await t.click(a),await d(n.parentElement?.firstElementChild).toBe(n),await t.click(i),await r.updateComplete,await a.updateComplete,await d(a).toBeVisible(),await d(a).toHaveAttribute(`aria-disabled`,`true`)}},F={render:()=>r`
    <div style="display: flex; gap: var(--pl-space-4)">
      <pl-sidebar id="plain" label="Plain">
        <pl-sidebar-item id="long" href="#long"
          >Compliance Analytics and Regulatory Reporting for Every Region<span
            slot="description"
            >Quarterly filings and audit trails across all business units</span
          ></pl-sidebar-item
        >
        <pl-sidebar-item id="short" href="#short">Home</pl-sidebar-item>
      </pl-sidebar>
      <pl-sidebar id="sortable" label="Sortable" reorderable>
        <pl-sidebar-item id="sortable-long" href="#sortable-long"
          >Compliance Analytics and Regulatory Reporting for Every
          Region</pl-sidebar-item
        >
        <pl-sidebar-item id="sortable-short" href="#sortable-short"
          >Home</pl-sidebar-item
        >
      </pl-sidebar>
    </div>
  `},I=e=>r`
  <div id="app" style="display: flex">
    ${e}
    <main
      id="main"
      style="flex: 1; min-inline-size: calc(var(--pl-spacing) * 64)"
    >
      Content
    </main>
  </div>
`,L={render:()=>I(r`
      <pl-sidebar id="sidebar" label="Library">
        <pl-sidebar-item id="home" href="#home" selected
          >${S}Home</pl-sidebar-item
        >
        <pl-sidebar-item id="settings" href="#settings"
          >${S}Settings</pl-sidebar-item
        >
      </pl-sidebar>
    `)},R={render:()=>I(r`
      <pl-sidebar id="sidebar" label="Library" no-toggle collapsed>
        <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      </pl-sidebar>
    `)},z={render:()=>r`
    <pl-sidebar id="sidebar" label="Workspace" collapse-below="0">
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-menu id="menu" slot="footer" label="Account" placement="top-start">
        <pl-sidebar-item id="account" slot="trigger" action
          ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
          Lovelace</pl-sidebar-item
        >
        <pl-menu-item href="#profile">Profile</pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item detail="English">
          Language
          <pl-menu slot="submenu" label="Language">
            <pl-menu-item type="radio" value="en" checked>English</pl-menu-item>
            <pl-menu-item type="radio" value="sv">Svenska</pl-menu-item>
          </pl-menu>
        </pl-menu-item>
        <pl-menu-item detail="System">
          Theme
          <pl-menu slot="submenu" label="Theme">
            <pl-menu-item type="radio" value="system" checked
              >System</pl-menu-item
            >
            <pl-menu-item type="radio" value="light">Light</pl-menu-item>
            <pl-menu-item type="radio" value="dark">Dark</pl-menu-item>
          </pl-menu>
        </pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item destructive>Sign Out</pl-menu-item>
      </pl-menu>
    </pl-sidebar>
  `},B={render:()=>r`
    <pl-sidebar id="sidebar" label="Workspace" collapse-below="0">
      <pl-menu id="menu" label="Account" placement="end-start">
        <pl-sidebar-item id="account" slot="trigger" action
          ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
          Lovelace</pl-sidebar-item
        >
        <pl-menu-item>Profile</pl-menu-item>
        <pl-menu-item>Sign Out</pl-menu-item>
      </pl-menu>
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
    </pl-sidebar>
  `},V={render:()=>r`
    <pl-sidebar id="sidebar" label="Workspace" collapse-below="0">
      <pl-menu id="menu" label="Account">
        <pl-sidebar-item id="account" slot="trigger" action
          ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
          Lovelace</pl-sidebar-item
        >
        <pl-menu-item>Profile</pl-menu-item>
        <pl-menu-item>Sign Out</pl-menu-item>
      </pl-menu>
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
    </pl-sidebar>
  `},H=[`Playground`,`Default`,`GroupOpen`,`ChildSelected`,`ParentLink`,`Collapsed`,`GlassDarkRtl`,`MoreContrast`,`Sections`,`ChevronStart`,`Large`,`SectionsGlassDarkRtl`,`HeaderFooter`,`CollapseBelow`,`ExternalControl`,`Rows`,`Reorderable`,`ReorderMenu`,`TruncatedLabels`,`BesideContent`,`NoToggleCollapsed`,`AccountMenu`,`MenuBesideSidebar`,`MenuTrigger`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground({ selectChild: false }, ["pl-change", "pl-collapse"]),
  render: ({ selectChild }) =>
    render({ child: selectChild, open: selectChild }),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render: () => render() }`,...h.parameters?.docs?.source},description:{story:`A selected top-level item and a closed group.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render: () => render({ open: true }) }`,...g.parameters?.docs?.source},description:{story:`A group opened to show its level 2 items.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => render({ child: true }),
  play: async ({ canvasElement }) => {
    const albums = canvasElement.querySelector("#albums");
    await expect(albums?.hasAttribute("expanded")).toBe(true);
  },
}`,..._.parameters?.docs?.source},description:{story:`Selection inside a group opens the group.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar id="sidebar" label="Library">
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="albums" href="#albums">Albums</pl-sidebar-item>
      <pl-sidebar-item id="recent" level="2" href="#recent"
        >Recently added</pl-sidebar-item
      >
      <pl-sidebar-item id="favorites" level="2" href="#favorites"
        >Favorites</pl-sidebar-item
      >
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
    </pl-sidebar>
  \`,
  play: async ({ canvasElement }) => {
    const albums = canvasElement.querySelector("#albums");
    await expect(albums?.shadowRoot?.querySelector("a")).not.toBeNull();
    await expect(
      albums?.shadowRoot?.querySelector(".disclosure")?.ariaExpanded,
    ).toBe("false");
  },
}`,...v.parameters?.docs?.source},description:{story:`A parent row with an href is a link that selects, with its own disclosure button.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: () => render({ collapsed: true }) }`,...y.parameters?.docs?.source},description:{story:`The sidebar hidden, leaving only its toggle.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => render({ open: true }),
  globals: { material: "glass", theme: "dark", dir: "rtl" },
}`,...b.parameters?.docs?.source},description:{story:`Glass material, dark theme, right-to-left.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => render({ open: true }),
  globals: { contrast: "more" },
}`,...x.parameters?.docs?.source},description:{story:`Increased contrast.`,...x.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => folders(),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll("pl-sidebar-section");
    await expect(
      [...groups].map((group) => group.getAttribute("aria-label")),
    ).toEqual(["Library", "Folders"]);
    await expect(
      canvasElement.querySelector("#work")?.hasAttribute("expandable"),
    ).toBe(true);
    await expect(
      canvasElement.querySelector("#archive")?.hasAttribute("expandable"),
    ).toBe(false);
  },
}`,...w.parameters?.docs?.source},description:{story:`Sections with headings, a leading icon and trailing detail text.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => folders({ chevron: "start" }),
}`,...T.parameters?.docs?.source},description:{story:`The group chevron before the icon, as in earlier versions.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ render: () => folders({ size: "lg" }) }`,...E.parameters?.docs?.source},description:{story:`Larger rows, headings and icons.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => folders(),
  globals: { material: "glass", theme: "dark", dir: "rtl" },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar id="sidebar" label="Library">
      <span slot="header" id="brand">Acme</span>
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
      <span slot="footer" id="version">Version 1.2.0</span>
    </pl-sidebar>
  \`,
  play: async ({ canvasElement }) => {
    const nav = canvasElement
      .querySelector("pl-sidebar")
      ?.shadowRoot?.querySelector("nav");
    await expect(nav?.contains(canvasElement.querySelector("#brand"))).toBe(
      false,
    );
  },
}`,...O.parameters?.docs?.source},description:{story:`Header and footer slots sit outside the navigation landmark.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar id="sidebar" label="Library" collapse-below="900">
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
    </pl-sidebar>
  \`,
}`,...k.parameters?.docs?.source},description:{story:`The sidebar collapses below its own width, here 900px.`,...k.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar
      id="sidebar"
      label="Library"
      no-toggle
      shortcut="mod+b"
      collapse-below="0"
    >
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-sidebar-item id="settings" href="#settings">Settings</pl-sidebar-item>
    </pl-sidebar>
    <div>
      <pl-button id="toggle" @click=\${() => sidebar().toggle()}
        >Toggle</pl-button
      >
      <pl-button id="show" @click=\${() => sidebar().show()}>Show</pl-button>
      <pl-button id="hide" @click=\${() => sidebar().hide()}>Hide</pl-button>
    </div>
  \`,
}`,...j.parameters?.docs?.source},description:{story:`The built-in toggle is hidden; the app's buttons and the shortcut control the sidebar.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar id="sidebar" label="Workspace">
      <pl-sidebar-item id="account" action
        ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
        Lovelace<span slot="description">ada@example.com</span></pl-sidebar-item
      >
      <pl-sidebar-item id="inbox" href="#inbox" selected
        >\${inbox}Inbox<span slot="description">3 unread</span></pl-sidebar-item
      >
      <pl-sidebar-item id="big" href="#big" size="lg"
        >\${inbox}Larger</pl-sidebar-item
      >
      <pl-sidebar-item id="new" action>\${inbox}New folder</pl-sidebar-item>
    </pl-sidebar>
  \`,
}`,...M.parameters?.docs?.source},description:{story:`Rows of other kinds: an action, a larger item, a description and an avatar.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar
      id="sidebar"
      label="Library"
      reorderable
      @pl-reorder=\${(event: CustomEvent<{ from: number; to: number }>) => {
        const { from, to } = event.detail;
        const item = event.target as PlSidebarItem;
        const peers = [
          ...item.parentElement!.querySelectorAll<PlSidebarItem>(
            ":scope > pl-sidebar-item",
          ),
        ].filter((peer) => peer.level === 1);
        const destination = peers[to]!;
        if (from < to) destination.after(item);
        else destination.before(item);
      }}
    >
      <pl-sidebar-item id="first" href="#first" selected>First</pl-sidebar-item>
      <pl-sidebar-item id="second" href="#second">Second</pl-sidebar-item>
      <pl-sidebar-item id="third" href="#third">Third</pl-sidebar-item>
    </pl-sidebar>
  \`,
}`,...N.parameters?.docs?.source},description:{story:`Press a grip for move commands, drag it, or press Alt with an arrow key on an item.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: Reorderable.render,
  play: async ({ canvasElement, userEvent }) => {
    const second = canvasElement.querySelector<PlSidebarItem>("#second")!;
    await second.updateComplete;
    const menu = second.shadowRoot!.querySelector("pl-menu")!;
    const grip = menu.querySelector<HTMLButtonElement>("button")!;
    await userEvent.click(grip);
    await menu.updateComplete;
    const up = menu.querySelector("pl-menu-item")!;
    await expect(up).toBeVisible();
    await userEvent.click(up);
    await expect(second.parentElement?.firstElementChild).toBe(second);
    await userEvent.click(grip);
    await menu.updateComplete;
    await up.updateComplete;
    await expect(up).toBeVisible();
    await expect(up).toHaveAttribute("aria-disabled", "true");
  },
}`,...P.parameters?.docs?.source},description:{story:`The menu opens from the grip and reflects the item's available moves.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; gap: var(--pl-space-4)">
      <pl-sidebar id="plain" label="Plain">
        <pl-sidebar-item id="long" href="#long"
          >Compliance Analytics and Regulatory Reporting for Every Region<span
            slot="description"
            >Quarterly filings and audit trails across all business units</span
          ></pl-sidebar-item
        >
        <pl-sidebar-item id="short" href="#short">Home</pl-sidebar-item>
      </pl-sidebar>
      <pl-sidebar id="sortable" label="Sortable" reorderable>
        <pl-sidebar-item id="sortable-long" href="#sortable-long"
          >Compliance Analytics and Regulatory Reporting for Every
          Region</pl-sidebar-item
        >
        <pl-sidebar-item id="sortable-short" href="#sortable-short"
          >Home</pl-sidebar-item
        >
      </pl-sidebar>
    </div>
  \`,
}`,...F.parameters?.docs?.source},description:{story:`A label and a description wider than the row end in an ellipsis; the full text shows as a title only then. A reorderable sidebar keeps the same label width while its grip is hidden.`,...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () =>
    withContent(html\`
      <pl-sidebar id="sidebar" label="Library">
        <pl-sidebar-item id="home" href="#home" selected
          >\${inbox}Home</pl-sidebar-item
        >
        <pl-sidebar-item id="settings" href="#settings"
          >\${inbox}Settings</pl-sidebar-item
        >
      </pl-sidebar>
    \`),
}`,...L.parameters?.docs?.source},description:{story:`Beside the page's content. On a narrow screen the sidebar is collapsed from the first frame, so the page never overflows sideways.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () =>
    withContent(html\`
      <pl-sidebar id="sidebar" label="Library" no-toggle collapsed>
        <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      </pl-sidebar>
    \`),
}`,...R.parameters?.docs?.source},description:{story:"Collapsed with `no-toggle`: the sidebar takes no space, not even a strip.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar id="sidebar" label="Workspace" collapse-below="0">
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
      <pl-menu id="menu" slot="footer" label="Account" placement="top-start">
        <pl-sidebar-item id="account" slot="trigger" action
          ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
          Lovelace</pl-sidebar-item
        >
        <pl-menu-item href="#profile">Profile</pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item detail="English">
          Language
          <pl-menu slot="submenu" label="Language">
            <pl-menu-item type="radio" value="en" checked>English</pl-menu-item>
            <pl-menu-item type="radio" value="sv">Svenska</pl-menu-item>
          </pl-menu>
        </pl-menu-item>
        <pl-menu-item detail="System">
          Theme
          <pl-menu slot="submenu" label="Theme">
            <pl-menu-item type="radio" value="system" checked
              >System</pl-menu-item
            >
            <pl-menu-item type="radio" value="light">Light</pl-menu-item>
            <pl-menu-item type="radio" value="dark">Dark</pl-menu-item>
          </pl-menu>
        </pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item destructive>Sign Out</pl-menu-item>
      </pl-menu>
    </pl-sidebar>
  \`,
}`,...z.parameters?.docs?.source},description:{story:"An account row in the footer opens a menu upward. Language and Theme are submenus of radio items, and each parent row shows the current choice as its `detail`.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar id="sidebar" label="Workspace" collapse-below="0">
      <pl-menu id="menu" label="Account" placement="end-start">
        <pl-sidebar-item id="account" slot="trigger" action
          ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
          Lovelace</pl-sidebar-item
        >
        <pl-menu-item>Profile</pl-menu-item>
        <pl-menu-item>Sign Out</pl-menu-item>
      </pl-menu>
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
    </pl-sidebar>
  \`,
}`,...B.parameters?.docs?.source},description:{story:"A menu with a side placement opens past the sidebar's edge when an `action` item triggers it.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-sidebar id="sidebar" label="Workspace" collapse-below="0">
      <pl-menu id="menu" label="Account">
        <pl-sidebar-item id="account" slot="trigger" action
          ><pl-avatar slot="icon" name="Ada Lovelace"></pl-avatar>Ada
          Lovelace</pl-sidebar-item
        >
        <pl-menu-item>Profile</pl-menu-item>
        <pl-menu-item>Sign Out</pl-menu-item>
      </pl-menu>
      <pl-sidebar-item id="home" href="#home" selected>Home</pl-sidebar-item>
    </pl-sidebar>
  \`,
}`,...V.parameters?.docs?.source},description:{story:"An `action` item as the trigger of a `pl-menu`: the button that holds focus carries `aria-haspopup` and `aria-expanded`.",...V.parameters?.docs?.description}}}})))()}U();export{z as AccountMenu,L as BesideContent,T as ChevronStart,_ as ChildSelected,k as CollapseBelow,y as Collapsed,h as Default,j as ExternalControl,b as GlassDarkRtl,g as GroupOpen,O as HeaderFooter,E as Large,B as MenuBesideSidebar,V as MenuTrigger,x as MoreContrast,R as NoToggleCollapsed,v as ParentLink,m as Playground,P as ReorderMenu,N as Reorderable,M as Rows,w as Sections,D as SectionsGlassDarkRtl,F as TruncatedLabels,H as __namedExportsOrder,f as default};