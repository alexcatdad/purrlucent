import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{a as l,i as u,n as d,o as f,r as p,t as m}from"./surfaces.css-D_m3KWTT.js";import{n as h}from"./button-CwBVBUmn.js";import{t as g}from"./toolbar-WyQprLDM.js";import{t as _}from"./toggle-group-BAkm_s8a.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),o(),s(),h(),_(),g(),p(),t(),{expect:v}=__STORYBOOK_MODULE_TEST__,y=(e,t,n=!1)=>customElements.define(e,class extends i{static styles=[t,r`
          :host {
            font-family: var(--pl-font-sans);
          }
        `];constructor(){super(),n&&new c(this)}render(){return a`<slot></slot>`}}),customElements.define(`pl-glass-panel-demo`,class extends i{static styles=l;constructor(){super(),new c(this)}render(){return a`<slot></slot>`}}),y(`pl-bar-demo`,m,!0),y(`pl-panel-demo`,l,!0),y(`pl-sheet-demo`,f,!0),y(`pl-list-row-demo`,u),y(`pl-field-demo`,d),b={title:`Foundations/Surfaces`},x=()=>a`
  <pl-bar-demo id="bar">Bar</pl-bar-demo>
  <pl-panel-demo id="panel">Panel</pl-panel-demo>
  <pl-sheet-demo id="sheet">Sheet</pl-sheet-demo>
  <pl-list-row-demo id="list-row">List row</pl-list-row-demo>
  <pl-field-demo id="field"
    ><input aria-label="Name" value="Whiskers"
  /></pl-field-demo>
`,S={render:x},C={render:()=>a`
    <button type="button">Start</button>
    <pl-bar-demo>Bar</pl-bar-demo>
    <pl-panel-demo>Panel</pl-panel-demo>
    <pl-sheet-demo>Sheet</pl-sheet-demo>
    <pl-list-row-demo>List row</pl-list-row-demo>
  `},w={render:()=>a`<div
      pl-texture="fine-grid"
      style="padding: 16px; --pl-texture-background: repeating-conic-gradient(#000 0 25%, #fff 0 50%) 0 0 / 24px 24px"
    >
      ${x()}
    </div>`,globals:{material:`glass`}},T=`display: grid; gap: 16px; padding: 48px 16px; --pl-texture-background: linear-gradient(120deg, #fff 0 28%, #e9a23b 28% 46%, #457b9d 46% 64%, #1d3557 64% 82%, #fff 82%)`,E={render:()=>a`
    <div pl-texture="fine-grid" style=${T}>
      <pl-bar-demo id="clear-bar" pl-glass="clear">
        <pl-button>Play</pl-button>
        0:42 of 3:10
      </pl-bar-demo>
      <pl-panel-demo id="clear-panel" pl-glass="clear"
        >Captions: English</pl-panel-demo
      >
    </div>
  `,globals:{material:`glass`}},D={render:()=>a`
    <div
      pl-material="glass"
      style="--pl-material-tint: var(--pl-color-hot-pink); --pl-material-tint-strength: 18%"
    >
      ${x()}
    </div>
  `,globals:{material:`glass`}},O=`%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20560%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%3Cpattern%20id%3D%22s%22%20width%3D%2214%22%20height%3D%2214%22%20patternUnits%3D%22userSpaceOnUse%22%20patternTransform%3D%22rotate(35)%22%3E%3Crect%20width%3D%223%22%20height%3D%2214%22%20fill%3D%22%231d1b1e%22%20fill-opacity%3D%22.16%22%2F%3E%3C%2Fpattern%3E%3Cpattern%20id%3D%22c%22%20width%3D%2240%22%20height%3D%2240%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Crect%20width%3D%2240%22%20height%3D%2240%22%20fill%3D%22%23f7f6f7%22%2F%3E%3Crect%20width%3D%2220%22%20height%3D%2220%22%20fill%3D%22%231d1b1e%22%2F%3E%3Crect%20x%3D%2220%22%20y%3D%2220%22%20width%3D%2220%22%20height%3D%2220%22%20fill%3D%22%231d1b1e%22%2F%3E%3C%2Fpattern%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ffc2df%22%2F%3E%3Cstop%20offset%3D%22.45%22%20stop-color%3D%22%23ffd59a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%239fe3d0%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22560%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22560%22%20fill%3D%22url(%23s)%22%2F%3E%3Crect%20x%3D%22470%22%20y%3D%22300%22%20width%3D%22260%22%20height%3D%22200%22%20fill%3D%22url(%23c)%22%2F%3E%3Ccircle%20cx%3D%22170%22%20cy%3D%22150%22%20r%3D%22130%22%20fill%3D%22%23ff69b4%22%2F%3E%3Ccircle%20cx%3D%221030%22%20cy%3D%22120%22%20r%3D%22110%22%20fill%3D%22%237b5cff%22%2F%3E%3Ccircle%20cx%3D%22380%22%20cy%3D%22470%22%20r%3D%22120%22%20fill%3D%22%23e9a23b%22%2F%3E%3Ccircle%20cx%3D%22900%22%20cy%3D%22440%22%20r%3D%22140%22%20fill%3D%22%232d7a4f%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22120%22%20r%3D%2270%22%20fill%3D%22%23e03e2d%22%2F%3E%3Ctext%20x%3D%22600%22%20y%3D%22330%22%20text-anchor%3D%22middle%22%20font-family%3D%22system-ui%2C%20sans-serif%22%20font-size%3D%22190%22%20font-weight%3D%22800%22%20fill%3D%22%231d1b1e%22%20fill-opacity%3D%22.85%22%20letter-spacing%3D%22-8%22%3Epurrlucent%3C%2Ftext%3E%3C%2Fsvg%3E`,k={render:()=>a`
    <div
      pl-texture="fine-grid"
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); min-block-size: 460px; border-radius: var(--pl-radius-panel); overflow: hidden; --pl-texture-background: linear-gradient(light-dark(transparent, rgb(0 0 0 / 55%)), light-dark(transparent, rgb(0 0 0 / 55%))), url('data:image/svg+xml;utf8,${O}') center / cover"
    >
      <div></div>
      <div
        style="display: grid; align-content: start; gap: 18px; padding: 20px; min-inline-size: 0"
      >
        <pl-toolbar label="Mail" floating size="md">
          <pl-button variant="ghost">Inbox</pl-button>
          <pl-button variant="ghost">Flagged</pl-button>
          <pl-button variant="ghost">Sent</pl-button>
        </pl-toolbar>
        <pl-glass-panel-demo style="display: grid; gap: 6px; padding: 16px">
          <strong>Trip itinerary</strong>
          <span
            >Train on Friday, coast walk on Saturday, market on Sunday.</span
          >
          <span style="display: flex; gap: 8px; margin-block-start: 6px">
            <pl-button variant="primary">Reply</pl-button>
            <pl-button>Forward</pl-button>
          </span>
        </pl-glass-panel-demo>
        <span
          style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px"
        >
          <pl-button
            icon
            aria-label="Add"
            style="inline-size: 56px; block-size: 56px; min-block-size: 56px"
            >+</pl-button
          >
          <pl-button
            icon
            aria-label="Like"
            style="inline-size: 56px; block-size: 56px; min-block-size: 56px"
            >&#9829;</pl-button
          >
          <pl-toggle-group label="Calendar range">
            <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
            <pl-toggle-group-item value="week" selected
              >Week</pl-toggle-group-item
            >
            <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
          </pl-toggle-group>
        </span>
      </div>
    </div>
  `,globals:{material:`glass`}},A={render:x,globals:{material:`glass`,theme:`dark`,contrast:`more`,dir:`rtl`},play:()=>{let e=document.documentElement;v(e.getAttribute(`pl-material`)).toBe(`glass`),v(e.getAttribute(`data-theme`)).toBe(`dark`),v(e.getAttribute(`data-contrast`)).toBe(`more`),v(e.getAttribute(`dir`)).toBe(`rtl`)}},j=[`dots`,`soft-bands`,`fine-grain`,`fluted-lines`,`contours`,`color-glow`,`fine-grid`,`soft-waves`],M={globals:{material:`glass`},args:{drift:!1,fade:`default`},argTypes:{drift:{control:`boolean`},fade:{control:`select`,options:[`default`,`corner`,`none`]}},render:({drift:e,fade:t})=>a` <div style="display:grid;gap:var(--pl-space-4)">
      ${j.map(n=>a` <section>
            <h3>${n}</h3>
            <div
              style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--pl-space-2)"
            >
              ${[`light`,`dark`].map(r=>a` <div
                    pl-texture=${n}
                    pl-texture-motion=${e?`drift`:`none`}
                    style=${`color-scheme:${r};padding:var(--pl-space-6);background-color:var(--pl-color-surface-canvas);color:var(--pl-color-foreground);border-radius:var(--pl-radius-panel);${t==="default"?``:`--pl-texture-fade:${t===`none`?`none`:`linear-gradient(to top left,black,transparent 75%)`}`}`}
                  >
                    <span>${r}</span>
                    <pl-toolbar floating size="md" label="Collection"
                      ><pl-toolbar-title
                        >Collection</pl-toolbar-title
                      ></pl-toolbar
                    >
                  </div>`)}
            </div>
          </section>`)}
    </div>`},N=[`Default`,`TextOnly`,`PatternedBackdrop`,`Clear`,`Tinted`,`OverAPicture`,`Glass`,`BackgroundTextures`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ render }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <button type="button">Start</button>
    <pl-bar-demo>Bar</pl-bar-demo>
    <pl-panel-demo>Panel</pl-panel-demo>
    <pl-sheet-demo>Sheet</pl-sheet-demo>
    <pl-list-row-demo>List row</pl-list-row-demo>
  \`,
}`,...C.parameters?.docs?.source},description:{story:`The text surfaces without the field's text input, for real screen readers.
A focused text input puts NVDA into focus mode, which stops reading the page,
and a page with nothing focusable lets Guidepup's Tab move NVDA into the
browser toolbar, so the story starts with one plain button.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    html\`<div
      pl-texture="fine-grid"
      style="padding: 16px; --pl-texture-background: repeating-conic-gradient(#000 0 25%, #fff 0 50%) 0 0 / 24px 24px"
    >
      \${render()}
    </div>\`,
  globals: { material: "glass" },
}`,...w.parameters?.docs?.source},description:{story:`The surfaces over a high-contrast checkerboard, the hardest backdrop for text and edges.`,...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div pl-texture="fine-grid" style=\${media}>
      <pl-bar-demo id="clear-bar" pl-glass="clear">
        <pl-button>Play</pl-button>
        0:42 of 3:10
      </pl-bar-demo>
      <pl-panel-demo id="clear-panel" pl-glass="clear"
        >Captions: English</pl-panel-demo
      >
    </div>
  \`,
  globals: { material: "glass" },
}`,...E.parameters?.docs?.source},description:{story:`pl-glass="clear": a dark film over a dimmed backdrop, with light text, for controls over photos and video.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      pl-material="glass"
      style="--pl-material-tint: var(--pl-color-hot-pink); --pl-material-tint-strength: 18%"
    >
      \${render()}
    </div>
  \`,
  globals: { material: "glass" },
}`,...D.parameters?.docs?.source},description:{story:`A tint mixed into the glass fill, set on a pl-material="glass" element. Apple tints glass sparingly.`,...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      pl-texture="fine-grid"
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); min-block-size: 460px; border-radius: var(--pl-radius-panel); overflow: hidden; --pl-texture-background: linear-gradient(light-dark(transparent, rgb(0 0 0 / 55%)), light-dark(transparent, rgb(0 0 0 / 55%))), url('data:image/svg+xml;utf8,\${scene}') center / cover"
    >
      <div></div>
      <div
        style="display: grid; align-content: start; gap: 18px; padding: 20px; min-inline-size: 0"
      >
        <pl-toolbar label="Mail" floating size="md">
          <pl-button variant="ghost">Inbox</pl-button>
          <pl-button variant="ghost">Flagged</pl-button>
          <pl-button variant="ghost">Sent</pl-button>
        </pl-toolbar>
        <pl-glass-panel-demo style="display: grid; gap: 6px; padding: 16px">
          <strong>Trip itinerary</strong>
          <span
            >Train on Friday, coast walk on Saturday, market on Sunday.</span
          >
          <span style="display: flex; gap: 8px; margin-block-start: 6px">
            <pl-button variant="primary">Reply</pl-button>
            <pl-button>Forward</pl-button>
          </span>
        </pl-glass-panel-demo>
        <span
          style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px"
        >
          <pl-button
            icon
            aria-label="Add"
            style="inline-size: 56px; block-size: 56px; min-block-size: 56px"
            >+</pl-button
          >
          <pl-button
            icon
            aria-label="Like"
            style="inline-size: 56px; block-size: 56px; min-block-size: 56px"
            >&#9829;</pl-button
          >
          <pl-toggle-group label="Calendar range">
            <pl-toggle-group-item value="day">Day</pl-toggle-group-item>
            <pl-toggle-group-item value="week" selected
              >Week</pl-toggle-group-item
            >
            <pl-toggle-group-item value="month">Month</pl-toggle-group-item>
          </pl-toggle-group>
        </span>
      </div>
    </div>
  \`,
  globals: { material: "glass" },
}`,...k.parameters?.docs?.source},description:{story:`Glass over a picture: a floating bar, a panel and round buttons that
refract (in Chromium) over stripes, letters and a checkerboard.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render,
  globals: { material: "glass", theme: "dark", contrast: "more", dir: "rtl" },
  // Doubles as the check that every Storybook global reaches the document root.
  play: () => {
    const root = document.documentElement;
    expect(root.getAttribute("pl-material")).toBe("glass");
    expect(root.getAttribute("data-theme")).toBe("dark");
    expect(root.getAttribute("data-contrast")).toBe("more");
    expect(root.getAttribute("dir")).toBe("rtl");
  },
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  globals: { material: "glass" },
  args: { drift: false, fade: "default" },
  argTypes: {
    drift: { control: "boolean" },
    fade: { control: "select", options: ["default", "corner", "none"] },
  },
  render: ({ drift, fade }) =>
    html\` <div style="display:grid;gap:var(--pl-space-4)">
      \${textures.map(
        (texture) =>
          html\` <section>
            <h3>\${texture}</h3>
            <div
              style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--pl-space-2)"
            >
              \${["light", "dark"].map(
                (theme) =>
                  html\` <div
                    pl-texture=\${texture}
                    pl-texture-motion=\${drift ? "drift" : "none"}
                    style=\${\`color-scheme:\${theme};padding:var(--pl-space-6);background-color:var(--pl-color-surface-canvas);color:var(--pl-color-foreground);border-radius:var(--pl-radius-panel);\${fade === "default" ? "" : \`--pl-texture-fade:\${fade === "none" ? "none" : "linear-gradient(to top left,black,transparent 75%)"}\`}\`}
                  >
                    <span>\${theme}</span>
                    <pl-toolbar floating size="md" label="Collection"
                      ><pl-toolbar-title
                        >Collection</pl-toolbar-title
                      ></pl-toolbar
                    >
                  </div>\`,
              )}
            </div>
          </section>\`,
      )}
    </div>\`,
}`,...M.parameters?.docs?.source},description:{story:`Compare the same glass toolbar over each texture in light and dark.`,...M.parameters?.docs?.description}}}})))()}P();export{M as BackgroundTextures,E as Clear,S as Default,A as Glass,k as OverAPicture,w as PatternedBackdrop,C as TextOnly,D as Tinted,N as __namedExportsOrder,b as default};