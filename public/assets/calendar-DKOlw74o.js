import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a,u as o}from"./lit-DkQ7ggbD.js";import{i as s,t as c}from"./glyphs-DrO1xFQn.js";import{i as l,n as u,r as d}from"./locale-CKvC9sI2.js";import{t as f}from"./native-events-D91l1t09.js";var p;function m(){return(m=e((()=>{a(),p=t`:host{--_cell:var(--pl-size-lg);inline-size:calc(var(--_cell) * 7);min-inline-size:0;max-inline-size:100%;color:var(--pl-color-foreground);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);display:inline-block}:host([hidden]){display:none}[part=header]{align-items:center;gap:var(--pl-gap-controls);inline-size:100%;margin-block-end:var(--pl-space-2);display:flex}[part=title]{min-inline-size:0;font-weight:var(--pl-weight-semibold);text-align:center;overflow-wrap:anywhere;flex:1}[part=nav]{box-sizing:border-box;inline-size:var(--pl-size-hit-min);block-size:var(--pl-size-hit-min);border-radius:var(--pl-radius-full);color:var(--pl-color-accent-text);cursor:var(--pl-cursor-interactive);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);background:0 0;border:0;flex:none;place-items:center;margin:0;padding:0;display:grid}[part=nav] svg{inline-size:var(--pl-icon-md);block-size:var(--pl-icon-md)}:host(:dir(rtl)) [part=nav] svg{transform:scaleX(-1)}@media (hover:hover){[part=nav]:not([aria-disabled=true]):hover{background:var(--pl-color-muted-3)}}[part=nav]:not([aria-disabled=true]):active{background:var(--pl-color-muted-pressed)}[part=nav][aria-disabled=true]{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}[part=nav]:focus-visible,[part=day]:focus-visible{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:var(--pl-ring-offset)}[part=grid]{border-collapse:separate;border-spacing:0;table-layout:fixed;inline-size:100%}@media (pointer:coarse){:host{inline-size:calc(7 * var(--_cell) + 8 * 1px)}.days{overflow-x:auto}[part=grid]{border-spacing:1px;min-inline-size:calc(7 * var(--pl-touch-min) + 8 * 1px)}[part=day]:focus-visible{outline-offset:calc(-1 * var(--pl-ring-width))}}[part=weekday]{padding:0 0 var(--pl-space-1);color:var(--pl-color-muted-foreground);font-size:var(--pl-text-xs);font-weight:var(--pl-weight-regular);text-align:center;overflow-wrap:anywhere}[part=weekday] abbr{text-decoration:none}[part=day]{box-sizing:border-box;block-size:var(--_cell);border-radius:var(--pl-radius-full);cursor:var(--pl-cursor-interactive);font-variant-numeric:tabular-nums;text-align:center;white-space:nowrap;user-select:none;transition:background-color var(--pl-duration-fast) var(--pl-ease-out);padding:0}@media (hover:hover){[part=day]:not([aria-disabled=true],[aria-selected=true]):hover{background:var(--pl-color-muted-3)}}[part=day]:not([aria-disabled=true],[aria-selected=true]):active{background:var(--pl-color-muted-pressed)}[part=day][aria-current=date]{color:var(--pl-color-accent-text);font-weight:var(--pl-weight-semibold)}[part=day][aria-selected=true]{background:var(--pl-color-selected);color:var(--pl-color-selected-foreground)}[part=day][aria-disabled=true]{cursor:var(--pl-cursor-disabled);color:var(--pl-color-disabled-foreground)}@media (prefers-reduced-motion:reduce){[part=nav],[part=day]{transition:none}}@media (forced-colors:active){[part=nav]{color:buttontext}[part=nav][aria-disabled=true],[part=day][aria-disabled=true]{color:graytext}[part=day][aria-selected=true]{color:highlighttext;forced-color-adjust:none;background:highlight}[part=day][aria-current=date]{text-decoration:underline}[part=nav]:focus-visible,[part=day]:focus-visible{outline-color:highlight}}`})))()}function h(e){let t=w.exec(e??``);if(!t)return;let[n,r,i]=[Number(t[1]),Number(t[2]),Number(t[3])],a=Date.UTC(n,r-1,i);return E(a)===e&&n>0?a:void 0}function g(e,t,n){return E(Date.UTC(e,t-1,n))}function _(){let e=new Date;return g(e.getFullYear(),e.getMonth()+1,e.getDate())}function v(e,t){let n=new Date(h(e)),r=n.getUTCFullYear()*12+n.getUTCMonth()+t,i=Math.floor(r/12),a=r%12+1;return g(i,a,Math.min(n.getUTCDate(),k(i,a)))}function y(e){try{let t=new Intl.Locale(e);return(t.getWeekInfo?.()??t.weekInfo)?.firstDay??1}catch{return 1}}function b(e){let t=M(e,{numberingSystem:`latn`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(Date.UTC(2006,10,22));return{order:t.filter(e=>e.type===`day`||e.type===`month`||e.type===`year`).map(e=>e.type),parts:t}}function x(e,t){return M(t,{year:`numeric`,month:`2-digit`,day:`2-digit`}).format(h(e))}function S(e,t){let n=new Intl.NumberFormat(t,{useGrouping:!1}),r=new Map(Array.from({length:10},(e,t)=>[n.format(t),String(t)]));return e.replace(/\p{Nd}/gu,e=>r.get(e)??e)}function C(e,t){let n=S(e.trim(),t);if(h(n)!==void 0)return n;let r=n.match(/\d+/g);if(!r||r.length!==3||/[^\d\s./\-,‎‏؜]/.test(n))return;let{order:i}=b(t),a=e=>r[i.indexOf(e)],[o,s,c]=[Number(a(`year`)),Number(a(`month`)),Number(a(`day`))];if(!(a(`year`).length!==4||o<1||s<1||s>12||c<1||c>k(o,s)))return g(o,s,c)}var w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{w=/^(\d{4})-(\d{2})-(\d{2})$/,T=864e5,E=e=>new Date(e).toISOString().slice(0,10),D=e=>h(e)!==void 0,O=(e,t)=>E(h(e)+t*T),k=(e,t)=>new Date(Date.UTC(e,t,0)).getUTCDate(),A=e=>new Date(h(e)).getUTCDay()||7,j=(e,t,n)=>t&&e<t?t:n&&e>n?n:e,M=(e,t)=>new Intl.DateTimeFormat(e,{...t,calendar:`gregory`,timeZone:`UTC`}),N=(e,t)=>M(t,{day:`numeric`}).formatToParts(h(e)).find(e=>e.type===`day`).value,P=(e,t,n,r)=>!!t&&e<t||!!n&&e>n||(typeof r==`function`?!!r(e):r.includes(e))})))()}var I,L,R;function z(){return(z=e((()=>{a(),s(),m(),F(),u(),I=o`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6 6.5-6 6.5" /></svg>`,L=`2023-01-02`,R=class extends r{static formAssociated=!0;static styles=p;static properties={value:{},min:{reflect:!0},max:{reflect:!0},locale:{reflect:!0},firstDay:{attribute:`first-day`,type:Number},name:{reflect:!0},disabledDates:{attribute:`disabled-dates`,converter:{fromAttribute:e=>(e??``).split(/[\s,]+/).filter(D)}},prevLabel:{attribute:`prev-label`},nextLabel:{attribute:`next-label`},_focus:{state:!0}};#e=this.attachInternals();constructor(){super(),this.value=``,this.name=``,this.disabledDates=[],this.prevLabel=``,this.nextLabel=``,this._focus=``}get form(){return this.#e.form}formResetCallback(){this.value=this.getAttribute(`value`)??``}formStateRestoreCallback(e){this.value=e}async focusDay(){await this.updateComplete,this.renderRoot.querySelector(`[part="day"][tabindex="0"]`)?.focus()}willUpdate(e){e.has(`value`)&&D(this.value)&&(this._focus=this.value)}updated(e){e.has(`value`)&&this.#e.setFormValue(D(this.value)?this.value:null)}get#t(){return d(this,this.locale)}get#n(){let e=Math.trunc(this.firstDay??0);return e>=1&&e<=7?e:y(this.#t)}get#r(){return D(this.min)?this.min:void 0}get#i(){return D(this.max)?this.max:void 0}get#a(){let e=D(this._focus)?this._focus:D(this.value)?this.value:_();return j(e,this.#r,this.#i)}#o(e){return P(e,this.#r,this.#i,this.disabledDates)}#s(e){this.#o(e)||(this._focus=e,e!==this.value&&(this.value=e,this.dispatchEvent(new CustomEvent(`pl-change`,{detail:{value:e},bubbles:!0,composed:!0})),f(this,`input`,`change`)))}async#c(e){D(e)&&(this._focus=j(e,this.#r,this.#i),await this.updateComplete,this.renderRoot.querySelector(`[part="day"][tabindex="0"]`)?.focus())}#l(e){this.#u(e)||(this._focus=j(v(this.#a,e),this.#r,this.#i))}#u(e){let[t,n]=this.#a.split(`-`).map(Number);return e<0?!!this.#r&&this.#r>=g(t,n,1):!!this.#i&&this.#i<=g(t,n,k(t,n))}#d=e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;let t=e.target.closest(`[data-date]`)?.getAttribute(`data-date`);if(!t)return;let n=this.matches(`:dir(rtl)`),r=(A(t)-this.#n+7)%7,i={ArrowLeft:O(t,n?1:-1),ArrowRight:O(t,n?-1:1),ArrowUp:O(t,-7),ArrowDown:O(t,7),Home:O(t,-r),End:O(t,6-r),PageUp:v(t,e.shiftKey?-12:-1),PageDown:v(t,e.shiftKey?12:1)};e.key===`Enter`||e.key===` `?(e.preventDefault(),this.#s(t)):i[e.key]&&(e.preventDefault(),this.#c(i[e.key]))};render(){let e=this.#t,t=this.#a,[r,a]=t.split(`-`).map(Number),o=k(r,a),s=this.#n,u=(A(g(r,a,1))-s+7)%7,d=Math.ceil((u+o)/7),f=M(e,{month:`long`,year:`numeric`}).format(h(t)),p=Array.from({length:7},(e,t)=>h(O(L,t))),m=M(e,{weekday:`short`}),v=M(e,{weekday:new Set(p.map(e=>m.format(e))).size===7?`short`:`narrow`}),y=M(e,{weekday:`long`}),b=M(e,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}),x=_(),S=D(this.value)?this.value:``,C=o=>{let s=g(r,a,o),c=this.#o(s);return i`<td
        part="day"
        role="gridcell"
        data-date=${s}
        tabindex=${s===t?0:-1}
        aria-selected=${s===S?`true`:`false`}
        aria-disabled=${c?`true`:n}
        aria-current=${s===x?`date`:n}
        aria-label=${b.format(h(s))}
        @click=${()=>this.#s(s)}
      >
        ${N(s,e)}
      </td>`};return i`<div part="header">
        <button
          part="nav"
          type="button"
          aria-label=${this.prevLabel||l(this).previousMonth}
          aria-disabled=${this.#u(-1)?`true`:n}
          @click=${()=>this.#l(-1)}
        >
          ${c}
        </button>
        <div part="title" id="title" aria-live="polite">${f}</div>
        <button
          part="nav"
          type="button"
          aria-label=${this.nextLabel||l(this).nextMonth}
          aria-disabled=${this.#u(1)?`true`:n}
          @click=${()=>this.#l(1)}
        >
          ${I}
        </button>
      </div>
      <div class="days">
        <table
          part="grid"
          role="grid"
          aria-labelledby="title"
          @keydown=${this.#d}
        >
          <thead>
            <tr>
              ${Array.from({length:7},(e,t)=>{let n=O(L,(s-1+t)%7);return i`<th part="weekday" scope="col">
                  <abbr title=${y.format(h(n))}
                    >${v.format(h(n))}</abbr
                  >
                </th>`})}
            </tr>
          </thead>
          <tbody>
            ${Array.from({length:d},(e,t)=>i`<tr>
                  ${Array.from({length:7},(e,n)=>{let r=t*7+n-u+1;return r<1||r>o?i`<td role="presentation"></td>`:C(r)})}
                </tr>`)}
          </tbody>
        </table>
      </div>`}},customElements.define(`pl-calendar`,R)})))()}export{C as a,D as i,x as n,P as o,F as r,z as t};