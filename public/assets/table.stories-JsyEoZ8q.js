import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{t as a}from"./checkbox-6E-W3_Ya.js";import{r as o,t as s}from"./if-defined-BqYPVYvs.js";import{n as c,t as l}from"./under-glass-omdZExaG.js";import{n as u,t as d}from"./playground-Dyv60RE3.js";import{t as f}from"./table-BqphNFvJ.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),i(),s(),a(),f(),l(),d(),t(),{expect:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h={title:`Data/Table`,component:`pl-table`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},g=[[`Ada Lovelace`,`Mathematician`,`36`],[`Grace Hopper`,`Rear admiral`,`85`],[`Katherine Johnson`,`Mathematician`,`101`],[`Margaret Hamilton`,`Engineer`,`88`],[`Annie Easley`,`Computer scientist`,`75`],[`Mary Jackson`,`Engineer`,`76`]],_=(e=`Pioneers`,t=!1)=>r`
  <table style=${t?`min-inline-size: calc(var(--pl-spacing) * 150)`:``}>
    ${e?r`<caption>
            ${e}
          </caption>`:``}
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Role</th>
        <th scope="col" align="end">Age</th>
      </tr>
    </thead>
    <tbody>
      ${g.map(([e,t,n])=>r`<tr>
            <th scope="row">${e}</th>
            <td>${t}</td>
            <td align="end">${n}</td>
          </tr>`)}
    </tbody>
  </table>
`,v=()=>r`<pl-table id="control">${_()}</pl-table>`,y=async e=>{let t=e.querySelector(`#control`);return await t.updateComplete,t},b={...u({caption:`Pioneers`,striped:!1}),render:({caption:e,striped:t})=>r`<pl-table ?striped=${t}>${_(e)}</pl-table>`},x={render:v},S={render:()=>c(v()),globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`ltr`}},C={render:v,globals:{theme:`light`}},w={render:v,globals:{theme:`dark`}},T={render:v,globals:{contrast:`more`}},E={render:()=>r`
    <pl-table id="control">
      <table>
        <caption>
          Pioneers by field
        </caption>
        <thead>
          <tr>
            <th scope="col" rowspan="2">Name</th>
            <th scope="colgroup" colspan="2">Career</th>
            <th scope="colgroup" colspan="2">Life</th>
          </tr>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Years active</th>
            <th scope="col" align="end">Age</th>
            <th scope="col">Born</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Ada Lovelace</th>
            <td>Mathematician</td>
            <td>1833 to 1852</td>
            <td align="end">36</td>
            <td>London</td>
          </tr>
          <tr>
            <th scope="row">Grace Hopper</th>
            <td>Rear admiral</td>
            <td>1943 to 1986</td>
            <td align="end">85</td>
            <td>New York</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  `},D={render:()=>r`
    <pl-table id="control">
      <table>
        <caption>
          Pioneers by role
        </caption>
        <thead>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Name</th>
            <th scope="col" align="end">Age</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" rowspan="2">Mathematician</th>
            <td>Ada Lovelace</td>
            <td align="end">36</td>
          </tr>
          <tr>
            <td>Katherine Johnson</td>
            <td align="end">101</td>
          </tr>
          <tr>
            <th scope="row" rowspan="2">Engineer</th>
            <td>Margaret Hamilton</td>
            <td align="end">88</td>
          </tr>
          <tr>
            <td>Mary Jackson</td>
            <td align="end">76</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  `},O={render:()=>r`
    <pl-table id="control" style="inline-size: calc(var(--pl-spacing) * 80)"
      >${_(`Pioneers`,!0)}</pl-table
    >
  `,play:async({canvasElement:e})=>{let t=(await y(e)).shadowRoot.querySelector(`[part=scroller]`);await m(()=>p(t.tabIndex).toBe(0))}},k={render:()=>r`
    <pl-table
      id="control"
      sticky-header
      style="max-block-size: calc(var(--pl-spacing) * 50)"
      >${_()}</pl-table
    >
  `},A={render:()=>r`
    <pl-table
      id="control"
      label="Pioneers"
      style="inline-size: calc(var(--pl-spacing) * 80)"
      >${_(``,!0)}</pl-table
    >
  `},j={render:()=>r`
    <pl-table id="control" style="inline-size: calc(var(--pl-spacing) * 80)"
      >${_(`Pioneers`,!0)}</pl-table
    >
  `,globals:{dir:`rtl`}},M={render:()=>r`
    <pl-table id="control" label="Pioneers">
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
          </tr>
        </thead>
        <tbody>
          <tr data-interactive tabindex="0" id="row-interactive">
            <th scope="row">Ada Lovelace</th>
            <td>Mathematician</td>
          </tr>
          <tr id="row-linked">
            <th scope="row">
              <a href="#grace" data-stretched id="row-link">Grace Hopper</a>
            </th>
            <td>Rear admiral</td>
          </tr>
          <tr id="row-plain">
            <th scope="row">Mary Jackson</th>
            <td>Engineer</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  `},N=(e=-1)=>g.map(([t,n,i],a)=>r`<tr
        id=${`row-${a+1}`}
        aria-selected=${o(a===e?`true`:void 0)}
      >
        <th scope="row">${t}</th>
        <td>${n}</td>
        <td data-numeric>${i}</td>
      </tr>`),P=r`<thead>
  <tr>
    <th scope="col">Name</th>
    <th scope="col">Role</th>
    <th scope="col" data-numeric>Age</th>
  </tr>
</thead>`,F={render:()=>r`
    <pl-table id="control" striped label="Pioneers">
      <table>
        ${P}
        <tbody>
          ${N(3)}
        </tbody>
      </table>
    </pl-table>
  `},I={render:()=>r`
    <div
      style="--pl-table-stripe-background: light-dark(var(--pl-color-muted-5), var(--pl-color-muted-2));"
    >
      <pl-table id="control" striped>
        <table>
          <caption>
            Pioneers
          </caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Role</th>
              <th scope="col">Compare</th>
            </tr>
          </thead>
          <tbody>
            ${g.slice(0,4).map(([e,t],n)=>r`
                <tr
                  id=${`row-${n+1}`}
                  ?data-interactive=${n===1||n===3}
                  ?data-selected=${n===3}
                >
                  <th scope="row">${e}</th>
                  <td>${t}</td>
                  <td>
                    <pl-checkbox aria-label=${`Compare ${e}`}></pl-checkbox>
                  </td>
                </tr>
              `)}
          </tbody>
        </table>
      </pl-table>
    </div>
  `},L={render:()=>r`
    <pl-table id="control" label="Pioneers">
      <table>
        ${P}
        <tbody>
          <tr id="row-aria" aria-selected="true">
            <th scope="row">Ada Lovelace</th>
            <td>Mathematician</td>
            <td data-numeric>36</td>
          </tr>
          <tr id="row-data" data-selected>
            <th scope="row">Grace Hopper</th>
            <td>Rear admiral</td>
            <td data-numeric>85</td>
          </tr>
          <tr id="row-plain">
            <th scope="row">Mary Jackson</th>
            <td>Engineer</td>
            <td data-numeric>76</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  `},R=e=>r`
  <pl-table id="control" label="Pioneers" style=${o(e)}>
    <table>
      ${P}
      <tbody>
        <tr>
          <th scope="row">
            <a href="#ada" id="plain-link">Ada Lovelace</a>
          </th>
          <td>Mathematician</td>
          <td data-numeric>36</td>
        </tr>
        <tr id="row-linked">
          <th scope="row">
            <a href="#grace" data-stretched id="row-link">Grace Hopper</a>
          </th>
          <td>Rear admiral</td>
          <td data-numeric>85</td>
        </tr>
      </tbody>
    </table>
  </pl-table>
`,z={render:()=>R()},B={render:()=>R(`--pl-table-link-decoration: none; --pl-table-link-weight: 700;`)},V={render:()=>r`
    <pl-table id="control" density="compact" label="Pioneers">
      <table>
        ${P}
        <tbody>
          ${N()}
        </tbody>
      </table>
    </pl-table>
  `},H={render:()=>r`
    <pl-table id="control" label="Pioneers">
      <table>
        ${P}
        <tbody>
          ${N()}
        </tbody>
      </table>
    </pl-table>
  `},U={render:()=>r`
    <pl-table id="control" label="Invoices">
      <table>
        <thead>
          <tr>
            <th scope="col">Invoice</th>
            <th scope="col">Status</th>
            <th scope="col">Vendor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              Invoice 2026000418 settled against the October purchase order for
              the warehouse refit, second instalment of four
            </th>
            <td>Approved</td>
            <td>Presto AB</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  `},W={render:()=>r`
    <pl-table id="control" label="Pioneers">
      <table style="min-inline-size: calc(var(--pl-spacing) * 150)">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
            <th scope="col">
              <span
                style="position: absolute; inline-size: 1px; block-size: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap"
                >Actions</span
              >
            </th>
          </tr>
        </thead>
        <tbody>
          ${g.map(([e,t])=>r`<tr>
                <th scope="row">${e}</th>
                <td>${t}</td>
                <td><a href="#edit">Edit</a></td>
              </tr>`)}
        </tbody>
      </table>
    </pl-table>
  `},G={render:()=>r`
    <pl-table id="control" label="Pioneers">
      <table>
        <thead>
          <tr>
            <th scope="col" aria-sort="ascending">
              <button type="button" id="sort-name">Name</button>
            </th>
            <th scope="col" aria-sort="none">
              <button type="button" id="sort-role">Role</button>
            </th>
            <th scope="col" aria-sort="descending" align="end">
              <button type="button" id="sort-age">Age</button>
            </th>
          </tr>
        </thead>
        <tbody>
          ${g.map(([e,t,n])=>r`<tr>
                <th scope="row">${e}</th>
                <td>${t}</td>
                <td align="end">${n}</td>
              </tr>`)}
        </tbody>
      </table>
    </pl-table>
  `},K=[`Playground`,`Default`,`Glass`,`Light`,`Dark`,`MoreContrast`,`GroupedHeaders`,`MergedCells`,`Overflow`,`StickyHeader`,`Labelled`,`Rtl`,`InteractiveRows`,`Striped`,`CustomStripes`,`SelectedRows`,`Links`,`LinkDecoration`,`Compact`,`Regular`,`WordWidths`,`ScreenReaderCell`,`SortableHeaders`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...playground({ caption: "Pioneers", striped: false }),
  render: ({ caption, striped }) =>
    html\`<pl-table ?striped=\${striped}>\${table(caption)}</pl-table>\`,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render }`,...x.parameters?.docs?.source},description:{story:`The caption names the table, and the table keeps its native semantics.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => underGlass(render()),
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "ltr" },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "light" } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ render, globals: { contrast: "more" } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control">
      <table>
        <caption>
          Pioneers by field
        </caption>
        <thead>
          <tr>
            <th scope="col" rowspan="2">Name</th>
            <th scope="colgroup" colspan="2">Career</th>
            <th scope="colgroup" colspan="2">Life</th>
          </tr>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Years active</th>
            <th scope="col" align="end">Age</th>
            <th scope="col">Born</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Ada Lovelace</th>
            <td>Mathematician</td>
            <td>1833 to 1852</td>
            <td align="end">36</td>
            <td>London</td>
          </tr>
          <tr>
            <th scope="row">Grace Hopper</th>
            <td>Rear admiral</td>
            <td>1943 to 1986</td>
            <td align="end">85</td>
            <td>New York</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...E.parameters?.docs?.source},description:{story:"A two-row heading: the group headers span their columns with `colspan`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control">
      <table>
        <caption>
          Pioneers by role
        </caption>
        <thead>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Name</th>
            <th scope="col" align="end">Age</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" rowspan="2">Mathematician</th>
            <td>Ada Lovelace</td>
            <td align="end">36</td>
          </tr>
          <tr>
            <td>Katherine Johnson</td>
            <td align="end">101</td>
          </tr>
          <tr>
            <th scope="row" rowspan="2">Engineer</th>
            <td>Margaret Hamilton</td>
            <td align="end">88</td>
          </tr>
          <tr>
            <td>Mary Jackson</td>
            <td align="end">76</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...D.parameters?.docs?.source},description:{story:"A cell spans rows with `rowspan`, so one group label covers several rows.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" style="inline-size: calc(var(--pl-spacing) * 80)"
      >\${table("Pioneers", true)}</pl-table
    >
  \`,
  play: async ({ canvasElement }) => {
    const el = await control(canvasElement);
    const scroller =
      el.shadowRoot!.querySelector<HTMLElement>("[part=scroller]")!;
    await waitFor(() => expect(scroller.tabIndex).toBe(0));
  },
}`,...O.parameters?.docs?.source},description:{story:`A table wider than its space scrolls, and the scroll area takes a tab stop.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table
      id="control"
      sticky-header
      style="max-block-size: calc(var(--pl-spacing) * 50)"
      >\${table()}</pl-table
    >
  \`,
}`,...k.parameters?.docs?.source},description:{story:`With a bounded height the heading stays while the rows scroll.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table
      id="control"
      label="Pioneers"
      style="inline-size: calc(var(--pl-spacing) * 80)"
      >\${table("", true)}</pl-table
    >
  \`,
}`,...A.parameters?.docs?.source},description:{story:"Without a caption, `label` names the scroll area.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" style="inline-size: calc(var(--pl-spacing) * 80)"
      >\${table("Pioneers", true)}</pl-table
    >
  \`,
  globals: { dir: "rtl" },
}`,...j.parameters?.docs?.source},description:{story:`Under right-to-left the columns and the scroll origin mirror.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" label="Pioneers">
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
          </tr>
        </thead>
        <tbody>
          <tr data-interactive tabindex="0" id="row-interactive">
            <th scope="row">Ada Lovelace</th>
            <td>Mathematician</td>
          </tr>
          <tr id="row-linked">
            <th scope="row">
              <a href="#grace" data-stretched id="row-link">Grace Hopper</a>
            </th>
            <td>Rear admiral</td>
          </tr>
          <tr id="row-plain">
            <th scope="row">Mary Jackson</th>
            <td>Engineer</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...M.parameters?.docs?.source},description:{story:"A row with `data-interactive`, or a stretched link, tints on hover and rings on focus.",...M.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" striped label="Pioneers">
      <table>
        \${header}
        <tbody>
          \${body(3)}
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...F.parameters?.docs?.source},description:{story:`Even body rows get a faint fill; hover and selection override it.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      style="--pl-table-stripe-background: light-dark(var(--pl-color-muted-5), var(--pl-color-muted-2));"
    >
      <pl-table id="control" striped>
        <table>
          <caption>
            Pioneers
          </caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Role</th>
              <th scope="col">Compare</th>
            </tr>
          </thead>
          <tbody>
            \${people.slice(0, 4).map(
              ([name, role], i) => html\`
                <tr
                  id=\${\`row-\${i + 1}\`}
                  ?data-interactive=\${i === 1 || i === 3}
                  ?data-selected=\${i === 3}
                >
                  <th scope="row">\${name}</th>
                  <td>\${role}</td>
                  <td>
                    <pl-checkbox aria-label=\${\`Compare \${name}\`}></pl-checkbox>
                  </td>
                </tr>
              \`,
            )}
          </tbody>
        </table>
      </pl-table>
    </div>
  \`,
}`,...I.parameters?.docs?.source},description:{story:`A theme-scoped stripe fill can vary by color scheme.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" label="Pioneers">
      <table>
        \${header}
        <tbody>
          <tr id="row-aria" aria-selected="true">
            <th scope="row">Ada Lovelace</th>
            <td>Mathematician</td>
            <td data-numeric>36</td>
          </tr>
          <tr id="row-data" data-selected>
            <th scope="row">Grace Hopper</th>
            <td>Rear admiral</td>
            <td data-numeric>85</td>
          </tr>
          <tr id="row-plain">
            <th scope="row">Mary Jackson</th>
            <td>Engineer</td>
            <td data-numeric>76</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...L.parameters?.docs?.source},description:{story:'`aria-selected="true"` and `data-selected` give the same selection tint.',...L.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{ render: () => links() }`,...z.parameters?.docs?.source},description:{story:`Plain links take the accent and keep an underline at rest and on hover.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () =>
    links("--pl-table-link-decoration: none; --pl-table-link-weight: 700;"),
}`,...B.parameters?.docs?.source},description:{story:`Dedicated record links can use the accent and bold weight without an underline.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" density="compact" label="Pioneers">
      <table>
        \${header}
        <tbody>
          \${body()}
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...V.parameters?.docs?.source},description:{story:'`density="compact"` tightens the row height and padding.',...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" label="Pioneers">
      <table>
        \${header}
        <tbody>
          \${body()}
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...H.parameters?.docs?.source},description:{story:`The default density, for comparison.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" label="Invoices">
      <table>
        <thead>
          <tr>
            <th scope="col">Invoice</th>
            <th scope="col">Status</th>
            <th scope="col">Vendor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              Invoice 2026000418 settled against the October purchase order for
              the warehouse refit, second instalment of four
            </th>
            <td>Approved</td>
            <td>Presto AB</td>
          </tr>
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...U.parameters?.docs?.source},description:{story:`Visually hidden text in a header cell stays inside the scroll area, so the page does not scroll sideways.
A column of short words beside a wide one keeps its words whole.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" label="Pioneers">
      <table style="min-inline-size: calc(var(--pl-spacing) * 150)">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
            <th scope="col">
              <span
                style="position: absolute; inline-size: 1px; block-size: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap"
                >Actions</span
              >
            </th>
          </tr>
        </thead>
        <tbody>
          \${people.map(
            ([name, role]) =>
              html\`<tr>
                <th scope="row">\${name}</th>
                <td>\${role}</td>
                <td><a href="#edit">Edit</a></td>
              </tr>\`,
          )}
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <pl-table id="control" label="Pioneers">
      <table>
        <thead>
          <tr>
            <th scope="col" aria-sort="ascending">
              <button type="button" id="sort-name">Name</button>
            </th>
            <th scope="col" aria-sort="none">
              <button type="button" id="sort-role">Role</button>
            </th>
            <th scope="col" aria-sort="descending" align="end">
              <button type="button" id="sort-age">Age</button>
            </th>
          </tr>
        </thead>
        <tbody>
          \${people.map(
            ([name, role, age]) =>
              html\`<tr>
                <th scope="row">\${name}</th>
                <td>\${role}</td>
                <td align="end">\${age}</td>
              </tr>\`,
          )}
        </tbody>
      </table>
    </pl-table>
  \`,
}`,...G.parameters?.docs?.source},description:{story:"A `th[aria-sort]` holding a button is a sort control; the glyph follows `aria-sort`.",...G.parameters?.docs?.description}}}})))()}q();export{V as Compact,I as CustomStripes,w as Dark,x as Default,S as Glass,E as GroupedHeaders,M as InteractiveRows,A as Labelled,C as Light,B as LinkDecoration,z as Links,D as MergedCells,T as MoreContrast,O as Overflow,b as Playground,H as Regular,j as Rtl,W as ScreenReaderCell,L as SelectedRows,G as SortableHeaders,k as StickyHeader,F as Striped,U as WordWidths,K as __namedExportsOrder,h as default};