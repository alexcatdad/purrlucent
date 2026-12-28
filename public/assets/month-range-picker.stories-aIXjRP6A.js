import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a,u as o}from"./lit-DkQ7ggbD.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{i as l,t as ee}from"./glyphs-DrO1xFQn.js";import{i as u,n as d,r as f,t as p}from"./locale-CKvC9sI2.js";import{t as m}from"./native-events-D91l1t09.js";import{r as h,t as g}from"./if-defined-BqYPVYvs.js";import{n as _}from"./select-DDEvX_ZO.js";import{n as v}from"./button-CwBVBUmn.js";import{t as y}from"./popover-oJ_FS-AS.js";import{n as b,t as te}from"./playground-Dyv60RE3.js";var x;function S(){return(S=e((()=>{a(),x=t`:host{--_cell:var(--pl-size-lg);--_column:calc(var(--_cell) * 2);--_size:var(--pl-size-md);--_pad:var(--pl-pad-control);--_glyph:var(--pl-icon-md);--_presets:calc(var(--pl-spacing) * 36);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:inline-block}:host([hidden]){display:none}:host(:not([inline])){gap:var(--pl-gap-form);inline-size:calc(var(--pl-spacing) * 56);vertical-align:middle;grid-template-columns:minmax(0,1fr);display:inline-grid}[part=label]{overflow-wrap:anywhere}:host(:not(:state(labelled))) [part=label]{display:none}pl-popover{display:block}[part=trigger]{user-select:none;align-items:center;gap:var(--pl-gap-icon);box-sizing:border-box;inline-size:100%;block-size:var(--_size);border-radius:var(--pl-radius-control);padding:0;background:var(--pl-material-field);backdrop-filter:var(--pl-lens,) var(--pl-material-control-filter);box-shadow:var(--pl-material-edge), 0 0 0 1px var(--pl-color-input-border);color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);text-align:start;cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out), color var(--pl-duration-fast) var(--pl-ease-out);border:0;margin:0;padding-inline-start:var(--_pad);display:flex}[part=trigger]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}[part=trigger]:disabled{cursor:var(--pl-cursor-disabled);background:var(--pl-color-muted-disabled);box-shadow:0 0 0 1px var(--pl-color-border);color:var(--pl-color-disabled-foreground)}[part=value]{text-overflow:ellipsis;white-space:nowrap;flex:1;min-inline-size:0;overflow:hidden}[part=value].placeholder{color:var(--pl-color-muted-foreground)}[part=trigger]:disabled [part=value].placeholder{color:inherit}[part=icon],[part=glyph]{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;flex:none}[part=icon]{inline-size:var(--_glyph);block-size:var(--_glyph)}[part=glyph]{box-sizing:border-box;inline-size:var(--_size);block-size:var(--_size);padding:calc((var(--_size) - var(--_glyph)) / 2)}[part=panel]{align-items:flex-start;gap:var(--pl-space-4);flex-wrap:wrap;display:flex}[part=months]{justify-items:end;gap:var(--pl-space-2);inline-size:calc(var(--_column) * 3);max-inline-size:100%;display:grid}[part=presets]{flex:1 1 calc(var(--_presets) / 2);gap:var(--pl-space-1);min-inline-size:0;display:grid}[part=preset]{box-sizing:border-box;min-block-size:var(--pl-size-row);padding-block:0;padding-inline:var(--pl-pad-item);border-radius:var(--pl-radius-row);color:var(--pl-color-foreground);font:inherit;text-align:start;cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);background:0 0;border:0;margin:0}@media (hover:hover){[part=preset]:not(:disabled):hover{background:var(--pl-color-muted-3)}}[part=preset]:not(:disabled):active{background:var(--pl-color-muted-pressed)}[part=preset]:disabled{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}[part=preset]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}[part=header]{align-items:center;gap:var(--pl-gap-controls);inline-size:100%;display:flex}[part=title]{min-inline-size:0;font-weight:var(--pl-weight-semibold);font-variant-numeric:tabular-nums;text-align:center;flex:1}[part=nav]{box-sizing:border-box;inline-size:var(--pl-size-hit-min);block-size:var(--pl-size-hit-min);border-radius:var(--pl-radius-full);color:var(--pl-color-accent-text);cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);background:0 0;border:0;flex:none;place-items:center;margin:0;padding:0;display:grid}[part=nav] svg{inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md)}:host(:dir(rtl)) [part=nav] svg{transform:scaleX(-1)}@media (hover:hover){[part=nav]:not([aria-disabled=true]):hover{background:var(--pl-color-muted-3)}}[part=nav]:not([aria-disabled=true]):active{background:var(--pl-color-muted-pressed)}[part=nav][aria-disabled=true]{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}[part=nav]:focus-visible,[part~=month]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}[part=grid]{border-collapse:separate;border-spacing:0 var(--pl-space-1);table-layout:fixed;inline-size:100%}[part~=month]{box-sizing:border-box;block-size:var(--_cell);border-radius:var(--pl-radius-full);cursor:var(--pl-cursor-interactive);text-align:center;white-space:nowrap;user-select:none;transition:background-color var(--pl-duration-fast) var(--pl-ease-out);padding:0;position:relative}@media (hover:hover){[part~=month]:not([aria-disabled=true],[part~=start],[part~=end],[part~=between]):hover{background:var(--pl-color-muted-3)}}[part~=month]:not([aria-disabled=true],[part~=start],[part~=end],[part~=between]):active{background:var(--pl-color-muted-pressed)}.name{clip-path:inset(50%);block-size:1px;position:absolute;inset-block-start:0;inset-inline:0;overflow:clip}pl-popover::part(panel){max-inline-size:min(calc(var(--_column) * 3 + var(--pl-pad-panel) * 2), calc(100vw - var(--pl-space-4)))}pl-popover[data-presets]::part(panel){max-inline-size:min(calc(var(--_column) * 3 + var(--_presets) + var(--pl-space-4) + var(--pl-pad-panel) * 2), calc(100vw - var(--pl-space-4)))}[part~=month][aria-current=date]:after{content:"";inline-size:var(--pl-spacing);block-size:var(--pl-spacing);border-radius:var(--pl-radius-full);background:var(--pl-color-accent-text);position:absolute;inset-block-end:var(--pl-space-1);inset-inline-start:calc(50% - var(--pl-spacing) / 2)}[part~=month]:is([part~=start],[part~=end],[part~=between]){background:color-mix(in srgb, var(--pl-color-selected) 18%, transparent);border-radius:0}[part~=month]:is([part~=start],[part~=end],[part~=between]):is(:first-child,[part~=start]){border-start-start-radius:var(--pl-radius-full);border-end-start-radius:var(--pl-radius-full)}[part~=month]:is([part~=start],[part~=end],[part~=between]):is(:last-child,[part~=end]){border-start-end-radius:var(--pl-radius-full);border-end-end-radius:var(--pl-radius-full)}[part~=month]:is([part~=start],[part~=end]){background:var(--pl-color-selected);color:var(--pl-color-selected-foreground)}[part~=month]:is([part~=start],[part~=end])[aria-current=date]:after{background:var(--pl-color-selected-foreground)}[part~=month][aria-disabled=true]{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}@media (prefers-reduced-motion:reduce){[part=trigger],[part=preset],[part=nav],[part~=month]{transition:none}}@media (prefers-contrast:more){[part=trigger]{box-shadow:var(--pl-boundary)}}@media (forced-colors:active){[part=trigger]{box-shadow:none;color:fieldtext;forced-color-adjust:none;background:field;border:1px solid buttontext}[part=trigger][aria-expanded=true]{border-color:highlight}[part=trigger]:disabled{color:graytext;border-color:graytext}[part=value].placeholder,[part=preset]:disabled{color:graytext}[part=preset],[part=nav]{color:buttontext}[part=nav][aria-disabled=true],[part~=month][aria-disabled=true]{color:graytext}[part~=month]:is([part~=start],[part~=end]){color:highlighttext;forced-color-adjust:none;background:highlight}[part~=month][part~=between]{outline-offset:-1px;outline:1px solid highlight}[part~=month][aria-current=date]:after{background:currentColor}[part=trigger]:focus-visible,[part=preset]:focus-visible,[part=nav]:focus-visible,[part~=month]:focus-visible{outline-color:highlight}}`})))()}function C(e){let t=D.exec(e??``);if(!t)return;let[n,r]=[Number(t[1]),Number(t[2])];return n>0&&r>=1&&r<=12?n*12+r-1:void 0}function w(e){let[t,n,...r]=(e??``).split(`/`),i=C(t),a=C(n);if(!(r.length||i===void 0||a===void 0))return i<=a?[i,a]:[a,i]}function T(e){return new Date(0).setUTCFullYear(Math.floor(e/12),e%12,1)}function E(){let e=new Date;return e.getFullYear()*12+e.getMonth()}var D,O,k,A,j;function M(){return(M=e((()=>{D=/^(\d{4})-(\d{2})$/,O=119999,k=e=>`${String(Math.floor(e/12)).padStart(4,`0`)}-${String(e%12+1).padStart(2,`0`)}`,A=(e,t)=>`${k(Math.min(e,t))}/${k(Math.max(e,t))}`,j=(e,t=12,n=O)=>e<t?t:e>n?n:e})))()}var N,P,F,I,L;function R(){return(R=e((()=>{s(),a(),g(),l(),d(),v(),y(),S(),M(),N=o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6 6.5-6 6.5" /></svg>`,P=o`<svg part="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z" /><path d="M16 3v4" /><path d="M8 3v4" /><path d="M4 11h16" /></svg>`,F=o`<svg part="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9l4 -4l4 4" /><path d="M16 15l-4 4l-4 -4" /></svg>`,I=(e,t)=>new Intl.DateTimeFormat(e,{...t,calendar:`gregory`,timeZone:`UTC`}),L=class extends r{static formAssociated=!0;static styles=x;static properties={value:{},min:{reflect:!0},max:{reflect:!0},inline:{type:Boolean,reflect:!0},clearable:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},label:{},placeholder:{},locale:{reflect:!0},name:{reflect:!0},prevLabel:{attribute:`prev-label`},nextLabel:{attribute:`next-label`},clearLabel:{attribute:`clear-label`},presets:{attribute:!1},_focus:{state:!0},_anchor:{state:!0},_preview:{state:!0},_labelled:{state:!0}};#e=this.attachInternals();#t=new MutationObserver(()=>{this.#n(),this.requestUpdate()});constructor(){super(),new c(this,`[part=trigger]`),this.value=``,this.inline=!1,this.clearable=!1,this.disabled=!1,this.label=``,this.placeholder=``,this.name=``,this.prevLabel=``,this.nextLabel=``,this.clearLabel=``,this.presets=[],this._focus=-1,this._anchor=-1,this._preview=-1,this._labelled=!1}get form(){return this.#e.form}connectedCallback(){super.connectedCallback(),this.#t.observe(this,{subtree:!0,characterData:!0,childList:!0}),this.#n()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect()}#n(){this._labelled=!!this.querySelector(`:scope > [slot=label]`)?.textContent?.trim()}formResetCallback(){this._anchor=-1,this._preview=-1,this.value=this.getAttribute(`value`)??``}formStateRestoreCallback(e){this.value=e}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}async focusMonth(){await this.updateComplete,this.renderRoot.querySelector(`[part~="month"][tabindex="0"]`)?.focus()}willUpdate(e){if(!e.has(`value`))return;let t=w(this.value);this.value=t?A(...t):``,t&&!(this._focus>=t[0]&&this._focus<=t[1])&&(this._focus=t[0])}updated(e){e.has(`value`)&&this.#e.setFormValue(this.value||null),this._labelled?this.#e.states.add(`labelled`):this.#e.states.delete(`labelled`)}get#r(){return this.disabled||this.matches(`:disabled`)}get#i(){return f(this,this.locale)}get#a(){return C(this.min)??12}get#o(){return C(this.max)??119999}get#s(){let e=this._focus>=0?this._focus:w(this.value)?.[0]??E();return j(e,this.#a,this.#o)}#c(e){return e<this.#a||e>this.#o}get#l(){return this.renderRoot.querySelector(`[part="trigger"]`)}get#u(){return this.renderRoot.querySelector(`pl-popover`)}#d(e){if(this._anchor=-1,this._preview=-1,e===this.value)return;this.value=e;let t=w(e);this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{value:e,start:t?k(t[0]):``,end:t?k(t[1]):``},bubbles:!0,composed:!0})),m(this,`input`,`change`)}#f(){this._anchor>=0&&this.#d(A(this._anchor,this._anchor))}#p(e){this.#r||this.#c(e)||(this._focus=e,this._anchor<0?this._anchor=e:(this.#d(A(this._anchor,e)),this.#u?.hide()))}#m(e){let t=C(e.start),n=C(e.end);return t===void 0||n===void 0?void 0:[Math.min(t,n),Math.max(t,n)]}#h(e){let t=this.#m(e);this.#r||!t||(this._focus=t[0],this.#d(A(...t)),this.#u?.hide())}#g=()=>{this.#d(``),this.focusMonth()};async#_(e){this._focus=j(e,this.#a,this.#o),await this.focusMonth()}#v(e){let t=Math.floor(this.#s/12);return e<0?this.#a>=t*12:this.#o<=t*12+11}#y(e){this.#r||this.#v(e)||(this._focus=j(this.#s+e*12,this.#a,this.#o))}#b=e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;let t=e.target.closest(`[data-month]`)?.getAttribute(`data-month`);if(t==null)return;let n=Number(t),r=this.matches(`:dir(rtl)`),i=n-n%12,a={ArrowLeft:n+(r?1:-1),ArrowRight:n+(r?-1:1),ArrowUp:n-3,ArrowDown:n+3,Home:i,End:i+11,PageUp:n-12,PageDown:n+12};e.key===`Enter`||e.key===` `?(e.preventDefault(),this.#p(n)):a[e.key]!==void 0&&(e.preventDefault(),this.#_(a[e.key]))};#x(e){let t=e?.closest?.(`[data-month]`)?.getAttribute(`data-month`);return t==null?-1:Number(t)}#S=e=>{this._anchor>=0&&e.pointerType!==`touch`&&(this._preview=this.#x(e.target))};#C=()=>{this._anchor>=0&&(this._preview=this.#x(this.renderRoot.activeElement))};#w=e=>{this._anchor>=0&&(this._preview=this.#x(e.target))};#T=e=>{e.currentTarget.contains(e.relatedTarget)||(this._preview=-1)};#E=!1;#D=()=>{this.#E=!0;let e=()=>this.#E=!1;addEventListener(`pointerup`,e,{once:!0,capture:!0}),addEventListener(`pointercancel`,e,{once:!0,capture:!0})};#O=e=>{if(!this.inline)return;let t=e.relatedTarget;(t?t===this||this.renderRoot.contains(t):this.#E)||this.#f()};#k=e=>{e.stopPropagation(),e.detail.open?this.focusMonth():this.#f()};#A(){let e=w(this.value);if(!e)return``;let t=I(this.#i,{month:`short`,year:`numeric`}),[n,r]=e.map(T);return n===r?t.format(n):t.formatRange(n,r)}#j(e){let t=u(this),r=this.#i,a=this.#s,o=Math.floor(a/12),s=I(r,{year:`numeric`}).format(T(o*12)),c=I(r,{month:`short`}),l=I(r,{month:`long`,year:`numeric`}),d=E(),f=w(this.value),[m,h]=this._anchor>=0?[this._anchor,this._anchor]:f??[-1,-1],g=this._preview>=0&&!this.#c(this._preview),[_,v]=this._anchor>=0&&g?[Math.min(this._anchor,this._preview),Math.max(this._anchor,this._preview)]:[m,h],y=this.#r,b=e=>{let t=this.#c(e),r=e>=m&&e<=h,o=e>=_&&e<=v,s=[e===_?`start`:``,e===v?`end`:``].filter(Boolean);return i`<td
        part=${[`month`,...s,o&&!s.length?`between`:``].filter(Boolean).join(` `)}
        role="gridcell"
        data-month=${e}
        tabindex=${e===a&&!y?0:-1}
        aria-selected=${r?`true`:`false`}
        aria-disabled=${t||y?`true`:n}
        aria-current=${e===d?`date`:n}
        @click=${()=>this.#p(e)}
      >
        <span aria-hidden="true">${c.format(T(e))}</span
        ><span class="name"><span>${l.format(T(e))}</span></span>
      </td>`};return i`<div
      part="panel"
      @focusout=${this.#O}
      @pointerdown=${this.#D}
    >
      <div part="months">
        <div part="header">
          <button
            part="nav"
            type="button"
            aria-label=${this.prevLabel||t.previousYear}
            aria-disabled=${y||this.#v(-1)?`true`:n}
            @click=${()=>this.#y(-1)}
          >
            ${ee}
          </button>
          <div part="title" id="title" aria-live="polite">${s}</div>
          <button
            part="nav"
            type="button"
            aria-label=${this.nextLabel||t.nextYear}
            aria-disabled=${y||this.#v(1)?`true`:n}
            @click=${()=>this.#y(1)}
          >
            ${N}
          </button>
        </div>
        <table
          part="grid"
          role="grid"
          aria-label=${p(t.labelValue,{label:e,value:s})}
          aria-multiselectable="true"
          @keydown=${this.#b}
          @pointerover=${this.#S}
          @pointerleave=${this.#C}
          @focusin=${this.#w}
          @focusout=${this.#T}
        >
          <tbody>
            ${[0,1,2,3].map(e=>i`<tr>
                  ${[0,1,2].map(t=>b(o*12+e*3+t))}
                </tr>`)}
          </tbody>
        </table>
        ${this.clearable?i`<pl-button
                part="clear"
                variant="ghost"
                size="sm"
                ?disabled=${y||!this.value&&this._anchor<0}
                @pl-press=${this.#g}
                >${this.clearLabel||t.clear}</pl-button
              >`:n}
      </div>
      ${this.presets.length?i`<div part="presets" role="group" aria-label=${t.presets}>
              ${this.presets.map(e=>{let t=this.#m(e);return i`<button
                  part="preset"
                  type="button"
                  ?disabled=${y||!t||this.#c(t[0])||this.#c(t[1])}
                  @click=${()=>this.#h(e)}
                >
                  ${e.label}
                </button>`})}
            </div>`:n}
    </div>`}get#M(){return this._labelled?[...this.querySelectorAll(`:scope > [slot=label]`)].map(e=>e.textContent?.trim()).join(` `):this.label||u(this).chooseMonths}render(){let e=this.#M;if(this.inline)return this.#j(e);let t=u(this),n=this.#A(),r=this.placeholder||(this._labelled?``:e),a=n||r,o=n?p(t.labelValue,{label:e,value:n}):r&&r!==e?p(t.labelValue,{label:e,value:r}):this._labelled?e:void 0;return i`<span
        part="label"
        @click=${()=>!this.#r&&this.#l?.focus()}
        ><slot name="label"></slot
      ></span>
      <pl-popover
        label=${e}
        ?data-presets=${this.presets.length>0}
        @pl-toggle=${this.#k}
      >
        <button
          slot="trigger"
          part="trigger"
          type="button"
          aria-label=${h(o)}
          ?disabled=${this.#r}
        >
          ${P}
          <span part="value" class=${n?``:`placeholder`}>${a}</span>
          ${F}
        </button>
        ${this.#j(e)}
      </pl-popover>`}},customElements.define(`pl-month-range-picker`,L)})))()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function ne(){return(ne=e((()=>{a(),_(),R(),te(),z={title:`Forms/Month Range Picker`,component:`pl-month-range-picker`,tags:[`autodocs`],parameters:{controls:{disable:!0}}},B=e=>i`<div
    style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:var(--pl-space-6);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,V={...b({label:`Period`,inline:!1,clearable:!0},[`pl-change`]),render:({label:e,inline:t,clearable:n})=>i`<pl-month-range-picker
      label=${e}
      value="2026-02/2026-05"
      ?inline=${t}
      ?clearable=${n}
    ></pl-month-range-picker>`},H={render:()=>B(i`<pl-month-range-picker
        id="picker"
        label="Period"
        value="2026-02/2026-05"
      ></pl-month-range-picker>`)},U={render:()=>B(i`<pl-select id="select" placeholder="Choose a variety">
          <span slot="label">Variety</span>
          <pl-option>McIntosh</pl-option>
          <pl-option>Fuji</pl-option>
        </pl-select>
        <pl-month-range-picker id="picker" value="2026-02/2026-05">
          <span slot="label">Period</span>
        </pl-month-range-picker>`)},W={render:()=>B(i`<pl-month-range-picker
        id="picker"
        label="Period"
        placeholder="Choose a period"
      ></pl-month-range-picker>`)},G={render:()=>B(i`<pl-month-range-picker
          id="picker"
          label="Period"
          value="2025-11/2026-02"
        ></pl-month-range-picker>
        <pl-month-range-picker
          id="inline"
          inline
          label="Period"
          value="2025-11/2026-02"
        ></pl-month-range-picker>`)},K={render:()=>B(i`<pl-month-range-picker
        id="picker"
        inline
        label="Period"
        value="2026-03/2026-03"
      ></pl-month-range-picker>`)},q={render:()=>B(i`<pl-month-range-picker
        id="picker"
        inline
        clearable
        label="Period"
      ></pl-month-range-picker>`)},J={render:()=>B(i`<pl-month-range-picker
        id="picker"
        label="Period"
        .presets=${[{label:`First quarter`,start:`2026-01`,end:`2026-03`},{label:`Second quarter`,start:`2026-04`,end:`2026-06`},{label:`Year to date`,start:`2026-01`,end:`2026-11`}]}
      ></pl-month-range-picker>`)},Y={render:()=>B(i`<pl-month-range-picker
        id="picker"
        inline
        clearable
        label="Period"
        value="2026-02/2026-05"
      ></pl-month-range-picker>`)},X={render:()=>B(i`<pl-month-range-picker
        id="picker"
        inline
        label="Period"
        min="2025-10"
        max="2026-03"
        value="2026-01/2026-01"
      ></pl-month-range-picker>`)},Z={render:()=>B([`en-US`,`sv`,`de`,`ar`].map(e=>i`<pl-month-range-picker
            inline
            locale=${e}
            dir=${e===`ar`?`rtl`:`ltr`}
            label="Period"
            value="2026-02/2026-05"
          ></pl-month-range-picker>`))},Q={render:()=>B(i`<form id="form">
        <pl-month-range-picker
          name="period"
          label="Period"
          value="2026-02/2026-05"
        ></pl-month-range-picker>
        <button type="reset">Reset</button>
      </form>`)},$=[`Playground`,`Default`,`WithSelect`,`Placeholder`,`CrossYear`,`SingleMonth`,`Empty`,`Presets`,`Inline`,`WithRange`,`Locales`,`InAForm`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...playground({ label: "Period", inline: false, clearable: true }, [
    "pl-change",
  ]),
  render: ({ label, inline, clearable }) =>
    html\`<pl-month-range-picker
      label=\${label}
      value="2026-02/2026-05"
      ?inline=\${inline}
      ?clearable=\${clearable}
    ></pl-month-range-picker>\`,
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
        id="picker"
        label="Period"
        value="2026-02/2026-05"
      ></pl-month-range-picker>\`,
    ),
}`,...H.parameters?.docs?.source},description:{story:`A button that shows the range and opens the months in a popover.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-select id="select" placeholder="Choose a variety">
          <span slot="label">Variety</span>
          <pl-option>McIntosh</pl-option>
          <pl-option>Fuji</pl-option>
        </pl-select>
        <pl-month-range-picker id="picker" value="2026-02/2026-05">
          <span slot="label">Period</span>
        </pl-month-range-picker>\`,
    ),
}`,...U.parameters?.docs?.source},description:{story:`The field takes the select's height and label, so the two line up in one row.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
        id="picker"
        label="Period"
        placeholder="Choose a period"
      ></pl-month-range-picker>\`,
    ),
}`,...W.parameters?.docs?.source},description:{story:`Without a value the field shows its placeholder.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
          id="picker"
          label="Period"
          value="2025-11/2026-02"
        ></pl-month-range-picker>
        <pl-month-range-picker
          id="inline"
          inline
          label="Period"
          value="2025-11/2026-02"
        ></pl-month-range-picker>\`,
    ),
}`,...G.parameters?.docs?.source},description:{story:`A range across two years shows both years in the field, and its band on each year's page.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
        id="picker"
        inline
        label="Period"
        value="2026-03/2026-03"
      ></pl-month-range-picker>\`,
    ),
}`,...K.parameters?.docs?.source},description:{story:`A range of one month is a single rounded cap.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
        id="picker"
        inline
        clearable
        label="Period"
      ></pl-month-range-picker>\`,
    ),
}`,...q.parameters?.docs?.source},description:{story:`Without a value, the Clear button is disabled and this month has a dot.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
        id="picker"
        label="Period"
        .presets=\${[
          { label: "First quarter", start: "2026-01", end: "2026-03" },
          { label: "Second quarter", start: "2026-04", end: "2026-06" },
          { label: "Year to date", start: "2026-01", end: "2026-11" },
        ]}
      ></pl-month-range-picker>\`,
    ),
}`,...J.parameters?.docs?.source},description:{story:`Presets choose a ready-made range and close the popover.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
        id="picker"
        inline
        clearable
        label="Period"
        value="2026-02/2026-05"
      ></pl-month-range-picker>\`,
    ),
}`,...Y.parameters?.docs?.source},description:{story:`The months in place, with a Clear button.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<pl-month-range-picker
        id="picker"
        inline
        label="Period"
        min="2025-10"
        max="2026-03"
        value="2026-01/2026-01"
      ></pl-month-range-picker>\`,
    ),
}`,...X.parameters?.docs?.source},description:{story:`Months outside min and max cannot be chosen, and the year buttons stop at the range.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      ["en-US", "sv", "de", "ar"].map(
        (locale) =>
          html\`<pl-month-range-picker
            inline
            locale=\${locale}
            dir=\${locale === "ar" ? "rtl" : "ltr"}
            label="Period"
            value="2026-02/2026-05"
          ></pl-month-range-picker>\`,
      ),
    ),
}`,...Z.parameters?.docs?.source},description:{story:`Month names and the range text follow the locale.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () =>
    row(
      html\`<form id="form">
        <pl-month-range-picker
          name="period"
          label="Period"
          value="2026-02/2026-05"
        ></pl-month-range-picker>
        <button type="reset">Reset</button>
      </form>\`,
    ),
}`,...Q.parameters?.docs?.source},description:{story:"It submits `name` with `yyyy-mm/yyyy-mm` and a reset returns it to its `value` attribute.",...Q.parameters?.docs?.description}}}})))()}ne();export{G as CrossYear,H as Default,q as Empty,Q as InAForm,Y as Inline,Z as Locales,W as Placeholder,V as Playground,J as Presets,K as SingleMonth,X as WithRange,U as WithSelect,$ as __namedExportsOrder,z as default};