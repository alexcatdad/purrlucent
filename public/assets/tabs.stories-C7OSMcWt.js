import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./playground-Dyv60RE3.js";import{n as s,t as c}from"./isolate-Dw2Yrcnw.js";import{t as l}from"./tabs-CPcFZTzu.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),i(),c(),l(),o(),t(),{expect:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Navigation/Tabs`,component:`pl-tabs`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=(e,t=`horizontal`)=>r`
  <pl-tabs id="control" label="Account" orientation=${t}>
    <pl-tab value="profile">Profile</pl-tab>
    <pl-tab value="security">Security</pl-tab>
    <pl-tab value="billing">Billing</pl-tab>
    <pl-tab-panel value="profile"
      >${s(e,`Your name and photo.`)}</pl-tab-panel
    >
    <pl-tab-panel value="security"
      >${s(e,`Password and sign-in.`)}</pl-tab-panel
    >
    <pl-tab-panel value="billing"
      >${s(e,`Plan and invoices.`)}</pl-tab-panel
    >
  </pl-tabs>
`,m=()=>p(!1),h=()=>p(!0),g=async e=>{let t=e.querySelector(`#control`);return await t.updateComplete,t},_={...a({orientation:[`horizontal`,`vertical`]},[`pl-change`]),render:({orientation:e})=>p(!1,e)},v={render:m},y={render:()=>r`
    <pl-tabs id="control" label="Account" value="billing">
      <pl-tab value="profile">Profile</pl-tab>
      <pl-tab value="security">Security</pl-tab>
      <pl-tab value="billing">Billing</pl-tab>
      <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
      <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
      <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
    </pl-tabs>
  `},b={render:()=>r`
    <pl-tabs id="control" label="Account" orientation="vertical">
      <pl-tab value="profile">Profile</pl-tab>
      <pl-tab value="security">Security</pl-tab>
      <pl-tab value="billing">Billing</pl-tab>
      <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
      <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
      <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
    </pl-tabs>
  `},x={render:()=>r`
    <pl-tabs id="control" label="Account">
      <pl-tab value="profile">Profile</pl-tab>
      <pl-tab value="security" disabled>Security</pl-tab>
      <pl-tab value="billing">Billing</pl-tab>
      <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
      <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
      <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
    </pl-tabs>
  `},S={render:()=>r`
    <div style="inline-size:16rem">
      <pl-tabs id="control" label="Account" hide-scrollbar>
        <pl-tab value="profile">Profile</pl-tab>
        <pl-tab value="security">Security</pl-tab>
        <pl-tab value="billing">Billing</pl-tab>
        <pl-tab value="notifications">Notifications</pl-tab>
        <pl-tab value="integrations">Integrations</pl-tab>
        <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
        <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
        <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
        <pl-tab-panel value="notifications">Email and push.</pl-tab-panel>
        <pl-tab-panel value="integrations">Connected apps.</pl-tab-panel>
      </pl-tabs>
    </div>
  `},C={render:()=>r`
    <pl-tabs id="control" label="Order" stable-height>
      <pl-tab value="request">Request</pl-tab>
      <pl-tab value="history">History</pl-tab>
      <pl-tab-panel value="request" id="request">
        <p>Item: Oak desk.</p>
        <p>Quantity: 2.</p>
        <p>Delivery: Thursday.</p>
        <p>Note: Leave at reception.</p>
      </pl-tab-panel>
      <pl-tab-panel value="history" id="history">
        <a href="#placed">Placed on Monday.</a>
      </pl-tab-panel>
    </pl-tabs>
    <p id="after">After the tabs.</p>
  `},w=(e=``)=>r`
  <div style=${e?`inline-size:${e}`:``}>
    <pl-tabs id="control" label="Contract" variant="segmented" stable-height>
      ${[`Overview`,`Parties`,`Terms`,`Pricing`,`Documents`,`Signatures`,`History`,`Notes`].map(e=>r`
          <pl-tab value=${e.toLowerCase()}>${e}</pl-tab>
          <pl-tab-panel value=${e.toLowerCase()}
            >${e} of the contract.</pl-tab-panel
          >
        `)}
    </pl-tabs>
  </div>
`,T={render:()=>w()},E={render:()=>w(`16rem`)},D={render:()=>w(),globals:{material:`glass`}},O={render:m,globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},k={render:m,globals:{theme:`light`}},A={render:m,globals:{theme:`dark`}},j={render:m,globals:{contrast:`more`}},M={render:h,globals:{dir:`rtl`}},N={render:m,play:async({canvasElement:e})=>{let t=await g(e);u(t.value).toBe(`profile`),await d.tab(),await d.keyboard(`{ArrowRight}`),await t.updateComplete,u(t.value).toBe(`security`),u(t.querySelector(`[value=security]`)).toHaveFocus()}},P={render:h,globals:{dir:`rtl`},play:async({canvasElement:e})=>{let t=await g(e);await d.tab(),await d.keyboard(`{ArrowLeft}`),await t.updateComplete,u(t.value).toBe(`security`)}},F=[`Playground`,`Default`,`Preselected`,`Vertical`,`DisabledTab`,`HideScrollbar`,`StableHeight`,`Segmented`,`SegmentedOverflow`,`SegmentedGlass`,`Glass`,`Light`,`Dark`,`MoreContrast`,`Rtl`,`Keyboard`,`KeyboardRtl`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...playground({ orientation: ["horizontal", "vertical"] }, ["pl-change"]),
  render: ({ orientation }) => tabs(false, orientation),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ render }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-tabs id="control" label="Account" value="billing">
      <pl-tab value="profile">Profile</pl-tab>
      <pl-tab value="security">Security</pl-tab>
      <pl-tab value="billing">Billing</pl-tab>
      <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
      <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
      <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
    </pl-tabs>
  \`,
}`,...y.parameters?.docs?.source},description:{story:"`value` selects the tab and shows its panel.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-tabs id="control" label="Account" orientation="vertical">
      <pl-tab value="profile">Profile</pl-tab>
      <pl-tab value="security">Security</pl-tab>
      <pl-tab value="billing">Billing</pl-tab>
      <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
      <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
      <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
    </pl-tabs>
  \`,
}`,...b.parameters?.docs?.source},description:{story:`Vertical tabs use Up and Down.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-tabs id="control" label="Account">
      <pl-tab value="profile">Profile</pl-tab>
      <pl-tab value="security" disabled>Security</pl-tab>
      <pl-tab value="billing">Billing</pl-tab>
      <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
      <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
      <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
    </pl-tabs>
  \`,
}`,...x.parameters?.docs?.source},description:{story:`An unavailable tab takes no focus and cannot be selected.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="inline-size:16rem">
      <pl-tabs id="control" label="Account" hide-scrollbar>
        <pl-tab value="profile">Profile</pl-tab>
        <pl-tab value="security">Security</pl-tab>
        <pl-tab value="billing">Billing</pl-tab>
        <pl-tab value="notifications">Notifications</pl-tab>
        <pl-tab value="integrations">Integrations</pl-tab>
        <pl-tab-panel value="profile">Your name and photo.</pl-tab-panel>
        <pl-tab-panel value="security">Password and sign-in.</pl-tab-panel>
        <pl-tab-panel value="billing">Plan and invoices.</pl-tab-panel>
        <pl-tab-panel value="notifications">Email and push.</pl-tab-panel>
        <pl-tab-panel value="integrations">Connected apps.</pl-tab-panel>
      </pl-tabs>
    </div>
  \`,
}`,...S.parameters?.docs?.source},description:{story:"`hide-scrollbar` hides the scrollbar of a tab list that overflows; it still scrolls.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-tabs id="control" label="Order" stable-height>
      <pl-tab value="request">Request</pl-tab>
      <pl-tab value="history">History</pl-tab>
      <pl-tab-panel value="request" id="request">
        <p>Item: Oak desk.</p>
        <p>Quantity: 2.</p>
        <p>Delivery: Thursday.</p>
        <p>Note: Leave at reception.</p>
      </pl-tab-panel>
      <pl-tab-panel value="history" id="history">
        <a href="#placed">Placed on Monday.</a>
      </pl-tab-panel>
    </pl-tabs>
    <p id="after">After the tabs.</p>
  \`,
}`,...C.parameters?.docs?.source},description:{story:"`stable-height` keeps the panel area at the tallest panel, so what follows does not move.",...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ render: () => segmented() }`,...T.parameters?.docs?.source},description:{story:'`variant="segmented"`: a capsule as wide as its tabs, with the selected tab a raised pill.',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => segmented("16rem"),
}`,...E.parameters?.docs?.source},description:{story:`A segmented list wider than its room scrolls sideways and fades the edge with more tabs.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => segmented(),
  globals: { material: "glass" },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render,
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "light" } }`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ render, globals: { contrast: "more" } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ render: renderRtl, globals: { dir: "rtl" } }`,...M.parameters?.docs?.source},description:{story:`Under right-to-left the tabs mirror.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    expect(el.value).toBe("profile");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await el.updateComplete;
    expect(el.value).toBe("security");
    expect(el.querySelector("[value=security]")).toHaveFocus();
  },
}`,...N.parameters?.docs?.source},description:{story:`Tab enters on the selected tab, and ArrowRight selects the next.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: renderRtl,
  globals: { dir: "rtl" },
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowLeft}");
    await el.updateComplete;
    expect(el.value).toBe("security");
  },
}`,...P.parameters?.docs?.source},description:{story:`Under right-to-left, the arrow keys follow the visual direction.`,...P.parameters?.docs?.description}}}})))()}I();export{A as Dark,v as Default,x as DisabledTab,O as Glass,S as HideScrollbar,N as Keyboard,P as KeyboardRtl,k as Light,j as MoreContrast,_ as Playground,y as Preselected,M as Rtl,T as Segmented,D as SegmentedGlass,E as SegmentedOverflow,C as StableHeight,b as Vertical,F as __namedExportsOrder,f as default};