import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,i as n,n as r,s as i,t as a}from"./lit-DkQ7ggbD.js";import{i as o,r as s}from"./surfaces.css-D_m3KWTT.js";import{t as c}from"./slot-presence-B7NZbHCM.js";var l;function u(){return(u=e((()=>{a(),s(),l=[o,t`:host{gap:var(--pl-space-3);font:var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);transition:background-color var(--pl-duration-fast) var(--pl-ease-out);position:relative}::slotted([slot=media]){inline-size:var(--pl-icon-lg);block-size:var(--pl-icon-lg);color:var(--pl-color-muted-foreground);object-fit:cover;flex:none}[part=text]{overflow-wrap:anywhere;flex:1;min-inline-size:0}[part=title],[part=link]{color:inherit;font-weight:var(--pl-weight-bold);text-decoration:none;display:block}::slotted([slot=title]),::slotted([slot=description]){font:inherit;margin:0;display:block}slot[name=description]{color:var(--pl-color-muted-foreground);display:block}[part=link]:after{content:"";position:absolute;inset:0}[part=link]:focus-visible{outline:none}[part=link]:focus-visible:after{outline:var(--pl-ring-width) solid var(--pl-color-ring);outline-offset:calc(var(--pl-ring-width) * -1)}[part=actions]{align-items:center;gap:var(--pl-gap-controls);flex:none;display:flex;position:relative}[hidden]{display:none!important}@media (hover:hover){:host([href]:hover){background:var(--pl-color-muted-1)}}:host([href]:active){background:var(--pl-color-muted-pressed)}@media (forced-colors:active){[part=link]:focus-visible:after{outline-color:highlight}}`]})))()}var d;function f(){return(f=e((()=>{a(),u(),d=class extends r{static styles=l;static properties={href:{reflect:!0},target:{},rel:{}};constructor(){super(),this.href=null,this.target=null,this.rel=null}render(){let e=i`<slot name="title"></slot>`;return i`<slot name="media"></slot>
      <div part="text">
        ${this.href?i`<a
                part="link"
                href=${this.href}
                target=${this.target??n}
                rel=${this.rel??n}
                >${e}</a
              >`:i`<div part="title">${e}</div>`}
        <slot name="description"></slot>
      </div>
      <div part="actions" hidden>
        <slot name="actions" @slotchange=${c}></slot>
      </div>`}},customElements.define(`pl-item`,d)})))()}export{f as t};