import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,t as o}from"./under-glass-omdZExaG.js";import{n as s,t as c}from"./playground-Dyv60RE3.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./chart-B8wBwEDq.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),g(),f(),d(),p(),i(),_(),o(),c(),t(),{expect:v,waitFor:y}=__STORYBOOK_MODULE_TEST__,b={title:`Data/Chart`,component:`pl-chart`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},x=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],S=x.flatMap((e,t)=>[{month:e,plan:`Free`,users:120+t*24},{month:e,plan:`Team`,users:80+t*11},{month:e,plan:`Business`,users:30+t*9}]),C=x.map((e,t)=>({month:e,desktop:186+t*31-t%2*40,mobile:80+t*22+t%3*18})),w=[{channel:`Search`,visits:4200},{channel:`Direct`,visits:2900},{channel:`Referral`,visits:1800},{channel:`Social`,visits:1100}],T=e=>r`<div
    style="padding:var(--pl-space-4);max-inline-size:calc(var(--pl-spacing) * 160)"
  >
    ${e}
  </div>`,E=(e=!1)=>T(r`<pl-chart
      id="chart"
      label="Monthly active users by plan, January to June, in users"
      type="line"
      x="month"
      y="users"
      series="plan"
      y-label="Users"
      legend
      ?show-table=${e}
      .data=${S}
    ></pl-chart>`),D={...s({showTable:!1},[`pl-select`]),render:({showTable:e})=>E(e)},O={render:()=>E()},k={render:()=>T(r`<pl-chart
        id="chart"
        label="Monthly active users by plan, January to June, in users"
        type="bar"
        x="month"
        y="users"
        series="plan"
        y-label="Users"
        legend
        .data=${S}
      ></pl-chart>`)},A={render:()=>T(r`<pl-chart
        id="chart"
        label="Monthly active users by plan, January to June, in users"
        type="area"
        x="month"
        y="users"
        series="plan"
        y-label="Users"
        legend
        .data=${S}
      ></pl-chart>`)},j={render:()=>T(r`<pl-chart
        id="chart"
        label="Visits by channel in June, in visits"
        type="donut"
        x="channel"
        y="visits"
        y-label="Visits"
        legend
        .data=${w}
      ></pl-chart>`)},M={render:()=>T(r`<pl-chart
        id="chart"
        label="Desktop and mobile visits by month, January to June, in visits"
        type="bar"
        x="month"
        y="desktop,mobile"
        x-label="Month"
        y-label="Visits"
        legend
        .data=${C}
      ></pl-chart>`)},N={render:()=>T(r`<pl-chart
        id="chart"
        label="Visits by channel in June, in visits"
        type="donut"
        x="channel"
        y="visits"
        x-label="Channel"
        y-label="Visits"
        legend
        show-table
        .data=${w}
      ></pl-chart>`)},P={render:()=>T(r`<pl-chart
        id="chart"
        label="Visits by channel in June, ranked, in visits"
        description="Channels are sorted from most to fewest visits."
        x="channel"
        y="visits"
        x-label="Channel"
        y-label="Visits"
        .data=${w}
        .definition=${u({marks:[m(w,{x:`visits`,y:`channel`})],scales:{x:{scale:h,nice:!0,grid:!0},y:{scale:()=>l().padding(.2)}}})}
      ></pl-chart>`)},F={render:()=>E(),play:async({canvasElement:e})=>{let t=e.querySelector(`#chart`);await t.updateComplete,(await y(()=>{let e=t.shadowRoot.querySelector(`svg`);return v(e).not.toBeNull(),e})).focus(),await y(()=>{let e=t.shadowRoot.querySelector(`.ts-chart-tooltip`);v(e).not.toBeNull(),v(e.hidden).toBe(!1),v(e.textContent).toContain(`Free`)})}},I={render:()=>E(!0),globals:{dir:`rtl`}},L={render:()=>a(E()),globals:{material:`glass`,theme:`dark`,contrast:`more`}},R=[`Playground`,`Default`,`Bar`,`Area`,`Donut`,`WideRows`,`ShowTable`,`CustomDefinition`,`Tooltip`,`Rtl`,`Glass`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...playground({ showTable: false }, ["pl-select"]),
  render: ({ showTable }) => plans(showTable),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ render: () => plans() }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-chart
        id="chart"
        label="Monthly active users by plan, January to June, in users"
        type="bar"
        x="month"
        y="users"
        series="plan"
        y-label="Users"
        legend
        .data=\${long}
      ></pl-chart>\`,
    ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-chart
        id="chart"
        label="Monthly active users by plan, January to June, in users"
        type="area"
        x="month"
        y="users"
        series="plan"
        y-label="Users"
        legend
        .data=\${long}
      ></pl-chart>\`,
    ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-chart
        id="chart"
        label="Visits by channel in June, in visits"
        type="donut"
        x="channel"
        y="visits"
        y-label="Visits"
        legend
        .data=\${slices}
      ></pl-chart>\`,
    ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-chart
        id="chart"
        label="Desktop and mobile visits by month, January to June, in visits"
        type="bar"
        x="month"
        y="desktop,mobile"
        x-label="Month"
        y-label="Visits"
        legend
        .data=\${wide}
      ></pl-chart>\`,
    ),
}`,...M.parameters?.docs?.source},description:{story:"Rows that hold several values: one series per key in `y`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-chart
        id="chart"
        label="Visits by channel in June, in visits"
        type="donut"
        x="channel"
        y="visits"
        x-label="Channel"
        y-label="Visits"
        legend
        show-table
        .data=\${slices}
      ></pl-chart>\`,
    ),
}`,...N.parameters?.docs?.source},description:{story:`The table of the same values, shown.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () =>
    frame(
      html\`<pl-chart
        id="chart"
        label="Visits by channel in June, ranked, in visits"
        description="Channels are sorted from most to fewest visits."
        x="channel"
        y="visits"
        x-label="Channel"
        y-label="Visits"
        .data=\${slices}
        .definition=\${defineChart({
          marks: [barX(slices, { x: "visits", y: "channel" })],
          scales: {
            x: { scale: scaleLinear, nice: true, grid: true },
            y: { scale: () => scaleBand<string>().padding(0.2) },
          },
        })}
      ></pl-chart>\`,
    ),
}`,...P.parameters?.docs?.source},description:{story:`A definition written with TanStack Charts, drawn with this library's theme, tooltip and table.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => plans(),
  play: async ({ canvasElement }) => {
    const chart = canvasElement.querySelector<PlChart>("#chart")!;
    await chart.updateComplete;
    const svg = await waitFor(() => {
      const found = chart.shadowRoot!.querySelector<SVGElement>("svg");
      expect(found).not.toBeNull();
      return found!;
    });
    svg.focus();
    await waitFor(() => {
      const tip =
        chart.shadowRoot!.querySelector<HTMLElement>(".ts-chart-tooltip");
      expect(tip).not.toBeNull();
      expect(tip!.hidden).toBe(false);
      expect(tip!.textContent).toContain("Free");
    });
  },
}`,...F.parameters?.docs?.source},description:{story:`Moving to a point with the keyboard shows its tooltip.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => plans(true),
  globals: { dir: "rtl" },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(plans()),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...L.parameters?.docs?.source}}}})))()}z();export{A as Area,k as Bar,P as CustomDefinition,O as Default,j as Donut,L as Glass,D as Playground,I as Rtl,N as ShowTable,F as Tooltip,M as WideRows,R as __namedExportsOrder,b as default};