import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{d as r,n as i,s as a,t as o}from"./lit-DkQ7ggbD.js";import{n as s,r as c}from"./iframe-Cod5QeOj.js";import{n as l,t as u}from"./lens-CK59bb23.js";import{n as d}from"./button-CwBVBUmn.js";import{t as f}from"./toolbar-WyQprLDM.js";import{t as p}from"./badge-BKpKczn5.js";import{r as m,t as h}from"./isolate-Dw2Yrcnw.js";import{t as g}from"./input-DAPhrMlt.js";import{t as _}from"./field-DizlntCw.js";import{n as v}from"./menu-DO6RM3qu.js";import{t as y}from"./context-menu-BQNttbtj.js";import{n as b,t as x}from"./repeat-BQ_CvqZW.js";import{t as S}from"./drawer-DqjjNMJo.js";import{t as C}from"./empty-DmfiOnNX.js";import{t as w}from"./textarea-CWXa_YfV.js";import{t as T}from"./item-F5k3p4Fn.js";import{t as E}from"./resizable-cLY4XJVH.js";import{t as D}from"./sidebar-Iy7aVElM.js";import{n as O}from"./toast-lJWDQS5z.js";var k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),s(),l(),o(),h(),x(),p(),d(),y(),S(),C(),_(),g(),T(),v(),E(),D(),w(),O(),f(),t(),{expect:k}=__STORYBOOK_MODULE_TEST__,A={title:`Patterns/Mail`},j=[{id:`inbox`,label:`Inbox`},{id:`drafts`,label:`Drafts`},{id:`sent`,label:`Sent`},{id:`archive`,label:`Archive`},{id:`trash`,label:`Trash`}],M=()=>[{id:`m1`,folder:`inbox`,from:`Juno Marsh`,subject:`Lunch on Thursday?`,preview:`There is a new place around the corner. Are you free at noon?`,time:`9:41 AM`,unread:!0,body:[`Hi,`,`There is a new place around the corner that does a good soup. Are you free at noon on Thursday? I can book a table for two.`,`Let me know and I will send the details.`,`Juno`]},{id:`m2`,folder:`inbox`,from:`Theo Brandt`,subject:`Draft of the trip itinerary`,preview:`I put the three days into one page. Have a look at the order.`,time:`8:12 AM`,unread:!1,body:[`Hi,`,`I put the three days into one page: the train on Friday, the coast walk on Saturday and the market on Sunday.`,`Have a look at the order and tell me what to move. The walk is the part I am least sure about.`,`Theo`]},{id:`m3`,folder:`inbox`,from:`Ines Calloway`,subject:`Your order has shipped`,preview:`Your parcel left the depot this morning and should arrive Friday.`,time:`Yesterday`,unread:!0,body:[`Your parcel left the depot this morning.`,`It should arrive on Friday. You can leave it with a neighbour if nobody is home.`]},{id:`m4`,folder:`inbox`,from:`Priya Nandakumar`,subject:`Notes from Monday's planning`,preview:`Three decisions came out of it, and two open questions remain.`,time:`Yesterday`,unread:!1,body:[`Hi all,`,`Three decisions came out of Monday's planning: we ship the small version first, the review moves to Wednesday, and the schedule stays as it is.`,`Two questions remain open. Please answer them by the end of the week.`,`Priya`]},{id:`m5`,folder:`inbox`,from:`Front desk`,subject:`Two books are due soon`,preview:`Two items on your card are due on Monday. You can renew them.`,time:`Mon`,unread:!0,body:[`Two items on your card are due on Monday.`,`You can renew them once from your account, or bring them to the front desk.`]},{id:`m6`,folder:`inbox`,from:`Owen Hale`,subject:`Photos from the weekend`,preview:`Here are the ones that turned out well. The last one is my favourite.`,time:`Sun`,unread:!1,body:[`Here are the photos that turned out well.`,`The last one is my favourite. I can print it for you if you like.`,`Owen`]},{id:`d1`,folder:`drafts`,from:`Me`,subject:`Reply to the itinerary`,preview:`The order looks right. I would move the walk to Sunday morning.`,time:`Mon`,unread:!1,body:[`The order looks right. I would move the walk to Sunday morning.`]},{id:`s1`,folder:`sent`,from:`Me`,subject:`Re: Notes from Monday's planning`,preview:`Thanks for writing these up. I will answer the questions today.`,time:`Tue`,unread:!1,body:[`Thanks for writing these up. I will answer the questions today.`]},{id:`s2`,folder:`sent`,from:`Me`,subject:`Re: Photos from the weekend`,preview:`These are lovely. Yes please, print the last one.`,time:`Sun`,unread:!1,body:[`These are lovely. Yes please, print the last one.`]},{id:`a1`,folder:`archive`,from:`Marlow Reed`,subject:`Minutes from the spring meeting`,preview:`The minutes are attached, with the action items at the end.`,time:`Mar 3`,unread:!1,body:[`The minutes are attached, with the action items at the end.`]},{id:`t1`,folder:`trash`,from:`Newsletter`,subject:`Ten tips for a tidy desk`,preview:`This week: where things go, and why the drawer fills up.`,time:`Mar 1`,unread:!1,body:[`This week: where things go, and why the drawer fills up.`]}],N=a`<svg
  slot="icon"
  viewBox="0 0 24 24"
  aria-hidden="true"
  fill="none"
  stroke="currentColor"
  stroke-width="1.5"
  stroke-linejoin="round"
>
  <rect x="3" y="5" width="18" height="14" rx="2" />
  <path d="m3 7 9 6 9-6" />
</svg>`,P=class extends i{static properties={selected:{},composing:{type:Boolean,attribute:`composing`},messages:{state:!0},folder:{state:!0},query:{state:!0},opened:{state:!0},to:{state:!0},subject:{state:!0},body:{state:!0}};#e=0;constructor(){super(),new u(this),this.selected=``,this.composing=!1,this.messages=M(),this.folder=`inbox`,this.query=``,this.opened=!1,this.to=``,this.subject=``,this.body=``}updated(e){let t=this.renderRoot.querySelector(`pl-drawer`);e.has(`composing`)&&t.open!==this.composing&&(t.open=this.composing)}get#t(){let e=this.query.trim().toLowerCase();return this.messages.filter(t=>t.folder===this.folder&&(!e||`${t.from} ${t.subject} ${t.preview}`.toLowerCase().includes(e)))}get#n(){return this.messages.find(e=>e.id===this.selected&&e.folder===this.folder)}#r(e,t){this.messages=this.messages.map(n=>n.id===e?{...n,...t}:n)}async#i(e){this.selected=e,this.opened=!0,this.#r(e,{unread:!1}),await this.updateComplete,this.#s(e)?.checkVisibility()||this.renderRoot.querySelector(`.reading h2`)?.focus()}async#a(){let e=this.selected;this.opened=!1,await this.updateComplete,this.#s(e)?.focus()}async#o(e,t,n){let r=this.messages.find(t=>t.id===e);if(!r)return;let i=this.#t,a=i[i.findIndex(t=>t.id===e)+1]??i.at(-2),o=this.selected===e;this.#r(e,{folder:t}),o&&(this.selected=``,this.opened=!1),this.renderRoot.querySelector(`pl-toaster`).show({title:n,description:r.subject,action:{label:`Undo`,onClick:()=>{this.#r(e,{folder:r.folder}),this.folder=r.folder,this.selected=e}}}),await this.updateComplete,!this.renderRoot.activeElement&&a&&a.id!==e&&this.#s(a.id)?.focus()}#s(e){return this.renderRoot.querySelector(`pl-item[data-id="${e}"]`)?.shadowRoot?.querySelector(`a`)}#c(e=``,t=``,n=``){this.to=e,this.subject=t,this.body=n,this.composing=!0}#l(e,t){this.#c(t?``:e.from,`${t?`Fwd`:`Re`}: ${e.subject}`,t?`\n\n${e.body.join(`

`)}`:``)}#u=()=>{this.messages=[{id:`n${++this.#e}`,folder:`sent`,from:`Me`,subject:this.subject.trim()||`(No subject)`,preview:this.body.trim().split(`
`)[0]??``,time:`Now`,unread:!1,body:this.body.trim().split(/\n+/)},...this.messages],this.composing=!1,this.renderRoot.querySelector(`pl-toaster`).show({title:`Message sent`,description:this.subject||void 0})};#d=(e,t)=>{let{value:n}=e.detail;n===`archive`?this.#o(t.id,`archive`,`Archived`):n===`delete`?this.#o(t.id,`trash`,`Deleted`):this.#l(t,n===`forward`)};#f(e){let t=this.#n;t&&(e===`unread`?(this.#r(t.id,{unread:!0}),this.opened=!1):e===`archive`?this.#o(t.id,`archive`,`Archived`):this.#o(t.id,`trash`,`Deleted`))}#p(e){return a`<pl-context-menu
      @pl-select=${t=>this.#d(t,e)}
    >
      <pl-item
        data-id=${e.id}
        href="#${e.id}"
        ?selected=${e.id===this.selected}
        class=${e.unread?`unread`:`read`}
        @click=${t=>{t.preventDefault(),this.#i(e.id)}}
      >
        <span slot="title"
          >${e.unread?a`<pl-badge variant="accent">Unread</pl-badge>`:``}
          <span class="from">${e.from}</span
          ><span class="subject">${e.subject}</span></span
        >
        <span slot="description" class="preview">${e.preview}</span>
        <time slot="actions">${e.time}</time>
      </pl-item>
      <pl-menu slot="menu" label="Message actions">
        <pl-menu-item value="reply">Reply</pl-menu-item>
        <pl-menu-item value="forward">Forward</pl-menu-item>
        <pl-menu-separator></pl-menu-separator>
        <pl-menu-item value="archive">Archive</pl-menu-item>
        <pl-menu-item value="delete" destructive>Delete</pl-menu-item>
      </pl-menu>
    </pl-context-menu>`}#m(){let e=this.#n;return e?a`<article class="reading" aria-label="Message">
      <h2 tabindex="-1">${e.subject}</h2>
      <p class="meta">${e.from}, ${e.time}</p>
      <div class="actions">
        <pl-button @click=${()=>this.#l(e,!1)}>Reply</pl-button>
        <pl-button @click=${()=>this.#l(e,!0)}>Forward</pl-button>
      </div>
      ${e.body.map(e=>a`<p>${e}</p>`)}
    </article>`:a`<div class="empty">
        <pl-empty>
          ${N}
          <strong slot="title">No message selected</strong>
          <span slot="description">Choose a message to read it here.</span>
        </pl-empty>
      </div>`}render(){let e=this.#t,t=this.messages.filter(e=>e.folder===`inbox`&&e.unread).length,n=a`<pl-button
      variant="primary"
      size="lg"
      @click=${()=>this.#c()}
      >Compose</pl-button
    >`;return a`<div class="shell">
        <div class="mobile-actions">
          ${this.opened?a`<pl-button variant="ghost" @click=${()=>this.#a()}
                  >Back to list</pl-button
                >`:``}
          ${n}
        </div>
        <pl-resizable class=${this.opened?`opened`:``}>
          <pl-resizable-panel class="folders-pane" size="20" min="16" max="30">
            <div class="folders">
              ${n}
              <pl-sidebar
                label="Folders"
                @pl-change=${e=>{let[t]=e.detail.selected;this.folder=t.id,this.selected=``,this.opened=!1}}
              >
                ${j.map(({id:e,label:n})=>a`<pl-sidebar-item
                      id=${e}
                      ?selected=${e===this.folder}
                      >${n}${e===`inbox`&&t?a`<pl-badge slot="detail" variant="accent"
                              >${t}</pl-badge
                            >`:``}</pl-sidebar-item
                    >`)}
              </pl-sidebar>
            </div>
          </pl-resizable-panel>
          <pl-resizable-handle label="Resize folders"></pl-resizable-handle>
          <pl-resizable-panel class="list-pane" size="32" min="24" max="50">
            <pl-toolbar label="Message actions" size="md">
              <pl-button
                variant="ghost"
                size="md"
                ?disabled=${!this.#n}
                @click=${()=>this.#f(`archive`)}
                >Archive</pl-button
              >
              <pl-button
                variant="ghost"
                size="md"
                ?disabled=${!this.#n}
                @click=${()=>this.#f(`delete`)}
                >Delete</pl-button
              >
              <pl-button
                variant="ghost"
                size="md"
                ?disabled=${!this.#n}
                @click=${()=>this.#f(`unread`)}
                >Mark unread</pl-button
              >
              <pl-input
                type="search"
                size="md"
                label="Search mail"
                placeholder="Search"
                .value=${this.query}
                @pl-input=${e=>this.query=e.detail.value}
              ></pl-input>
            </pl-toolbar>
            ${e.length?a`<div role="group" aria-label="Messages">
                    ${b(e,e=>e.id,e=>this.#p(e))}
                  </div>`:a`<div class="empty">
                    <pl-empty>
                      ${N}
                      <strong slot="title">No messages</strong>
                      <span slot="description"
                        >${this.query?`Nothing matches your search.`:`This folder is empty.`}</span
                      >
                    </pl-empty>
                  </div>`}
          </pl-resizable-panel>
          <pl-resizable-handle
            label="Resize message list"
          ></pl-resizable-handle>
          <pl-resizable-panel class="reading-pane" size="48" min="30">
            ${this.#m()}
          </pl-resizable-panel>
        </pl-resizable>
      </div>
      <pl-drawer
        side="end"
        label="New message"
        @pl-close=${()=>this.composing=!1}
      >
        <h2 slot="title">New message</h2>
        <div class="compose">
          <pl-field>
            <label slot="label">To</label>
            <pl-input
              autofocus
              .value=${this.to}
              @pl-input=${e=>this.to=e.detail.value}
            ></pl-input>
          </pl-field>
          <pl-field>
            <label slot="label">Subject</label>
            <pl-input
              .value=${this.subject}
              @pl-input=${e=>this.subject=e.detail.value}
            ></pl-input>
          </pl-field>
          <pl-field>
            <label slot="label">Body</label>
            <pl-textarea
              rows="8"
              .value=${this.body}
              @pl-input=${e=>this.body=e.detail.value}
            ></pl-textarea>
          </pl-field>
        </div>
        <pl-button slot="footer" data-close="cancel">Cancel</pl-button>
        <pl-button slot="footer" variant="primary" @click=${this.#u}
          >Send</pl-button
        >
      </pl-drawer>
      <pl-toaster></pl-toaster>`}static styles=r`
    ${m}

    :host {
      display: block;
      box-sizing: border-box;
      block-size: calc(var(--pl-spacing) * 150);
      inline-size: min(100%, calc(var(--pl-spacing) * 240));
      margin-inline: auto;
      border: 1px solid var(--pl-color-border);
      border-radius: var(--pl-radius-panel);
      ${c}
      color: var(--pl-color-foreground);
      font: 400 var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);
      overflow: hidden;
    }

    .shell {
      display: flex;
      flex-direction: column;
      container-type: inline-size;
      block-size: 100%;
    }

    pl-resizable {
      flex: 1;
    }

    .mobile-actions {
      display: none;
    }

    /* The drawer takes over the narrow actions while preserving their space
       and the trigger for native focus restoration. */
    .shell:has(+ pl-drawer[open]) .mobile-actions {
      opacity: 0;
    }

    @container (max-width: 40rem) {
      .folders-pane,
      pl-resizable-handle,
      pl-resizable:not(.opened) .reading-pane,
      pl-resizable.opened .list-pane {
        display: none;
      }

      pl-resizable-panel {
        flex: 1 1 0% !important;
      }

      .mobile-actions {
        display: flex;
        flex: none;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--pl-gap-controls);
        padding: var(--pl-space-3);
      }

      .mobile-actions > pl-button:last-child {
        margin-inline-start: auto;
      }
    }

    /* One column as wide as the pane: the sidebar's own width is a ceiling, not a minimum. */
    .folders {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--pl-space-3);
      padding: var(--pl-space-3);
    }

    pl-toolbar pl-input {
      flex: 1 1 calc(var(--pl-spacing) * 40);
      min-inline-size: 0;
      max-inline-size: 100%;
    }

    pl-context-menu {
      display: block;
    }

    pl-item.unread .from {
      font-weight: 700;
    }

    pl-item.read .from {
      font-weight: 400;
    }

    .from,
    .subject {
      display: block;
    }

    .subject {
      font-weight: 400;
    }

    .preview {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
      line-clamp: 1;
      overflow: hidden;
    }

    pl-item time {
      align-self: start;
      color: var(--pl-color-muted-foreground);
      font-size: var(--pl-text-xs);
    }

    pl-item[selected] {
      background: var(--pl-color-selected);
      color: var(--pl-color-selected-foreground);
    }

    pl-item[selected] .preview,
    pl-item[selected] time {
      color: var(--pl-color-selected-foreground);
    }

    .empty {
      display: grid;
      place-items: center;
      padding: var(--pl-space-4);
    }

    .reading {
      display: grid;
      gap: var(--pl-space-3);
      justify-items: start;
      padding: var(--pl-space-4);
    }

    .reading h2 {
      margin: 0;
      font: 600 var(--pl-text-xl) / var(--pl-leading-tight) var(--pl-font-sans);
      overflow-wrap: anywhere;
    }

    .reading p {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .reading .meta {
      color: var(--pl-color-muted-foreground);
      font-size: var(--pl-text-sm);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--pl-space-2);
    }

    .compose {
      display: grid;
      gap: var(--pl-space-4);
    }
  `},customElements.get(`mail-demo`)||customElements.define(`mail-demo`,P),F=e=>a`<div style="padding:var(--pl-space-4)">${e}</div>`,I={render:()=>F(a`<mail-demo selected="m2"></mail-demo>`)},L={render:()=>F(a`<div style="inline-size:min(100%, calc(var(--pl-spacing) * 100))">
        <mail-demo></mail-demo>
      </div>`)},R={...L,play:async({canvasElement:e,userEvent:t})=>{let n=e.querySelector(`mail-demo`);await n.updateComplete;let r=n.shadowRoot,i=r.querySelector(`pl-item[data-id="m1"]`);await t.click(i.shadowRoot.querySelector(`a`)),await k(r.querySelector(`.reading h2`)).toBeVisible();let a=r.querySelector(`.mobile-actions [variant="primary"]`);await k(a).toBeVisible(),await t.click(a);let o=r.querySelector(`pl-drawer`);await o.updateComplete,await k(o.shadowRoot.querySelector(`dialog`)).toBeVisible()}},z={render:()=>F(a`<mail-demo selected="m2"></mail-demo>`),globals:{dir:`rtl`}},B={render:()=>F(a`<mail-demo selected="m2"></mail-demo>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},V=[`Default`,`Narrow`,`NarrowCompose`,`Rtl`,`Glass`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<mail-demo selected="m2"></mail-demo>\`),
}`,...I.parameters?.docs?.source},description:{story:`Folders, the message list and the reading pane. Unread rows carry an Unread badge; each row has a context menu.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<div style="inline-size:min(100%, calc(var(--pl-spacing) * 100))">
        <mail-demo></mail-demo>
      </div>\`,
    ),
}`,...L.parameters?.docs?.source},description:{story:`On a narrow screen the list and the opened message share a Compose action.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...Narrow,
  play: async ({ canvasElement, userEvent }) => {
    const mail = canvasElement.querySelector<MailDemo>("mail-demo")!;
    await mail.updateComplete;
    const root = mail.shadowRoot!;
    const message = root.querySelector('pl-item[data-id="m1"]')!;
    await userEvent.click(message.shadowRoot!.querySelector("a")!);
    await expect(root.querySelector(".reading h2")).toBeVisible();

    const compose = root.querySelector('.mobile-actions [variant="primary"]')!;
    await expect(compose).toBeVisible();
    await userEvent.click(compose);
    const drawer = root.querySelector("pl-drawer")!;
    await drawer.updateComplete;
    await expect(drawer.shadowRoot!.querySelector("dialog")).toBeVisible();
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<mail-demo selected="m2"></mail-demo>\`),
  globals: { dir: "rtl" },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<mail-demo selected="m2"></mail-demo>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...B.parameters?.docs?.source}}}})))()}H();export{I as Default,B as Glass,L as Narrow,R as NarrowCompose,z as Rtl,V as __namedExportsOrder,A as default};