import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{t as c}from"./input-DAPhrMlt.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),i(),c(),a(),s(),t(),{expect:l,userEvent:u,waitFor:d}=__STORYBOOK_MODULE_TEST__,f={title:`Actions/Button`,component:`pl-button`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=e=>r`<div
    style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,m=[`secondary`,`primary`,`tinted`,`ghost`],h=[`sm`,`md`,`lg`,`xl`],g=e=>({secondary:`Duplicate`,primary:`Save`,tinted:`Share`,ghost:`Cancel`})[e],_=r`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  aria-hidden="true"
>
  <path d="M12 5v14M5 12h14" />
</svg>`,v=e=>{let t=document.getElementById(e),n={count:0};return t.addEventListener(`pl-press`,()=>n.count++),{button:t,presses:n}},y={...o({label:`Save`,variant:[`secondary`,`primary`,`tinted`,`ghost`],size:[`md`,`sm`,`lg`,`xl`],disabled:!1},[`pl-press`]),render:({label:e,variant:t,size:n,disabled:i})=>r`<pl-button variant=${t} size=${n} ?disabled=${i}
      >${e}</pl-button
    >`},b={render:()=>r`<pl-button id="button">Save</pl-button>`,play:async()=>{let{button:e,presses:t}=v(`button`);l(e.getAttribute(`role`)).toBe(`button`),l(e.tabIndex).toBe(0),e.focus(),await u.keyboard(`{Enter}`),l(t.count).toBe(1),await u.keyboard(` `),l(t.count).toBe(2),await u.click(e),l(t.count).toBe(3)}},x={render:()=>p(m.map(e=>r`<pl-button variant=${e}>${g(e)}</pl-button>`))},S={render:()=>p([...h.map(e=>r`<pl-button size=${e}>${_}Add item</pl-button>`),...h.map(e=>r`<pl-button size=${e} icon aria-label="Add"
            >${_}</pl-button
          >`)])},C={render:()=>p(m.map(e=>r`<pl-button
            id=${`destructive-${e}`}
            variant=${e}
            destructive
            >Delete</pl-button
          >`)),play:()=>{let e=e=>getComputedStyle(document.getElementById(e),`::before`).backgroundColor;l(e(`destructive-primary`)).toBe(e(`destructive-tinted`))}},w={render:()=>p(m.map(e=>r`<pl-button
            id=${`disabled-${e}`}
            variant=${e}
            disabled
            >${g(e)}</pl-button
          >`)),play:async()=>{let{button:e,presses:t}=v(`disabled-secondary`);l(e.getAttribute(`aria-disabled`)).toBe(`true`),l(e.tabIndex).toBe(-1),e.focus(),await u.keyboard(`{Enter}`),await u.keyboard(` `),await d(()=>l(t.count).toBe(0))}},T={render:()=>p([r`<pl-button id="busy" variant="primary" busy>Saving</pl-button>`,r`<pl-button id="busy-icon" icon busy aria-label="Add"
        >${_}</pl-button
      >`]),play:async()=>{let{button:e,presses:t}=v(`busy`);await e.updateComplete,l(e.getAttribute(`aria-busy`)).toBe(`true`),e.focus(),l(document.activeElement).toBe(e),await u.keyboard(`{Enter}`),await u.keyboard(` `),await d(()=>l(t.count).toBe(0))}},E={render:()=>p([r`<pl-button id="link" href="#contracts" variant="primary"
        >Open in Contracts</pl-button
      >`,r`<pl-button id="link-ghost" href="#list" variant="ghost"
        >Back to list</pl-button
      >`,r`<pl-button id="link-icon" href="#new" icon aria-label="New contract"
        >${_}</pl-button
      >`,r`<pl-button
        id="link-new-tab"
        href="#report"
        target="_blank"
        rel="noopener"
        >Open report</pl-button
      >`,r`<pl-button id="link-disabled" href="#archive" disabled
        >Archive</pl-button
      >`])},D={render:()=>r`
    <form
      id="form"
      style="display:flex;gap:var(--pl-space-2);padding:var(--pl-space-4)"
    >
      <input name="title" aria-label="Title" value="Draft" />
      <pl-button type="reset">Reset</pl-button>
      <pl-button type="submit" variant="primary">Save</pl-button>
    </form>
  `},O={render:()=>p([r`<pl-button id="small" size="sm">Previous</pl-button>`,r`<pl-button id="small-primary" size="sm" variant="primary"
        >${_}Add</pl-button
      >`,r`<pl-button id="small-ghost" size="sm" variant="ghost"
        >Clear</pl-button
      >`,r`<pl-button id="small-icon" size="sm" icon aria-label="Add row"
        >${_}</pl-button
      >`,r`<pl-button id="small-link" size="sm" href="#next">Next</pl-button>`])},k={render:()=>r`
    <form
      id="signup"
      style="display:flex;flex-wrap:wrap;gap:var(--pl-space-2);padding:var(--pl-space-4)"
    >
      <input name="first" aria-label="First name" />
      <input name="last" aria-label="Last name" />
      <pl-input name="email" label="Email"></pl-input>
      <pl-button type="submit" name="intent" value="save" variant="primary"
        >Save</pl-button
      >
    </form>
    <div style="padding:var(--pl-space-4)">
      <pl-button type="submit" form="signup" name="intent" value="draft"
        >Save as draft</pl-button
      >
    </div>
  `},A={render:()=>p(m.map(e=>r`<pl-button variant=${e}>${g(e)}</pl-button>`)),globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`rtl`}},j=[`Playground`,`Default`,`Variants`,`Sizes`,`Destructive`,`Disabled`,`Busy`,`Links`,`InForm`,`Small`,`SubmitForm`,`Glass`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      label: "Save",
      variant: ["secondary", "primary", "tinted", "ghost"],
      size: ["md", "sm", "lg", "xl"],
      disabled: false,
    },
    ["pl-press"],
  ),
  render: ({ label, variant, size, disabled }) =>
    html\`<pl-button variant=\${variant} size=\${size} ?disabled=\${disabled}
      >\${label}</pl-button
    >\`,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => html\`<pl-button id="button">Save</pl-button>\`,
  play: async () => {
    const { button, presses } = countPresses("button");
    expect(button.getAttribute("role")).toBe("button");
    expect(button.tabIndex).toBe(0);
    button.focus();
    await userEvent.keyboard("{Enter}");
    expect(presses.count).toBe(1);
    await userEvent.keyboard(" ");
    expect(presses.count).toBe(2);
    await userEvent.click(button);
    expect(presses.count).toBe(3);
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      variants.map(
        (variant) =>
          html\`<pl-button variant=\${variant}>\${label(variant)}</pl-button>\`,
      ),
    ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    row([
      ...sizes.map(
        (size) => html\`<pl-button size=\${size}>\${plus}Add item</pl-button>\`,
      ),
      ...sizes.map(
        (size) =>
          html\`<pl-button size=\${size} icon aria-label="Add"
            >\${plus}</pl-button
          >\`,
      ),
    ]),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      variants.map(
        (variant) =>
          html\`<pl-button
            id=\${\`destructive-\${variant}\`}
            variant=\${variant}
            destructive
            >Delete</pl-button
          >\`,
      ),
    ),
  // A destructive button never gets the filled primary look.
  play: () => {
    const filled = (id: string) =>
      getComputedStyle(document.getElementById(id)!, "::before")
        .backgroundColor;
    expect(filled("destructive-primary")).toBe(filled("destructive-tinted"));
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      variants.map(
        (variant) =>
          html\`<pl-button
            id=\${\`disabled-\${variant}\`}
            variant=\${variant}
            disabled
            >\${label(variant)}</pl-button
          >\`,
      ),
    ),
  play: async () => {
    const { button, presses } = countPresses("disabled-secondary");
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(button.tabIndex).toBe(-1);
    button.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    await waitFor(() => expect(presses.count).toBe(0));
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () =>
    row([
      html\`<pl-button id="busy" variant="primary" busy>Saving</pl-button>\`,
      html\`<pl-button id="busy-icon" icon busy aria-label="Add"
        >\${plus}</pl-button
      >\`,
    ]),
  play: async () => {
    const { button, presses } = countPresses("busy");
    await button.updateComplete;
    expect(button.getAttribute("aria-busy")).toBe("true");
    button.focus();
    expect(document.activeElement).toBe(button);
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    await waitFor(() => expect(presses.count).toBe(0));
  },
}`,...T.parameters?.docs?.source},description:{story:`A busy button shows a spinner, ignores presses and stays focusable.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () =>
    row([
      html\`<pl-button id="link" href="#contracts" variant="primary"
        >Open in Contracts</pl-button
      >\`,
      html\`<pl-button id="link-ghost" href="#list" variant="ghost"
        >Back to list</pl-button
      >\`,
      html\`<pl-button id="link-icon" href="#new" icon aria-label="New contract"
        >\${plus}</pl-button
      >\`,
      html\`<pl-button
        id="link-new-tab"
        href="#report"
        target="_blank"
        rel="noopener"
        >Open report</pl-button
      >\`,
      html\`<pl-button id="link-disabled" href="#archive" disabled
        >Archive</pl-button
      >\`,
    ]),
}`,...E.parameters?.docs?.source},description:{story:"With an `href` the button is a link that keeps the button's look: opening in\na new tab and copying the address work, and a `click` listener can call\n`preventDefault()` to route in the app instead.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form
      id="form"
      style="display:flex;gap:var(--pl-space-2);padding:var(--pl-space-4)"
    >
      <input name="title" aria-label="Title" value="Draft" />
      <pl-button type="reset">Reset</pl-button>
      <pl-button type="submit" variant="primary">Save</pl-button>
    </form>
  \`,
}`,...D.parameters?.docs?.source},description:{story:`Submit and reset buttons act on the form they are in.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () =>
    row([
      html\`<pl-button id="small" size="sm">Previous</pl-button>\`,
      html\`<pl-button id="small-primary" size="sm" variant="primary"
        >\${plus}Add</pl-button
      >\`,
      html\`<pl-button id="small-ghost" size="sm" variant="ghost"
        >Clear</pl-button
      >\`,
      html\`<pl-button id="small-icon" size="sm" icon aria-label="Add row"
        >\${plus}</pl-button
      >\`,
      html\`<pl-button id="small-link" size="sm" href="#next">Next</pl-button>\`,
    ]),
}`,...O.parameters?.docs?.source},description:{story:`A small button for dense tables, toolbars and pagination.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <form
      id="signup"
      style="display:flex;flex-wrap:wrap;gap:var(--pl-space-2);padding:var(--pl-space-4)"
    >
      <input name="first" aria-label="First name" />
      <input name="last" aria-label="Last name" />
      <pl-input name="email" label="Email"></pl-input>
      <pl-button type="submit" name="intent" value="save" variant="primary"
        >Save</pl-button
      >
    </form>
    <div style="padding:var(--pl-space-4)">
      <pl-button type="submit" form="signup" name="intent" value="draft"
        >Save as draft</pl-button
      >
    </div>
  \`,
}`,...k.parameters?.docs?.source},description:{story:"Enter in a native text field submits through the submit button, also with\nseveral fields; a submit button outside the form names it with `form`, and\nthe submitting button's `name` and `value` are sent.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      variants.map(
        (variant) =>
          html\`<pl-button variant=\${variant}>\${label(variant)}</pl-button>\`,
      ),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "rtl" },
}`,...A.parameters?.docs?.source}}}})))()}M();export{T as Busy,b as Default,C as Destructive,w as Disabled,A as Glass,D as InForm,E as Links,y as Playground,S as Sizes,O as Small,k as SubmitForm,x as Variants,j as __namedExportsOrder,f as default};