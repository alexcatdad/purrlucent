import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{t as r}from"./banner-drvRRUjl.js";import{n as i,o as a}from"./locale-CKvC9sI2.js";import{t as o}from"./checkbox-6E-W3_Ya.js";import{t as s}from"./combobox-BHUvjIp1.js";import{r as c}from"./date-picker-DX3hL6O_.js";import{t as l}from"./pagination-DEr730jW.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),r(),o(),s(),c(),l(),i(),u={title:`Foundations/Localization`,parameters:{docs:{description:{component:'The library ships its built-in text in English. An app registers another language once, with `setMessages("sv", { … })`, and every component inside an element with that `lang` uses it, also inside other components. Changing `lang` or calling `setMessages` later updates the components already on the page. An attribute such as `close-label` still wins.'}}}},d={dismiss:`Stäng`,showOptionsFor:`{label}, visa alternativ`,noResults:`Inga resultat`,chooseDate:`Välj datum`,previousMonth:`Föregående månad`,nextMonth:`Nästa månad`,pagination:`Sidnumrering`,previousPage:`Föregående sida`,nextPage:`Nästa sida`,checkRequired:`Markera rutan för att fortsätta.`},f={dismiss:`Schließen`},p={render:()=>(a(`sv`,d),t`<div
      id="lang"
      lang="sv"
      style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <pl-banner open>
        <strong slot="title">Sparat</strong>
        Ändringarna är sparade.
      </pl-banner>
      <pl-combobox label="Frukt">
        <pl-option>Äpple</pl-option>
        <pl-option>Päron</pl-option>
      </pl-combobox>
      <pl-date-picker
        id="date"
        label="Datum"
        value="2026-11-18"
      ></pl-date-picker>
      <pl-pagination total="5"></pl-pagination>
      <pl-checkbox id="terms" required>Villkor</pl-checkbox>
      <button
        id="add-german"
        type="button"
        @click=${()=>a(`de`,f)}
      >
        Register German
      </button>
    </div>`)},m=[`Swedish`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => {
    setMessages("sv", swedish);
    return html\`<div
      id="lang"
      lang="sv"
      style="display:grid;justify-items:start;gap:var(--pl-space-3);padding:var(--pl-space-4)"
    >
      <pl-banner open>
        <strong slot="title">Sparat</strong>
        Ändringarna är sparade.
      </pl-banner>
      <pl-combobox label="Frukt">
        <pl-option>Äpple</pl-option>
        <pl-option>Päron</pl-option>
      </pl-combobox>
      <pl-date-picker
        id="date"
        label="Datum"
        value="2026-11-18"
      ></pl-date-picker>
      <pl-pagination total="5"></pl-pagination>
      <pl-checkbox id="terms" required>Villkor</pl-checkbox>
      <button
        id="add-german"
        type="button"
        @click=\${() => setMessages("de", german)}
      >
        Register German
      </button>
    </div>\`;
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Swedish,m as __namedExportsOrder,u as default};