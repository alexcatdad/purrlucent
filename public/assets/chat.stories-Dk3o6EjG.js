import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,n,s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,r as o}from"./iframe-Cod5QeOj.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{t as l}from"./spinner-CRv1mkLS.js";import{t as u}from"./attachment-wRe7Rp0t.js";import{t as d}from"./avatar-tE_dAI21.js";import{t as f}from"./bubble-8tkDM-m5.js";import{n as p,t as m}from"./repeat-BQ_CvqZW.js";import{t as h}from"./empty-DmfiOnNX.js";import{t as g}from"./marker-Cin1H91G.js";import{t as _}from"./message-scroller-BtFyqF0B.js";import{t as v}from"./message-BJMQ6CLO.js";import{t as y}from"./prompt-input-DsTh8GL7.js";var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{a(),s(),i(),m(),u(),d(),f(),h(),g(),_(),v(),y(),l(),b={title:`Patterns/Chat`},x=`Here is a short answer, streamed one word at a time so you can watch the transcript follow the live edge. The notes read well. Two lines could be tighter, and the changelog still needs the date of the release. Press Stop at any time to end the reply early.`,S=1e3,C=40,w=r`<svg slot="media" viewBox="0 0 24 24" aria-hidden="true">
  <g
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
  >
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path
      d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2"
    />
  </g>
</svg>`,T=r`<pl-avatar
  slot="avatar"
  name="Purr Assistant"
></pl-avatar>`,E=r`<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linejoin="round"
  />
</svg>`,D=[{id:`s-today`,kind:`seed`,body:r`<pl-marker variant="separator">Today</pl-marker>`},{id:`s-ask`,kind:`seed`,anchor:!0,body:r`<pl-message-group label="You">
      <pl-message align="end">
        <pl-bubble align="end"
          ><bdi
            >Can you review the release notes before I publish?</bdi
          ></pl-bubble
        >
      </pl-message>
      <pl-message align="end">
        <pl-bubble align="end"
          ><bdi>I attached the draft and the checklist.</bdi></pl-bubble
        >
        <pl-attachment-group label="Attachments">
          <pl-attachment size="sm" state="uploading">
            ${w}
            <span slot="title">Checklist.md</span>
            <span slot="description">Uploading, 40%</span>
          </pl-attachment>
          <pl-attachment size="sm" state="done">
            ${w}
            <span slot="title">Release notes.md</span>
            <span slot="description">Markdown, 3 KB</span>
          </pl-attachment>
        </pl-attachment-group>
      </pl-message>
    </pl-message-group>`},{id:`s-review`,kind:`seed`,body:r`<pl-message-group label="Assistant">
      <pl-message>
        ${T}
        <pl-bubble variant="ghost">
          <div class="prose" dir="ltr">
            <p>
              The notes are clear and the order is right. Two changes before you
              publish:
            </p>
            <p>
              Name the breaking change in the first line, and add the release
              date to the changelog. Then tag and publish:
            </p>
            <pre><code>bun run build
bun publish</code></pre>
          </div>
        </pl-bubble>
      </pl-message>
    </pl-message-group>`},{id:`s-thanks`,kind:`seed`,anchor:!0,body:r`<pl-message-group label="You">
      <pl-message align="end">
        <pl-bubble align="end"
          ><bdi>Thanks, that is clearer.</bdi>
          <pl-bubble-reactions slot="reactions" align="start" label="1 like"
            >👍 1</pl-bubble-reactions
          >
        </pl-bubble>
      </pl-message>
    </pl-message-group>`},{id:`s-welcome`,kind:`seed`,body:r`<pl-message-group label="Assistant">
      <pl-message>
        ${T}
        <pl-bubble variant="ghost"
          ><p dir="ltr">Glad it helps. Tell me when it ships.</p></pl-bubble
        >
      </pl-message>
    </pl-message-group>`}],O=x.split(` `).slice(0,15).join(` `),k={conversation:D,streaming:[...D,{id:`p-ask`,kind:`me`,text:`Can you check the changelog too?`},{id:`p-reply`,kind:`reply`,text:O,thinking:!1}],empty:[]},A=class extends n{static properties={seed:{},draft:{},rows:{state:!0},busy:{state:!0}};#e=0;#t=0;#n=``;constructor(){super(),new c(this),this.seed=`empty`,this.draft=``,this.rows=[],this.busy=!1}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.#t)}willUpdate(e){e.has(`seed`)&&(this.rows=k[this.seed??`empty`]??[],this.busy=this.seed===`streaming`)}#r(e,t){this.rows=this.rows.map(n=>n.id===e?{...n,...t}:n)}#i=e=>{let{value:t}=e.detail,n=++this.#e;this.#n=`r${n}`,this.rows=[...this.rows,{id:`m${n}`,kind:`me`,text:t},{id:this.#n,kind:`reply`,text:``,thinking:!0}],this.busy=!0,this.#t=window.setTimeout(()=>this.#a(0),S)};#a(e){let t=x.split(` `),n=e+1;this.#r(this.#n,{text:t.slice(0,n).join(` `),thinking:!1}),n<t.length?this.#t=window.setTimeout(()=>this.#a(n),C):this.busy=!1}#o=()=>{clearTimeout(this.#t),this.busy=!1;let e=this.rows.find(e=>e.id===this.#n);e?.kind===`reply`&&e.thinking&&(this.rows=this.rows.map(e=>e.id===this.#n?{id:e.id,kind:`note`,text:`Stopped`}:e))};#s(e){switch(e.kind){case`seed`:return e.body;case`me`:return r`<pl-message-group label="You">
          <pl-message align="end">
            <pl-bubble align="end"
              ><span class="sent" dir="ltr">${e.text}</span></pl-bubble
            >
          </pl-message>
        </pl-message-group>`;case`note`:return r`<pl-marker>${e.text}</pl-marker>`;case`reply`:return e.thinking?r`<pl-marker shimmer role="status">
              <pl-spinner slot="icon" size="sm" label="Working"></pl-spinner>
              Thinking…
            </pl-marker>`:r`<pl-message-group label="Assistant">
              <pl-message>
                ${T}
                <pl-bubble variant="ghost"
                  ><p dir="ltr">${e.text}</p></pl-bubble
                >
              </pl-message>
            </pl-message-group>`}}render(){return r`${this.rows.length?r`<pl-message-scroller
              auto-scroll
              default-scroll-position="end"
              ?busy=${this.busy}
            >
              ${p(this.rows,e=>e.id,e=>r`<pl-message-scroller-item
                    message-id=${e.id}
                    ?scroll-anchor=${e.kind===`me`||e.kind===`seed`&&e.anchor}
                    >${this.#s(e)}</pl-message-scroller-item
                  >`)}
            </pl-message-scroller>`:r`<div class="empty">
              <pl-empty>
                ${E}
                <strong slot="title">Start a conversation</strong>
                <span slot="description"
                  >Ask a question below. The reply streams in here.</span
                >
              </pl-empty>
            </div>`}
      <div class="composer">
        <pl-prompt-input
          label="Message"
          placeholder="Ask anything"
          value=${this.draft}
          ?busy=${this.busy}
          @pl-submit=${this.#i}
          @pl-stop=${this.#o}
        ></pl-prompt-input>
      </div>`}static styles=t`
    :host {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      block-size: calc(var(--pl-spacing) * 172);
      inline-size: min(100%, calc(var(--pl-spacing) * 180));
      margin-inline: auto;
      border: 1px solid var(--pl-color-border);
      border-radius: var(--pl-radius-panel);
      ${o}
      color: var(--pl-color-foreground);
      font: 400 var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);
    }

    pl-message-scroller,
    .empty {
      flex: 1 1 0;
      min-block-size: 0;
    }

    .empty {
      display: grid;
      place-items: center;
      padding: var(--pl-space-4);
    }

    .composer {
      padding: var(--pl-space-2) var(--pl-space-4) var(--pl-space-4);
    }

    p {
      margin: 0;
    }

    .sent {
      white-space: pre-wrap;
    }

    .prose {
      display: grid;
      gap: var(--pl-space-3);
    }

    pre {
      margin: 0;
      padding: var(--pl-space-3);
      border-radius: var(--pl-radius-control);
      background: var(--pl-color-muted-1);
      color: var(--pl-color-foreground);
      font: 400 var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-mono);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  `},customElements.get(`chat-demo`)||customElements.define(`chat-demo`,A),j=e=>r`<div style="padding:var(--pl-space-4)">${e}</div>`,M={render:()=>j(r`<chat-demo seed="conversation"></chat-demo>`)},N={render:()=>j(r`<chat-demo seed="streaming"></chat-demo>`)},P={render:()=>j(r`<chat-demo seed="empty"></chat-demo>`)},F={render:()=>j(r`<chat-demo seed="conversation"></chat-demo>`),globals:{dir:`rtl`}},I={render:()=>j(r`<chat-demo seed="conversation"></chat-demo>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},L=[`Conversation`,`Streaming`,`Empty`,`Rtl`,`Glass`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<chat-demo seed="conversation"></chat-demo>\`),
}`,...M.parameters?.docs?.source},description:{story:`A conversation: a date separator, messages from the person and the assistant, attachments, a reaction and the prompt below. Press Send: the message joins the transcript, Thinking shimmers, then the reply streams in. Stop ends it early.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<chat-demo seed="streaming"></chat-demo>\`),
}`,...N.parameters?.docs?.source},description:{story:`A reply part way through: the first words are in, the scroller is busy and the prompt offers Stop.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<chat-demo seed="empty"></chat-demo>\`),
}`,...P.parameters?.docs?.source},description:{story:`A new chat: an empty state until the first message.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<chat-demo seed="conversation"></chat-demo>\`),
  globals: { dir: "rtl" },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<chat-demo seed="conversation"></chat-demo>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...I.parameters?.docs?.source}}}})))()}R();export{M as Conversation,P as Empty,I as Glass,F as Rtl,N as Streaming,L as __namedExportsOrder,b as default};