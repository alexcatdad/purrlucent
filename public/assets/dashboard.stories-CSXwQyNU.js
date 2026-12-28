import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a,u as o}from"./lit-DkQ7ggbD.js";import{n as s,r as c}from"./iframe-Cod5QeOj.js";import{n as l,t as u}from"./lens-CK59bb23.js";import{n as d}from"./select-DDEvX_ZO.js";import{n as f}from"./button-CwBVBUmn.js";import{t as p}from"./badge-BKpKczn5.js";import{t as m}from"./card-Ct3ZPRDt.js";import{t as h}from"./chart-B8wBwEDq.js";import{n as g}from"./menu-DO6RM3qu.js";import{n as _,t as v}from"./repeat-BQ_CvqZW.js";import{t as y}from"./table-BqphNFvJ.js";import{t as b}from"./sidebar-Iy7aVElM.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{s(),a(),v(),l(),p(),f(),m(),h(),g(),d(),b(),y(),x={title:`Patterns/Dashboard`},S=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0}),C=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),w=new Intl.Collator(`en-US`,{numeric:!0}),T=e=>S.format(e),E=[`Jun 9`,`Jun 16`,`Jun 23`,`Jun 30`,`Jul 7`,`Jul 14`,`Jul 21`,`Jul 28`,`Aug 4`,`Aug 11`,`Aug 18`,`Aug 25`],D=[31200,33400,32100,35800,36900,35200,38400,40100,39300,41800,43200,44600],O={4:{label:`Last 4 weeks`,weeks:4,orders:`1,240`,customers:`318`,refunds:`1.8%`,changes:[{text:`Up 4%`,tone:`good`},{text:`Up 2%`,tone:`good`},{text:`Down 3%`,tone:`flat`},{text:`Up 0.3 points`,tone:`bad`}],channels:[{channel:`Direct`,orders:410},{channel:`Search`,orders:360},{channel:`Email`,orders:270},{channel:`Referral`,orders:200}]},8:{label:`Last 8 weeks`,weeks:8,orders:`2,420`,customers:`604`,refunds:`1.7%`,changes:[{text:`Up 9%`,tone:`good`},{text:`Up 5%`,tone:`good`},{text:`Up 1%`,tone:`good`},{text:`Down 0.1 points`,tone:`good`}],channels:[{channel:`Direct`,orders:800},{channel:`Search`,orders:700},{channel:`Email`,orders:540},{channel:`Referral`,orders:380}]},12:{label:`Last 12 weeks`,weeks:12,orders:`3,610`,customers:`905`,refunds:`1.9%`,changes:[{text:`Up 12%`,tone:`good`},{text:`Up 8%`,tone:`good`},{text:`No change`,tone:`flat`},{text:`Up 0.2 points`,tone:`bad`}],channels:[{channel:`Direct`,orders:1190},{channel:`Search`,orders:1050},{channel:`Email`,orders:800},{channel:`Referral`,orders:570}]}},k=Object.fromEntries(Object.entries(O).map(([e,{weeks:t}])=>[e,E.slice(-t).map((e,n)=>({week:e,revenue:D.slice(-t)[n]}))])),A=({weeks:e,orders:t,customers:n,refunds:r,changes:i})=>[{name:`Revenue`,value:T(D.slice(-e).reduce((e,t)=>e+t,0)),change:i[0]},{name:`Orders`,value:t,change:i[1]},{name:`New customers`,value:n,change:i[2]},{name:`Refund rate`,value:r,change:i[3]}],j={good:`accent`,bad:`destructive`,flat:`neutral`},M={Paid:`accent`,Pending:`neutral`,Refunded:`neutral`,Failed:`destructive`},N=[{id:1048,customer:`Jonas Lindqvist`,status:`Paid`,total:128.4},{id:1047,customer:`Noor Haddad`,status:`Pending`,total:64},{id:1046,customer:`Avery Stone`,status:`Paid`,total:212.15},{id:1045,customer:`Mina Okafor`,status:`Failed`,total:89.99},{id:1044,customer:`Leo Marchetti`,status:`Refunded`,total:45.5},{id:1043,customer:`Sana Iyer`,status:`Paid`,total:301},{id:1042,customer:`Tomas Novak`,status:`Pending`,total:18.75},{id:1041,customer:`Priya Raman`,status:`Paid`,total:156.2}],P=[{key:`id`,label:`Order`},{key:`customer`,label:`Customer`},{key:`status`,label:`Status`},{key:`total`,label:`Total`,align:`end`}],F={ascending:o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6 -6l6 6" /></svg>`,descending:o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6l6 -6" /></svg>`,none:o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 9l4 -4l4 4" /><path d="M16 15l-4 4l-4 -4" /></svg>`},I=i`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <circle cx="5" cy="12" r="1.45" />
  <circle cx="12" cy="12" r="1.45" />
  <circle cx="19" cy="12" r="1.45" />
</svg>`,L=class extends r{static properties={narrow:{type:Boolean,reflect:!0},range:{state:!0},sortKey:{state:!0},sortDirection:{state:!0},orders:{state:!0},note:{state:!0}};constructor(){super(),new u(this,`pl-card`),this.narrow=!1,this.range=`8`,this.sortKey=`id`,this.sortDirection=`descending`,this.orders=N,this.note=``}get#e(){let e=this.sortDirection===`descending`?-1:1,t=this.sortKey;return[...this.orders].sort((n,r)=>t===`customer`||t===`status`?e*w.compare(n[t],r[t]):e*(n[t]-r[t]))}#t(e){this.sortDirection=this.sortKey===e&&this.sortDirection===`ascending`?`descending`:`ascending`,this.sortKey=e}#n(e,t){if(t===`view`)this.note=`Viewing order ${e.id}.`;else if(t===`refund`)this.orders=this.orders.map(t=>t.id===e.id?{...t,status:`Refunded`}:t),this.note=`Order ${e.id} refunded.`;else{let t=this.#e.findIndex(t=>t.id===e.id);this.orders=this.orders.filter(t=>t.id!==e.id),this.note=`Order ${e.id} deleted.`,this.updateComplete.then(()=>{let e=this.renderRoot.querySelectorAll(`pl-menu > [slot=trigger]`);e[Math.min(t,e.length-1)]?.focus()})}}#r(e,t){return i`<li>
      <pl-card>
        <span slot="title">${e.name}</span>
        <span slot="description">${O[this.range].label}</span>
        <p class="value">${e.value}</p>
        <p class="change">
          <pl-badge variant=${j[e.change.tone]}
            >${e.change.text}</pl-badge
          >
          <span>from the previous ${t} weeks</span>
        </p>
      </pl-card>
    </li>`}#i(e){let t=this.sortKey===e.key;return i`<th
      scope="col"
      align=${e.align??n}
      aria-sort=${t?this.sortDirection:n}
    >
      <pl-button
        class="sort"
        variant="ghost"
        @pl-press=${()=>this.#t(e.key)}
        >${e.label}${F[t?this.sortDirection:`none`]}</pl-button
      >
    </th>`}#a(e){return i`<tr>
      <th scope="row">#${e.id}</th>
      <td>${e.customer}</td>
      <td>
        <pl-badge variant=${M[e.status]}
          >${e.status}</pl-badge
        >
      </td>
      <td align="end">${C.format(e.total)}</td>
      <td align="end">
        <pl-menu
          label=${`Order ${e.id}`}
          @pl-select=${t=>this.#n(e,t.detail.value)}
        >
          <pl-button
            slot="trigger"
            icon
            variant="ghost"
            aria-label=${`Actions for order ${e.id}`}
            >${I}</pl-button
          >
          <pl-menu-item value="view">View</pl-menu-item>
          <pl-menu-item value="refund" ?disabled=${e.status!==`Paid`}
            >Refund</pl-menu-item
          >
          <pl-menu-separator></pl-menu-separator>
          <pl-menu-item value="delete" destructive>Delete</pl-menu-item>
        </pl-menu>
      </td>
    </tr>`}render(){let e=O[this.range],t=e.label.toLowerCase();return i`<div class="frame">
      <div class="layout">
        <pl-sidebar
          label="Main"
          toggle-label="Main navigation"
          ?collapsed=${this.narrow}
        >
          <pl-sidebar-item href="#overview" selected>Overview</pl-sidebar-item>
          <pl-sidebar-item href="#customers">Customers</pl-sidebar-item>
          <pl-sidebar-item href="#orders">Orders</pl-sidebar-item>
          <pl-sidebar-item href="#settings">Settings</pl-sidebar-item>
        </pl-sidebar>
        <main>
          <header class="head">
            <h1>Overview</h1>
            <div class="tools">
              <pl-select
                label="Date range"
                value=${this.range}
                @pl-change=${e=>this.range=e.detail.value}
              >
                ${Object.entries(O).map(([e,{label:t}])=>i`<pl-option value=${e}>${t}</pl-option>`)}
              </pl-select>
              <pl-button
                variant="primary"
                @pl-press=${()=>this.note=`Report exported.`}
                >Export report</pl-button
              >
            </div>
          </header>
          <p class="note" role="status">${this.note}</p>
          <ul class="kpis" role="list" aria-label=${`Key figures, ${t}`}>
            ${A(e).map(t=>this.#r(t,e.weeks))}
          </ul>
          <div class="charts">
            <pl-card>
              <h2 slot="title">Revenue by week</h2>
              <span slot="description">${e.label}, in US dollars</span>
              <pl-chart
                label=${`Revenue by week, ${t}, in US dollars`}
                type="line"
                x="week"
                y="revenue"
                x-label="Week starting"
                y-label="Revenue (US dollars)"
                aspect-ratio="2"
                .format=${T}
                .data=${k[this.range]}
              ></pl-chart>
            </pl-card>
            <pl-card>
              <h2 slot="title">Orders by channel</h2>
              <span slot="description">${e.label}, in orders</span>
              <pl-chart
                label=${`Orders by channel, ${t}, in orders`}
                type="bar"
                x="channel"
                y="orders"
                x-label="Channel"
                y-label="Orders"
                aspect-ratio="2"
                .data=${e.channels}
              ></pl-chart>
            </pl-card>
          </div>
          <pl-card class="orders">
            <h2 slot="title">Recent orders</h2>
            <pl-table label="Recent orders">
              <table aria-label="Recent orders">
                <thead>
                  <tr>
                    ${P.map(e=>this.#i(e))}
                    <th scope="col" class="actions">
                      <span class="sr">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  ${_(this.#e,e=>e.id,e=>this.#a(e))}
                </tbody>
              </table>
            </pl-table>
          </pl-card>
        </main>
      </div>
    </div>`}static styles=t`
    :host {
      display: block;
      inline-size: min(100%, calc(var(--pl-spacing) * 300));
      margin-inline: auto;
    }

    :host([narrow]) {
      inline-size: min(100%, calc(var(--pl-spacing) * 90));
    }

    /* The layout answers to the frame's own width, in em so it follows text size. */
    .frame {
      container-type: inline-size;
      border: 1px solid var(--pl-color-border);
      border-radius: var(--pl-radius-panel);
      background: var(--sb-pattern-canvas, var(--pl-color-background));
      color: var(--pl-color-foreground);
      font: 400 var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);
    }

    pl-card {
      ${c}
      --_panel-base: var(--pl-color-surface-content);
      border-radius: var(--sb-panel-radius, var(--pl-radius-control));
    }

    .layout {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: start;
      gap: var(--pl-space-4);
      padding: var(--pl-space-4);
    }

    @container (max-width: 56em) {
      .layout {
        grid-template-columns: minmax(0, 1fr);
      }

      pl-sidebar:not([collapsed]) {
        inline-size: 100%;
      }
    }

    /* An implicit column would grow to its widest tile's minimum; this one
       takes the room there is, so the tiles wrap instead of spilling. */
    main {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--pl-space-4);
      min-inline-size: 0;
    }

    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--pl-space-3);
    }

    h1,
    h2,
    p {
      margin: 0;
    }

    h1 {
      font-size: var(--pl-text-xl);
      font-weight: 700;
      line-height: calc(var(--pl-text-xl) * 1.25);
    }

    .tools {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--pl-gap-controls);
    }

    /* Room for the longest range name, in rem so it grows with the text;
       a select cut to its content's width truncates by a rounded pixel. */
    .tools pl-select {
      inline-size: calc(var(--pl-spacing) * 48);
      max-inline-size: 100%;
    }

    .note {
      color: var(--pl-color-muted-foreground);
    }

    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .kpis {
      display: grid;
      grid-template-columns: repeat(
        auto-fit,
        minmax(min(100%, calc(var(--pl-spacing) * 44)), 1fr)
      );
      gap: var(--pl-space-4);
    }

    .charts {
      display: grid;
      grid-template-columns: repeat(
        auto-fit,
        minmax(min(100%, calc(var(--pl-spacing) * 80)), 1fr)
      );
      gap: var(--pl-space-4);
    }

    .kpis pl-card,
    .charts pl-card {
      block-size: 100%;
    }

    h2 {
      font: inherit;
    }

    .value {
      font-size: var(--pl-text-xl);
      font-weight: 700;
      line-height: calc(var(--pl-text-xl) * 1.25);
      font-variant-numeric: tabular-nums;
    }

    .change {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--pl-space-2);
      margin-block-start: var(--pl-space-2);
      color: var(--pl-color-muted-foreground);
    }

    .orders pl-table::part(scroller) {
      background-color: color-mix(
        in srgb,
        var(--pl-color-surface-content) 55%,
        var(--sb-pattern-canvas, var(--pl-color-surface-content))
      );
    }

    .orders pl-table :is(th, td) {
      padding-inline: var(--pl-space-3);
    }

    .orders pl-table th[scope="row"] {
      color: var(--pl-color-foreground);
      font-weight: 400;
    }

    /* The sort button's label lines up with the cell text beside it. */
    .sort {
      margin-inline: calc(var(--pl-pad-control) * -1);
    }

    .sort:hover,
    th[aria-sort] .sort {
      color: var(--pl-color-foreground);
    }

    /* The actions heading is for assistive technology: a strip as wide as the cell. */
    .actions {
      position: relative;
    }

    .sr {
      position: absolute;
      inset-inline: 0;
      inset-block-start: 0;
      block-size: 1px;
      overflow: hidden;
      overflow-wrap: anywhere;
      clip-path: inset(50%);
    }
  `},customElements.get(`dashboard-demo`)||customElements.define(`dashboard-demo`,L),R=e=>i`<div style="padding:var(--pl-space-4)">${e}</div>`,z={render:()=>R(i`<dashboard-demo></dashboard-demo>`)},B={render:()=>R(i`<dashboard-demo narrow></dashboard-demo>`)},V={render:()=>R(i`<dashboard-demo></dashboard-demo>`),globals:{dir:`rtl`}},H={render:()=>R(i`<dashboard-demo></dashboard-demo>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},U=[`Default`,`Narrow`,`Rtl`,`Glass`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<dashboard-demo></dashboard-demo>\`),
}`,...z.parameters?.docs?.source},description:{story:`The full dashboard: sidebar beside the content, KPI tiles, two charts and the orders table.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<dashboard-demo narrow></dashboard-demo>\`),
}`,...B.parameters?.docs?.source},description:{story:`A phone-width container: one column, the sidebar collapsed to its toggle and the table scrolling inside its card.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<dashboard-demo></dashboard-demo>\`),
  globals: { dir: "rtl" },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<dashboard-demo></dashboard-demo>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...H.parameters?.docs?.source}}}})))()}W();export{z as Default,H as Glass,B as Narrow,V as Rtl,U as __namedExportsOrder,x as default};