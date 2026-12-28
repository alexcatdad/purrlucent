import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";var r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),r={title:`Foundations/Tokens`},i=e=>{let t=new Set,n=r=>{for(let i of r)if(i instanceof CSSStyleRule){if(i.selectorText.replace(/,\s*\[pl-material="solid"\]/,``)===`:root`)for(let n of i.style)n.startsWith(e)&&t.add(n)}else`cssRules`in i&&n(i.cssRules)};for(let e of document.styleSheets)try{n(e.cssRules)}catch{}return[...t]},a=`font: var(--pl-text-xs) / var(--pl-leading-normal) var(--pl-font-mono); overflow-wrap: anywhere;`,o=`display: grid; gap: var(--pl-space-2); padding: var(--pl-space-4); font-family: var(--pl-font-sans);`,s=`display: flex; flex-wrap: wrap; gap: var(--pl-space-4); align-items: end;`,c=`border: 1px solid var(--pl-color-border);`,l=(e,n)=>t`
  <figure
    style="margin: 0; display: grid; gap: var(--pl-space-1); justify-items: start;"
  >
    ${n}
    <figcaption style=${a}>${e}</figcaption>
  </figure>
`,u=e=>t`
  <div
    style="color-scheme: ${e}; background: var(--pl-color-background); color: var(--pl-color-foreground); padding: var(--pl-space-4); font-family: var(--pl-font-sans);"
  >
    <p style="margin: 0 0 var(--pl-space-3); font-weight: 600;">${e}</p>
    <div style=${s}>
      ${i(`--pl-color-`).map(e=>t`
          <div data-swatch style="inline-size: calc(var(--pl-spacing) * 24);">
            ${l(e.replace(`--pl-color-`,``),t`<div
                style="${c} inline-size: 100%; block-size: var(--pl-space-8); background: var(${e});"
              ></div>`)}
          </div>
        `)}
    </div>
  </div>
`,d={render:()=>t`
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(calc(var(--pl-spacing) * 80), 1fr));"
    >
      ${u(`light`)} ${u(`dark`)}
    </div>
  `},f={render:()=>t`
    <div style=${o}>
      ${i(`--pl-space-`).map(e=>t`
          <div
            style="display: flex; align-items: center; gap: var(--pl-space-3);"
          >
            <div
              style="background: var(--pl-color-accent); block-size: var(--pl-space-3); inline-size: var(${e});"
            ></div>
            <span style=${a}>${e}</span>
          </div>
        `)}
    </div>
  `},p={render:()=>t`
    <div style="${o} ${s}">
      ${i(`--pl-radius`).map(e=>l(e,t`<div
            style="${c} inline-size: var(--pl-size-xl); block-size: var(--pl-size-xl); background: var(--pl-color-surface); border-radius: var(${e});"
          ></div>`))}
    </div>
  `},m={render:()=>t`
    <div style="${o} ${s}">
      ${[...i(`--pl-size-`),...i(`--pl-touch-min`)].map(e=>l(e,t`<div
            style="${c} inline-size: var(${e}); block-size: var(${e}); background: var(--pl-color-surface);"
          ></div>`))}
    </div>
  `},h={render:()=>t`
    <div style=${o}>
      ${i(`--pl-text-`).map(e=>t`
          <div style=${s}>
            ${i(`--pl-leading-`).map(n=>t`
                <div style="inline-size: calc(var(--pl-spacing) * 40);">
                  <p
                    style="margin: 0; font-size: var(${e}); line-height: var(${n});"
                  >
                    Quick foxes jump over lazy dogs, again and again.
                  </p>
                  <span style=${a}>${e} / ${n}</span>
                </div>
              `)}
          </div>
        `)}
    </div>
  `},g={render:()=>t`
    <div style="${o} ${s}">
      ${i(`--pl-icon-`).map(e=>l(e,t`<div
            style="inline-size: var(${e}); block-size: var(${e}); background: var(--pl-color-accent);"
          ></div>`))}
    </div>
  `},_=[`bar`,`sidebar`,`panel`,`sheet`],v={render:()=>t`
    <div style="${o} max-inline-size: calc(var(--pl-spacing) * 100);">
      ${_.map(e=>t`
          <div
            id=${e===`bar`?`bar`:`material-${e}`}
            style="padding: var(--pl-space-4); font-family: var(--pl-font-sans); color: var(--pl-color-foreground); background: var(--pl-material-${e}); backdrop-filter: var(--pl-material-${e}-filter); box-shadow: var(--pl-material-edge);"
          >
            ${e}
          </div>
        `)}
      <div
        id="material-control"
        style="padding: var(--pl-space-3); font-family: var(--pl-font-sans); color: var(--pl-color-foreground); background: var(--pl-material-control); backdrop-filter: var(--pl-material-control-filter); box-shadow: var(--pl-material-edge), var(--pl-elevation-control); border-radius: var(--pl-radius-full); inline-size: max-content;"
      >
        control
      </div>
    </div>
  `,globals:{material:`glass`}},y={render:()=>t`
    <div style="${o} ${s}">
      ${i(`--pl-blur-`).map(e=>l(e,t`<div
            data-blur
            style="inline-size: calc(var(--pl-spacing) * 40); block-size: var(--pl-size-xl); box-shadow: var(--pl-material-edge); backdrop-filter: blur(var(${e}));"
          ></div>`))}
    </div>
  `,globals:{material:`glass`}},b={render:()=>t`
    <div style="${o} ${s}">
      ${i(`--pl-elevation-`).map(e=>l(e,t`<div
            style="inline-size: calc(var(--pl-spacing) * 30); block-size: var(--pl-size-xl); background: var(--pl-color-surface); box-shadow: var(${e});"
          ></div>`))}
    </div>
  `},x={render:()=>t`
    <style>
      @keyframes pl-token-slide {
        to {
          inset-inline-start: calc(100% - var(--pl-icon-md));
        }
      }
      [data-dot] {
        position: absolute;
        inset-inline-start: 0;
        inline-size: var(--pl-icon-md);
        block-size: var(--pl-icon-md);
        border-radius: var(--pl-radius-full);
        background: var(--pl-color-accent);
        animation: pl-token-slide var(--duration) var(--pl-ease-out) infinite
          alternate;
      }
      @media (prefers-reduced-motion: reduce) {
        [data-dot] {
          animation-play-state: paused;
        }
      }
    </style>
    <div style=${o}>
      ${i(`--pl-duration`).map(e=>t`
          <div style="display: grid; gap: var(--pl-space-1);">
            <span style=${a}>${e}</span>
            <div
              style="position: relative; block-size: var(--pl-icon-md); ${c}"
            >
              <span data-dot style="--duration: var(${e});"></span>
            </div>
          </div>
        `)}
    </div>
  `},S=[`Colors`,`Spacing`,`Radii`,`Sizes`,`Text`,`Icons`,`Materials`,`Blur`,`Elevation`,`Motion`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(calc(var(--pl-spacing) * 80), 1fr));"
    >
      \${scheme("light")} \${scheme("dark")}
    </div>
  \`,
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style=\${list}>
      \${tokens("--pl-space-").map(
        (token) => html\`
          <div
            style="display: flex; align-items: center; gap: var(--pl-space-3);"
          >
            <div
              style="background: var(--pl-color-accent); block-size: var(--pl-space-3); inline-size: var(\${token});"
            ></div>
            <span style=\${label}>\${token}</span>
          </div>
        \`,
      )}
    </div>
  \`,
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="\${list} \${grid}">
      \${tokens("--pl-radius").map((token) =>
        cell(
          token,
          html\`<div
            style="\${box} inline-size: var(--pl-size-xl); block-size: var(--pl-size-xl); background: var(--pl-color-surface); border-radius: var(\${token});"
          ></div>\`,
        ),
      )}
    </div>
  \`,
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="\${list} \${grid}">
      \${[...tokens("--pl-size-"), ...tokens("--pl-touch-min")].map((token) =>
        cell(
          token,
          html\`<div
            style="\${box} inline-size: var(\${token}); block-size: var(\${token}); background: var(--pl-color-surface);"
          ></div>\`,
        ),
      )}
    </div>
  \`,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style=\${list}>
      \${tokens("--pl-text-").map(
        (size) => html\`
          <div style=\${grid}>
            \${tokens("--pl-leading-").map(
              (leading) => html\`
                <div style="inline-size: calc(var(--pl-spacing) * 40);">
                  <p
                    style="margin: 0; font-size: var(\${size}); line-height: var(\${leading});"
                  >
                    Quick foxes jump over lazy dogs, again and again.
                  </p>
                  <span style=\${label}>\${size} / \${leading}</span>
                </div>
              \`,
            )}
          </div>
        \`,
      )}
    </div>
  \`,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="\${list} \${grid}">
      \${tokens("--pl-icon-").map((token) =>
        cell(
          token,
          html\`<div
            style="inline-size: var(\${token}); block-size: var(\${token}); background: var(--pl-color-accent);"
          ></div>\`,
        ),
      )}
    </div>
  \`,
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="\${list} max-inline-size: calc(var(--pl-spacing) * 100);">
      \${materials.map(
        (name) => html\`
          <div
            id=\${name === "bar" ? "bar" : \`material-\${name}\`}
            style="padding: var(--pl-space-4); font-family: var(--pl-font-sans); color: var(--pl-color-foreground); background: var(--pl-material-\${name}); backdrop-filter: var(--pl-material-\${name}-filter); box-shadow: var(--pl-material-edge);"
          >
            \${name}
          </div>
        \`,
      )}
      <div
        id="material-control"
        style="padding: var(--pl-space-3); font-family: var(--pl-font-sans); color: var(--pl-color-foreground); background: var(--pl-material-control); backdrop-filter: var(--pl-material-control-filter); box-shadow: var(--pl-material-edge), var(--pl-elevation-control); border-radius: var(--pl-radius-full); inline-size: max-content;"
      >
        control
      </div>
    </div>
  \`,
  globals: { material: "glass" },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="\${list} \${grid}">
      \${tokens("--pl-blur-").map((token) =>
        cell(
          token,
          html\`<div
            data-blur
            style="inline-size: calc(var(--pl-spacing) * 40); block-size: var(--pl-size-xl); box-shadow: var(--pl-material-edge); backdrop-filter: blur(var(\${token}));"
          ></div>\`,
        ),
      )}
    </div>
  \`,
  globals: { material: "glass" },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="\${list} \${grid}">
      \${tokens("--pl-elevation-").map((token) =>
        cell(
          token,
          html\`<div
            style="inline-size: calc(var(--pl-spacing) * 30); block-size: var(--pl-size-xl); background: var(--pl-color-surface); box-shadow: var(\${token});"
          ></div>\`,
        ),
      )}
    </div>
  \`,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <style>
      @keyframes pl-token-slide {
        to {
          inset-inline-start: calc(100% - var(--pl-icon-md));
        }
      }
      [data-dot] {
        position: absolute;
        inset-inline-start: 0;
        inline-size: var(--pl-icon-md);
        block-size: var(--pl-icon-md);
        border-radius: var(--pl-radius-full);
        background: var(--pl-color-accent);
        animation: pl-token-slide var(--duration) var(--pl-ease-out) infinite
          alternate;
      }
      @media (prefers-reduced-motion: reduce) {
        [data-dot] {
          animation-play-state: paused;
        }
      }
    </style>
    <div style=\${list}>
      \${tokens("--pl-duration").map(
        (token) => html\`
          <div style="display: grid; gap: var(--pl-space-1);">
            <span style=\${label}>\${token}</span>
            <div
              style="position: relative; block-size: var(--pl-icon-md); \${box}"
            >
              <span data-dot style="--duration: var(\${token});"></span>
            </div>
          </div>
        \`,
      )}
    </div>
  \`,
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Blur,d as Colors,b as Elevation,g as Icons,v as Materials,x as Motion,p as Radii,m as Sizes,f as Spacing,h as Text,S as __namedExportsOrder,r as default};