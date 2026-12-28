import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BtH8bXGi.js";import{s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a}from"./button-CwBVBUmn.js";import{n as o,t as s}from"./playground-Dyv60RE3.js";import{n as c,t as l}from"./toast-lJWDQS5z.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),a(),c(),s(),t(),{expect:u,waitFor:d}=__STORYBOOK_MODULE_TEST__,f={title:`Feedback/Toast`,component:`pl-toast`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},p=e=>r`<div style="padding:var(--pl-space-4)">
    <pl-button id="before">Before the toasts</pl-button>
    <p style="margin:0">Page content.</p>
    ${e}
  </div>`,m=r`<pl-toast duration="0">
  <strong slot="title">Saved</strong>
  Your changes are saved.
</pl-toast>`,h={...o({heading:`Saved`,variant:[`default`,`success`,`warning`,`destructive`]},[`pl-close`]),render:({heading:e,variant:t})=>p(r`<pl-toaster
        ><pl-toast duration="0" variant=${t}
          ><strong slot="title">${e}</strong>Your changes are
          saved.</pl-toast
        ></pl-toaster
      >`)},g={render:()=>p(r`<pl-toaster>${m}</pl-toaster>`)},_={render:()=>p(r`<pl-toaster>
        ${m}
        <pl-toast variant="destructive" duration="0">
          <strong slot="title">The message could not be sent</strong>
          Check the network connection and try again.
        </pl-toast>
        <pl-toast variant="success" duration="0">
          <strong slot="title">Backup complete</strong>
          Every file is backed up.
        </pl-toast>
        <pl-toast variant="warning" duration="0">
          <strong slot="title">Storage almost full</strong>
          Less than 1 GB is left.
        </pl-toast>
      </pl-toaster>`)},v={render:()=>p(r`<pl-toaster>
        <pl-toast duration="500">
          <strong slot="title">Message deleted</strong>
          It is gone from every device.
          <pl-button slot="action" variant="tinted">Undo</pl-button>
        </pl-toast>
      </pl-toaster>`)},y={render:()=>p(r`<pl-toaster>
        <pl-toast duration="0"><strong slot="title">First</strong></pl-toast>
        <pl-toast duration="0"><strong slot="title">Second</strong></pl-toast>
        <pl-toast duration="0"><strong slot="title">Third</strong></pl-toast>
      </pl-toaster>`)},b={render:()=>p(r`<pl-toaster>
        <pl-toast duration="60000">
          <strong slot="title">Copied</strong>
          The link is on the clipboard.
        </pl-toast>
      </pl-toaster>`)},x={render:()=>p(r`<pl-toaster id="toaster"></pl-toaster>
        <div style="display:flex;gap:var(--pl-space-2)">
          <pl-button
            id="plain"
            @click=${()=>l.show({title:`Saved`,description:`Your changes are saved.`,duration:0})}
            >Plain</pl-button
          >
          <pl-button
            id="action"
            @click=${()=>l.show({title:`Message deleted`,action:{label:`Undo`,onClick:()=>{window.undone=!0}}})}
            >With action</pl-button
          >
          <pl-button
            id="destructive"
            @click=${()=>l.show({title:`Not saved`,variant:`destructive`,duration:0})}
            >Destructive</pl-button
          >
        </div>`)},S={render:()=>p(r`<pl-toaster>
        <pl-toast duration="0">
          <strong slot="title">Import finished</strong>
          <span style="white-space:pre-line"
            >${Array.from({length:30},(e,t)=>`Row ${t+1} imported`).join(`
`)}</span
          >
        </pl-toast>
      </pl-toaster>`)},C={render:()=>p(r`<pl-toaster id="toaster"></pl-toaster>
        <div style="display:flex;gap:var(--pl-space-2)">
          <pl-button
            id="details"
            @click=${()=>{let e=document.createElement(`details`),t=document.createElement(`summary`);t.textContent=`Technical details`,e.append(t,`Error 503 from the sync service.`),l.show({title:`Sync failed`,description:e,variant:`destructive`,duration:0})}}
            >Details</pl-button
          >
          <pl-button
            id="lines"
            @click=${()=>l.show({title:`Imported`,description:`First line
Second line`,variant:`success`,duration:0})}
            >Lines</pl-button
          >
          <pl-button
            id="progress"
            @click=${()=>{let e=window;e.step=(e.step??0)+1,l.show({id:`upload`,title:`Upload step ${e.step}`,variant:`warning`,duration:0})}}
            >Progress</pl-button
          >
        </div>`)},w={render:()=>p(r`<pl-button
        id="show"
        @click=${()=>l.show({title:`Saved`,duration:0})}
        >Show</pl-button
      >`)},T={render:()=>p(r`<pl-toaster>${m}</pl-toaster>`),globals:{dir:`rtl`}},E={render:()=>p(r`<pl-toaster>${m}</pl-toaster>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},D={render:()=>p(r`<pl-toaster>${m}</pl-toaster>`),play:async({canvasElement:e})=>{let t=e.querySelector(`pl-toast`);await t.updateComplete,t.shadowRoot.querySelector(`[part=close]`).click(),await d(()=>u(t.hidden).toBe(!0))}},O=[`Playground`,`Default`,`Variants`,`WithAction`,`Stack`,`AutoDismiss`,`Imperative`,`LongDescription`,`Described`,`WithoutToaster`,`Rtl`,`Glass`,`Dismissed`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...playground(
    {
      heading: "Saved",
      variant: ["default", "success", "warning", "destructive"],
    },
    ["pl-close"],
  ),
  render: ({ heading, variant }) =>
    page(
      html\`<pl-toaster
        ><pl-toast duration="0" variant=\${variant}
          ><strong slot="title">\${heading}</strong>Your changes are
          saved.</pl-toast
        ></pl-toaster
      >\`,
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{\n  render: () => page(html`<pl-toaster>${saved}</pl-toaster>`),\n}",...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-toaster>
        \${saved}
        <pl-toast variant="destructive" duration="0">
          <strong slot="title">The message could not be sent</strong>
          Check the network connection and try again.
        </pl-toast>
        <pl-toast variant="success" duration="0">
          <strong slot="title">Backup complete</strong>
          Every file is backed up.
        </pl-toast>
        <pl-toast variant="warning" duration="0">
          <strong slot="title">Storage almost full</strong>
          Less than 1 GB is left.
        </pl-toast>
      </pl-toaster>\`,
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-toaster>
        <pl-toast duration="500">
          <strong slot="title">Message deleted</strong>
          It is gone from every device.
          <pl-button slot="action" variant="tinted">Undo</pl-button>
        </pl-toast>
      </pl-toaster>\`,
    ),
}`,...v.parameters?.docs?.source},description:{story:`A toast with an action never dismisses itself; its duration is ignored.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-toaster>
        <pl-toast duration="0"><strong slot="title">First</strong></pl-toast>
        <pl-toast duration="0"><strong slot="title">Second</strong></pl-toast>
        <pl-toast duration="0"><strong slot="title">Third</strong></pl-toast>
      </pl-toaster>\`,
    ),
}`,...y.parameters?.docs?.source},description:{story:`Newest last, nearest the edge.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-toaster>
        <pl-toast duration="60000">
          <strong slot="title">Copied</strong>
          The link is on the clipboard.
        </pl-toast>
      </pl-toaster>\`,
    ),
}`,...b.parameters?.docs?.source},description:{story:`It dismisses itself after its duration; the tests shorten it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-toaster id="toaster"></pl-toaster>
        <div style="display:flex;gap:var(--pl-space-2)">
          <pl-button
            id="plain"
            @click=\${() =>
              PlToaster.show({
                title: "Saved",
                description: "Your changes are saved.",
                duration: 0,
              })}
            >Plain</pl-button
          >
          <pl-button
            id="action"
            @click=\${() =>
              PlToaster.show({
                title: "Message deleted",
                action: {
                  label: "Undo",
                  onClick: () => {
                    (window as never as { undone: boolean }).undone = true;
                  },
                },
              })}
            >With action</pl-button
          >
          <pl-button
            id="destructive"
            @click=\${() =>
              PlToaster.show({
                title: "Not saved",
                variant: "destructive",
                duration: 0,
              })}
            >Destructive</pl-button
          >
        </div>\`,
    ),
}`,...x.parameters?.docs?.source},description:{story:"`show()` on the page's toaster builds toasts from script.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-toaster>
        <pl-toast duration="0">
          <strong slot="title">Import finished</strong>
          <span style="white-space:pre-line"
            >\${Array.from(
              { length: 30 },
              (_, i) => \`Row \${i + 1} imported\`,
            ).join("\\n")}</span
          >
        </pl-toast>
      </pl-toaster>\`,
    ),
}`,...S.parameters?.docs?.source},description:{story:`A description past a set height scrolls and can be reached with the keyboard.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-toaster id="toaster"></pl-toaster>
        <div style="display:flex;gap:var(--pl-space-2)">
          <pl-button
            id="details"
            @click=\${() => {
              const details = document.createElement("details");
              const summary = document.createElement("summary");
              summary.textContent = "Technical details";
              details.append(summary, "Error 503 from the sync service.");
              PlToaster.show({
                title: "Sync failed",
                description: details,
                variant: "destructive",
                duration: 0,
              });
            }}
            >Details</pl-button
          >
          <pl-button
            id="lines"
            @click=\${() =>
              PlToaster.show({
                title: "Imported",
                description: "First line\\nSecond line",
                variant: "success",
                duration: 0,
              })}
            >Lines</pl-button
          >
          <pl-button
            id="progress"
            @click=\${() => {
              const w = window as never as { step: number };
              w.step = (w.step ?? 0) + 1;
              PlToaster.show({
                id: "upload",
                title: \`Upload step \${w.step}\`,
                variant: "warning",
                duration: 0,
              });
            }}
            >Progress</pl-button
          >
        </div>\`,
    ),
}`,...C.parameters?.docs?.source},description:{story:"`show()` takes a node as a description, a repeated `id` replaces a toast in place, and a string keeps its line breaks.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<pl-button
        id="show"
        @click=\${() => PlToaster.show({ title: "Saved", duration: 0 })}
        >Show</pl-button
      >\`,
    ),
}`,...w.parameters?.docs?.source},description:{story:"With no toaster on the page, `PlToaster.show()` makes one.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<pl-toaster>\${saved}</pl-toaster>\`),
  globals: { dir: "rtl" },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<pl-toaster>\${saved}</pl-toaster>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<pl-toaster>\${saved}</pl-toaster>\`),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<PlToast>("pl-toast")!;
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLElement>("[part=close]")!.click();
    await waitFor(() => expect(el.hidden).toBe(true));
  },
}`,...D.parameters?.docs?.source},description:{story:`The close button closes the toast.`,...D.parameters?.docs?.description}}}})))()}k();export{b as AutoDismiss,g as Default,C as Described,D as Dismissed,E as Glass,x as Imperative,S as LongDescription,h as Playground,T as Rtl,y as Stack,_ as Variants,v as WithAction,w as WithoutToaster,O as __namedExportsOrder,f as default};