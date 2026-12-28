import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`@keyframes pl-texture-drift {
  to {
    --pl-texture-phase: 1;
  }
}

@layer pl.tokens {
  :root {
    --pl-texture-motion: 12s;
    --pl-texture-dot: 1px;
  }

  :where(
    [pl-texture="dots"],
    [pl-texture="soft-bands"],
    [pl-texture="fine-grain"],
    [pl-texture="fluted-lines"],
    [pl-texture="contours"],
    [pl-texture="color-glow"],
    [pl-texture="fine-grid"],
    [pl-texture="soft-waves"]
  ) {
    isolation: isolate;
    position: relative;
  }

  :where(
    [pl-texture="dots"],
    [pl-texture="soft-bands"],
    [pl-texture="fine-grain"],
    [pl-texture="fluted-lines"],
    [pl-texture="contours"],
    [pl-texture="color-glow"],
    [pl-texture="fine-grid"],
    [pl-texture="soft-waves"]
  )::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    border-radius: inherit;
    color: var(
      --pl-texture-color,
      light-dark(
        color-mix(in srgb, var(--pl-color-accent) 38%, transparent),
        color-mix(in srgb, var(--pl-color-accent) 30%, transparent)
      )
    );

    --pl-texture-step: var(--pl-texture-size, calc(var(--pl-spacing) * 5));
    --pl-texture-shift: calc(var(--pl-texture-phase) * var(--pl-texture-step));
    --pl-texture-swell: calc((1 - cos(var(--pl-texture-phase) * 1turn)) / 2);

    mask-image: var(--pl-texture-fade, var(--pl-texture-default-fade, none));
  }

  :where(html, body)[pl-texture]::before {
    position: fixed;
  }

  [pl-texture="dots"]::before {
    --pl-texture-default-fade: linear-gradient(
      to top left,
      black,
      transparent 55%
    );
    --pl-texture-radius: var(--pl-texture-dot);

    background-image: radial-gradient(
      circle,
      currentcolor var(--pl-texture-radius),
      transparent calc(var(--pl-texture-radius) + 0.6px)
    );
    background-size: var(--pl-texture-step) var(--pl-texture-step);
    background-position: var(--pl-texture-shift) var(--pl-texture-shift);
  }

  [pl-texture="soft-bands"]::before {
    --pl-texture-step: var(--pl-texture-size, calc(var(--pl-spacing) * 24));

    background-image: repeating-linear-gradient(
      127deg,
      transparent var(--pl-texture-shift),
      currentcolor calc(var(--pl-texture-shift) + var(--pl-texture-step) * 0.38),
      transparent calc(var(--pl-texture-shift) + var(--pl-texture-step) * 0.85),
      transparent calc(var(--pl-texture-shift) + var(--pl-texture-step))
    );
  }

  [pl-texture="fine-grain"]::before {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='2' seed='18' stitchTiles='stitch'/%3E%3CfeColorMatrix values='4 0 0 0 -1.5 4 0 0 0 -1.5 4 0 0 0 -1.5 0 0 0 0 .23'/%3E%3C/filter%3E%3Cpath filter='url(%23n)' d='M0 0h96v96H0z'/%3E%3C/svg%3E");
    background-size: var(--pl-texture-size, 96px) var(--pl-texture-size, 96px);
    background-position: calc(var(--pl-texture-swell) * 4px)
      calc(var(--pl-texture-swell) * -3px);
  }

  [pl-texture="fluted-lines"]::before {
    --pl-texture-step: var(--pl-texture-size, calc(var(--pl-spacing) * 4));

    background-image: repeating-linear-gradient(
      105deg,
      transparent var(--pl-texture-shift),
      currentcolor calc(var(--pl-texture-shift) + var(--pl-texture-step) * 0.48),
      transparent calc(var(--pl-texture-shift) + var(--pl-texture-step) * 0.65),
      transparent calc(var(--pl-texture-shift) + var(--pl-texture-step))
    );
  }

  [pl-texture="contours"]::before {
    --pl-texture-step: var(--pl-texture-size, calc(var(--pl-spacing) * 6));

    background-image: repeating-radial-gradient(
      ellipse 110% 90% at 0% 110%,
      transparent var(--pl-texture-shift),
      transparent calc(var(--pl-texture-shift) + var(--pl-texture-step) - 2.5px),
      currentcolor
        calc(var(--pl-texture-shift) + var(--pl-texture-step) - 1.25px),
      transparent calc(var(--pl-texture-shift) + var(--pl-texture-step))
    );
  }

  [pl-texture="color-glow"]::before {
    background-image:
      radial-gradient(
        ellipse 72% 82% at calc(18% + var(--pl-texture-swell) * 18%) 36%,
        currentcolor,
        transparent 90%
      ),
      radial-gradient(
        ellipse 66% 72% at 78% calc(82% - var(--pl-texture-swell) * 20%),
        color-mix(in srgb, var(--pl-color-saffron) 24%, transparent),
        transparent 92%
      );
  }

  [pl-texture="fine-grid"]::before {
    --pl-texture-step: var(--pl-texture-size, calc(var(--pl-spacing) * 6));
    --pl-texture-line:
      transparent var(--pl-texture-shift),
      currentcolor calc(var(--pl-texture-shift) + 1px),
      transparent calc(var(--pl-texture-shift) + 2px),
      transparent calc(var(--pl-texture-shift) + var(--pl-texture-step));

    background-image:
      repeating-linear-gradient(90deg, var(--pl-texture-line)),
      repeating-linear-gradient(0deg, var(--pl-texture-line));
  }

  [pl-texture="soft-waves"]::before {
    background-image:
      radial-gradient(
        ellipse 113% 64% at calc(12% + var(--pl-texture-swell) * 16%) 97%,
        transparent 55%,
        currentcolor 58%,
        transparent 80%
      ),
      radial-gradient(
        ellipse 96% 73% at 100% calc(-8% + var(--pl-texture-swell) * 10%),
        color-mix(in srgb, currentcolor 68%, transparent) 55%,
        transparent 81%
      );
  }

  @media (prefers-reduced-motion: no-preference) {
    [pl-texture][pl-texture-motion="drift"]::before {
      animation: pl-texture-drift var(--pl-texture-motion) linear infinite;
    }
  }

  @media (prefers-contrast: more), (forced-colors: active) {
    [pl-texture]::before {
      content: none;
    }
  }
}

/* An authored tile is shared by the source and each shadow-tree lens. */
@layer pl.texture-art {
  :where([pl-texture])::before {
    background: var(--pl-texture-background, revert-layer);
  }
}
`})))()}function r(){!u&&l.size&&(u=requestAnimationFrame(()=>{u=0;for(let e of l.values())e.place()}))}function i(e){for(let t of l.values())if(e.contains(t.source))return!0;return!1}function a(e){for(let t=e;t;){if(t instanceof HTMLElement&&t.hasAttribute(`pl-texture`))return t;if(t!==e){let{backgroundColor:e,backgroundImage:n}=getComputedStyle(t);if(n!==`none`||!e.includes(`/`)&&!e.startsWith(`rgba(`)&&e!==`transparent`)return null}let n=t.getRootNode();t=t.assignedSlot??t.parentElement??(n instanceof ShadowRoot?n.host:null)}return null}function o(e){let t=l.get(e);t&&(t.resize.disconnect(),t.clip.remove(),l.delete(e),l.size||(window.removeEventListener(`scroll`,r,!0),window.removeEventListener(`resize`,r),cancelAnimationFrame(u),u=0))}function s(e,t,n,i){let s=t?a(e):null,c=l.get(e);if(c&&(c.source!==s||!c.clip.isConnected)&&(o(e),c=void 0),!s)return;if(c&&!n)return c.place(),c;let u=getComputedStyle(s,`::before`);if(u.content===`none`||u.backgroundImage===`none`)o(e);else return c||(l.size||(window.addEventListener(`scroll`,r,!0),window.addEventListener(`resize`,r)),c=new d(s,e,i),l.set(e,c)),c.sync(u),c.rim||c.clip.style.removeProperty(`filter`),c}var c,l,u,d;function f(){return(f=e((()=>{n(),l=new Map,u=0,d=class{source;defaultRim;clip=document.createElement(`span`);plane=document.createElement(`span`);resize=new ResizeObserver(()=>this.place());constructor(e,n,r){this.source=e,this.defaultRim=r;let{clip:i,plane:a}=this;i.setAttribute(`aria-hidden`,`true`),i.style.cssText=`position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;opacity:.67;z-index:-2`,a.style.cssText=`position:absolute;left:0;top:0;transform-origin:0 0`;let o=i.attachShadow({mode:`open`});c||(c=new CSSStyleSheet,c.replaceSync(t+`
        [data-artwork]::after {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--pl-material-panel);
        }
        [data-artwork]::before { filter: var(--pl-material-dim, none); }
      `)),o.adoptedStyleSheets=[c],o.append(a),(n.shadowRoot??n).prepend(i),this.resize.observe(e),this.resize.observe(i)}get rim(){let e=this.source.getAttribute(`pl-texture-lens`);return e===`rim`||e!==`center`&&this.defaultRim}place(){let{clip:e,plane:t,source:n}=this,r=n===document.body||n===document.documentElement,i=e.getBoundingClientRect(),a=n.getBoundingClientRect(),o=r?0:a.left+n.clientLeft-n.scrollLeft,s=r?0:a.top+n.clientTop-n.scrollTop,c=r?document.documentElement.clientWidth:n.clientWidth,l=r?document.documentElement.clientHeight:n.clientHeight,u=this.rim?1:1.064,d=(o-i.left)*u+i.width*(1-u)/2,f=(s-i.top)*u+i.height*(1-u)/2;t.style.width=c+`px`,t.style.height=l+`px`,t.style.transform=`translate(${d}px,${f}px) scale(${u})`}sync(e){let{plane:t,source:n}=this;t.setAttribute(`pl-texture`,n.getAttribute(`pl-texture`)),t.toggleAttribute(`data-artwork`,!!e.getPropertyValue(`--pl-texture-background`).trim());for(let n of[`--pl-spacing`,`--pl-color-saffron`,`--pl-texture-size`,`--pl-texture-dot`,`--pl-texture-motion`])t.style.setProperty(n,e.getPropertyValue(n));if(t.style.setProperty(`--pl-texture-color`,e.color),t.style.setProperty(`--pl-texture-fade`,e.maskImage),n.getAttribute(`pl-texture-motion`)===`drift`){t.setAttribute(`pl-texture-motion`,`drift`);let e=e=>e.getAnimations({subtree:!0}).find(t=>t instanceof CSSAnimation&&t.animationName===`pl-texture-drift`&&t.effect.target===e),r=e(n),i=e(t);r?.startTime!=null&&i&&r.startTime!==i.startTime&&(i.startTime=r.startTime)}else t.removeAttribute(`pl-texture-motion`);this.place()}}})))()}function p(e,t){return Array.from({length:t},(n,r)=>{let i=(r+.5)*e/t,a=Math.min(i,e-i);return{edge:a,bevel:Math.min(23,e/3)*(Math.exp(-i/9)-Math.exp(-(e-i)/9)),zoom:(i-e/2)*.06,interior:1-Math.exp(-a/12)}})}function m(e,t,n,r=e,i=t){let a=new Uint8ClampedArray(r*i*4),o=C(e,t),s=p(e,r),c=p(t,i),l=0;for(let e of c)for(let t of s){let r=t.edge<n&&e.edge<n&&(n-t.edge)**2+(n-e.edge)**2>n**2;a[l++]=r?128:255*(.5+(t.bevel-t.zoom*e.interior)/o),a[l++]=r?128:255*(.5+(e.bevel-e.zoom*t.interior)/o),a[l++]=128,a[l++]=255}return a}function h(e,t){let n=document.createElementNS(w,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n}function g(e,t,n,r){let i=T.get(e);if(!i?.svg.isConnected){let t=document.createElementNS(w,`svg`);t.setAttribute(`aria-hidden`,`true`),t.style.cssText=`position: absolute; inline-size: 0; block-size: 0`,(e instanceof Document?e.body:e).append(t),i={svg:t,lenses:new Map},T.set(e,i)}let a=`${t} ${n} ${r}`,o=i.lenses.get(a);if(!o){let e=document.createElement(`canvas`);e.width=Math.min(t,512),e.height=Math.min(n,512),e.getContext(`2d`).putImageData(new ImageData(m(t,n,r,e.width,e.height),e.width,e.height),0,0);let s=h(`filter`,{id:`pl-lens-${E++}`,x:`0`,y:`0`,width:`${t}`,height:`${n}`,filterUnits:`userSpaceOnUse`,primitiveUnits:`userSpaceOnUse`,"color-interpolation-filters":`sRGB`}),c=h(`feMerge`,{result:`map`});c.append(h(`feMergeNode`,{in:`still`}),h(`feMergeNode`,{in:`rim`})),s.append(h(`feFlood`,{"flood-color":`rgb(128 128 128)`,result:`still`}),h(`feImage`,{href:e.toDataURL(),width:String(t),height:String(n),preserveAspectRatio:`none`,result:`rim`}),c,h(`feDisplacementMap`,{in:`SourceGraphic`,in2:`map`,scale:String(C(t,n)),xChannelSelector:`R`,yChannelSelector:`G`})),i.svg.append(s),o={filter:s,users:0,key:a,lenses:i.lenses},i.lenses.set(a,o)}return o.users++,o}function _(e){--e.users>0||(e.lenses.get(e.key)===e&&e.lenses.delete(e.key),e.filter.remove())}function v(e,t=!1){let n=D.get(e),r=e.offsetWidth,i=e.offsetHeight,a=getComputedStyle(e),o=!!(r&&i&&a.backdropFilter!==`none`),c=s(e,o,t,x),l=c?.rim?c.clip:void 0;if(c&&e.style.removeProperty(`--pl-lens`),o&&(l||x&&!c)){let t=Number.parseFloat(a.borderTopLeftRadius),o=Math.round(Math.min(t||0,r/2,i/2)),s=(l??e).getRootNode();if(n?.key===`${r} ${i} ${o}`&&n.filter.getRootNode()===s&&(l?l.style.filter:e.style.getPropertyValue(`--pl-lens`)))return;let c=g(s,r,i,o);l?l.style.filter=`url(#${c.filter.id})`:e.style.setProperty(`--pl-lens`,`url(#${c.filter.id})`),D.set(e,c)}else n&&(e.style.removeProperty(`--pl-lens`),D.set(e,void 0));n&&_(n)}function y(){for(let e of D.keys())v(e,!0)}function b(e){let t=[];if(!k.size){A?.addEventListener(`change`,y);for(let e of j)e.addEventListener(`change`,y)}for(let n=e.getRootNode();;n=n.host.getRootNode()){let e=k.get(n);if(!e){let t=new MutationObserver(e=>{e.some(e=>e.attributeName!==`style`&&e.attributeName!==`class`||i(e.target))&&y()});n instanceof ShadowRoot&&n.addEventListener(`scroll`,r,!0),t.observe(n,{subtree:!0,attributes:!0,attributeFilter:[`pl-material`,`pl-glass`,`pl-texture`,`pl-texture-lens`,`pl-texture-motion`,`pl-theme`,`style`,`class`]}),e={observer:t,users:0},k.set(n,e)}if(e.users++,t.push(n),!(n instanceof ShadowRoot))break}return t}var x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{f(),x=typeof navigator<`u`&&`userAgentData`in navigator,S=!x&&typeof navigator<`u`&&navigator.vendor===`Apple Computer, Inc.`,C=(e,t)=>Math.ceil(2*(23+.03*Math.max(e,t))),w=`http://www.w3.org/2000/svg`,T=new WeakMap,E=0,D=new Map,O=(x||S)&&typeof ResizeObserver<`u`?new ResizeObserver(e=>{requestAnimationFrame(()=>{for(let{target:t}of e)D.has(t)&&v(t)})}):void 0,k=new Map,A=x||S?matchMedia(`(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)`):void 0,j=x||S?[matchMedia(`(prefers-color-scheme: dark)`),matchMedia(`(prefers-reduced-motion: reduce)`)]:[],M=class{#e;#t;#n=new Set;#r=[];constructor(e,t){this.#e=e,this.#t=t}hostConnected(){O&&(this.#r=b(this.#e),this.hostUpdated())}hostUpdated(){if(!O||!this.#e.isConnected)return;let e=new Set;if(typeof this.#t==`string`)for(let t of this.#e.shadowRoot?.querySelectorAll(this.#t)??[])e.add(t);else{let t=this.#t?this.#t():this.#e;t&&e.add(t)}for(let t of this.#n)e.has(t)||this.#i(t);for(let t of e)this.#n.has(t)?v(t):(D.set(t,void 0),O.observe(t),requestAnimationFrame(()=>{D.has(t)&&v(t)}));this.#n=e}#i(e){o(e),O?.unobserve(e);let t=D.get(e);t&&(e.style.removeProperty(`--pl-lens`),_(t)),D.delete(e)}hostDisconnected(){for(let e of this.#n)this.#i(e);this.#n.clear();for(let e of this.#r){let t=k.get(e);--t.users===0&&(e instanceof ShadowRoot&&e.removeEventListener(`scroll`,r,!0),t.observer.disconnect(),k.delete(e))}if(this.#r=[],!k.size){A?.removeEventListener(`change`,y);for(let e of j)e.removeEventListener(`change`,y)}}}})))()}N();export{M as LensEngine,m as displacementMap};