import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./calendar-DKOlw74o.js";import{n as o,t as s}from"./under-glass-omdZExaG.js";import{n as c,t as l}from"./playground-Dyv60RE3.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),i(),a(),s(),l(),t(),{expect:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Forms/Calendar`,component:`pl-calendar`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=e=>r`<div
    style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:var(--pl-space-6);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,m={...c({locale:[`en-US`,`fr-FR`,`ar-EG`],firstDay:[7,1,6]},[`pl-change`]),render:({locale:e,firstDay:t})=>r`<pl-calendar
      value="2026-11-18"
      locale=${e}
      first-day=${t}
    ></pl-calendar>`},h={render:()=>p(r`<pl-calendar id="calendar" value="2026-11-18"></pl-calendar>`)},g={render:()=>p(r`<pl-calendar
        id="calendar"
        value="2026-11-18"
        min="2026-11-09"
        max="2026-12-20"
      ></pl-calendar>`)},_={render:()=>p(r`<pl-calendar
        id="calendar"
        value="2026-11-18"
        disabled-dates="2026-11-03, 2026-11-11 2026-11-25"
      ></pl-calendar>`)},v={render:()=>p(r`<pl-calendar
        id="calendar"
        value="2026-11-18"
        .disabledDates=${e=>[0,6].includes(new Date(`${e}T00:00:00Z`).getUTCDay())}
      ></pl-calendar>`)},y={parameters:{a11y:{options:{rules:{"label-content-name-mismatch":{enabled:!1}}}}},render:()=>p([`en-US`,`de`,`fr`,`ja`].map(e=>r`<pl-calendar
            id=${e}
            locale=${e}
            value="2026-11-18"
          ></pl-calendar>`))},b={render:()=>p(r`<pl-calendar id="calendar" value="2026-11-18"></pl-calendar>`),play:async({canvasElement:e})=>{let t=e.querySelector(`#calendar`);await t.updateComplete,await t.focusDay(),await d.keyboard(`{ArrowRight}{ArrowDown}`),await d.keyboard(`{Enter}`),u(t.value).toBe(`2026-11-26`)}},x={render:()=>r`<form id="form" style="padding:var(--pl-space-4)">
      <pl-calendar
        id="calendar"
        name="day"
        value="2026-11-18"
        locale="en-US"
      ></pl-calendar>
    </form>`},S={render:()=>p(r`<pl-calendar
        id="calendar"
        locale="ar"
        value="2026-11-18"
      ></pl-calendar>`),globals:{dir:`rtl`}},C={render:()=>o(p(r`<pl-calendar id="calendar" value="2026-11-18"></pl-calendar>`)),globals:{material:`glass`,theme:`dark`,contrast:`more`}},w=[`Playground`,`Default`,`WithRange`,`DisabledDates`,`DisabledByFunction`,`Locales`,`Keyboard`,`InForm`,`Rtl`,`Glass`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...playground({ locale: ["en-US", "fr-FR", "ar-EG"], firstDay: [7, 1, 6] }, [
    "pl-change",
  ]),
  render: ({ locale, firstDay }) =>
    html\`<pl-calendar
      value="2026-11-18"
      locale=\${locale}
      first-day=\${firstDay}
    ></pl-calendar>\`,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(html\`<pl-calendar id="calendar" value="2026-11-18"></pl-calendar>\`),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-calendar
        id="calendar"
        value="2026-11-18"
        min="2026-11-09"
        max="2026-12-20"
      ></pl-calendar>\`,
    ),
}`,...g.parameters?.docs?.source},description:{story:`Days outside min and max cannot be selected, and the month buttons stop at the range.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-calendar
        id="calendar"
        value="2026-11-18"
        disabled-dates="2026-11-03, 2026-11-11 2026-11-25"
      ></pl-calendar>\`,
    ),
}`,..._.parameters?.docs?.source},description:{story:"`disabled-dates` takes a list of ISO days; the `disabledDates` property also takes a function.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-calendar
        id="calendar"
        value="2026-11-18"
        .disabledDates=\${(iso: string) =>
          [0, 6].includes(new Date(\`\${iso}T00:00:00Z\`).getUTCDay())}
      ></pl-calendar>\`,
    ),
}`,...v.parameters?.docs?.source},description:{story:`Weekends are off through a function.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    // Axe splits names at spaces, so the Japanese "1日" is never found inside
    // "2026年11月1日日曜日", which holds it, as WCAG 2.5.3 asks.
    a11y: {
      options: { rules: { "label-content-name-mismatch": { enabled: false } } },
    },
  },
  render: () =>
    row(
      ["en-US", "de", "fr", "ja"].map(
        (locale) =>
          html\`<pl-calendar
            id=\${locale}
            locale=\${locale}
            value="2026-11-18"
          ></pl-calendar>\`,
      ),
    ),
}`,...y.parameters?.docs?.source},description:{story:`The first weekday and the names follow the locale.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(html\`<pl-calendar id="calendar" value="2026-11-18"></pl-calendar>\`),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlCalendar>("#calendar")!;
    await el.updateComplete;
    await el.focusDay();
    await userEvent.keyboard("{ArrowRight}{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    expect(el.value).toBe("2026-11-26");
  },
}`,...b.parameters?.docs?.source},description:{story:`Arrow keys move through the days, Page Down the month; Enter selects.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<form id="form" style="padding:var(--pl-space-4)">
      <pl-calendar
        id="calendar"
        name="day"
        value="2026-11-18"
        locale="en-US"
      ></pl-calendar>
    </form>\`,
}`,...x.parameters?.docs?.source},description:{story:`In a form the calendar submits its value and follows reset.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-calendar
        id="calendar"
        locale="ar"
        value="2026-11-18"
      ></pl-calendar>\`,
    ),
  globals: { dir: "rtl" },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    underGlass(
      row(html\`<pl-calendar id="calendar" value="2026-11-18"></pl-calendar>\`),
    ),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...C.parameters?.docs?.source}}}})))()}T();export{h as Default,v as DisabledByFunction,_ as DisabledDates,C as Glass,x as InForm,b as Keyboard,y as Locales,m as Playground,S as Rtl,g as WithRange,w as __namedExportsOrder,f as default};