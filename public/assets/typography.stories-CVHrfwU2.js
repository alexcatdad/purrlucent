import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{i as a,t as o}from"./isolate-Dw2Yrcnw.js";import{n as s,t as c}from"./typography.css-B9aLwmWy.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),o(),c(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=s.styleSheet,document.adoptedStyleSheets.includes(u)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,u]),d=new CSSStyleSheet,d.replaceSync(a(`.pl-prose`)),document.adoptedStyleSheets.includes(d)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,d]),f={title:`Foundations/Typography`},p=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20320%20120%22%3E%3Crect%20width%3D%22320%22%20height%3D%22120%22%20fill%3D%22%23cfe3f5%22%2F%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%2264%22%20r%3D%2234%22%20fill%3D%22%235b7fa6%22%2F%3E%3Cpath%20d%3D%22M132%2044%20138%2016%20156%2034ZM188%2044%20182%2016%20164%2034Z%22%20fill%3D%22%235b7fa6%22%2F%3E%3C%2Fsvg%3E`,m=[[`Foreground`,`--pl-color-foreground`],[`Muted foreground`,`--pl-color-muted-foreground`],[`Accent text`,`--pl-color-accent-text`],[`Destructive text`,`--pl-color-destructive-text`]],h=()=>r`
  <article class="pl-prose" id="prose">
    <h1>Caring for a cat</h1>
    <p class="lead">
      A cat needs food, water and a quiet place to rest. This guide covers the
      first week.
    </p>
    <p>
      A cat needs <strong>food</strong>, water and a quiet place to rest. Read
      the <a href="#care">care notes</a> before the first day, and keep
      <code>vet-contact.txt</code> close. For more, see
      <a href="https://example.com/cats" rel="noreferrer">an outside guide</a>,
      or the <a href="">page you are on</a>.
    </p>
    <h2>Text styles</h2>
    <h3>Third level</h3>
    <h4>Fourth level</h4>
    <h5>Fifth level</h5>
    <h6>Sixth level</h6>
    <p>
      Text can be <strong>strong</strong>, <em>emphasized</em> or
      <strong><em>both</em></strong
      >. Use <mark>mark</mark> to highlight, <del>del</del> for removed and
      <ins>ins</ins> for added text, and <s>s</s> for what no longer applies.
      Water is H<sub>2</sub>O and a cat has nine lives<sup>1</sup>. The
      <abbr title="Veterinarian">vet</abbr> said, <q>Keep calm.</q> See
      <cite>The Cat Handbook</cite>, press <kbd>Space</kbd> to play, and book
      for <time datetime="2026-11-24">24 November 2026</time>.
      <small>Small print belongs in small type.</small>
    </p>
    <h2>Daily routine</h2>
    <ul>
      <li>Fresh water in the morning.</li>
      <li>
        Two meals a day:
        <ul>
          <li>Breakfast</li>
          <li>Dinner</li>
        </ul>
      </li>
      <li>Play for ten minutes.</li>
    </ul>
    <ol>
      <li>Open the tin.</li>
      <li>
        Serve the food.
        <ol>
          <li>Wash the bowl.</li>
          <li>Fill it.</li>
        </ol>
      </li>
    </ol>
    <dl>
      <dt>Wet food</dt>
      <dd>Served in the morning.</dd>
      <dt>Dry food</dt>
      <dd>Served in the evening.</dd>
    </dl>
    <blockquote>
      <p>A cat sleeps for most of the day, and that is normal.</p>
      <footer>The vet, <cite>Cat Handbook</cite></footer>
    </blockquote>
    <h3>Meals</h3>
    <table>
      <caption>
        Feeding times and amounts.
      </caption>
      <thead>
        <tr>
          <th>Time</th>
          <th>Food</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Morning</td>
          <td>Wet food</td>
          <td>One tin</td>
        </tr>
        <tr>
          <td>Evening</td>
          <td>Dry food</td>
          <td>One scoop</td>
        </tr>
      </tbody>
    </table>
    <h4>Notes</h4>
    <p>Wash the bowls after every meal.</p>
    <pre><code>feed --cat Miso
  --food wet
  --amount 1</code></pre>
    <figure>
      <img src=${p} alt="A grey cat face on a pale blue background" />
      <figcaption>Miso waits for breakfast.</figcaption>
    </figure>
    <hr />
    <address>
      Purrlucent Cat Clinic<br />
      1 Whisker Lane<br />
      Catford
    </address>
    <details>
      <summary>When to call the vet</summary>
      <p>Call if your cat stops eating for a day.</p>
    </details>
    <h2>Text colors</h2>
    <ul>
      ${m.map(([e,t])=>r`<li><span style="color: var(${t})">${e}</span></li>`)}
    </ul>
  </article>
`,g={render:h},_={render:h,globals:{theme:`dark`}},v={render:h,globals:{dir:`rtl`}},y={render:()=>r`<div style="background: var(--pl-color-background)">${h()}</div>`,globals:{material:`glass`,theme:`dark`,contrast:`more`},play:()=>{l(document.documentElement.getAttribute(`pl-material`)).toBe(`glass`)}},b=[`Default`,`Dark`,`Rtl`,`Glass`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ render, globals: { theme: "dark" } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ render, globals: { dir: "rtl" } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  // Prose is content: it sits on a solid page surface, not on the glass backdrop.
  render: () =>
    html\`<div style="background: var(--pl-color-background)">\${render()}</div>\`,
  globals: { material: "glass", theme: "dark", contrast: "more" },
  play: () => {
    expect(document.documentElement.getAttribute("pl-material")).toBe("glass");
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Dark,g as Default,y as Glass,v as Rtl,b as __namedExportsOrder,f as default};