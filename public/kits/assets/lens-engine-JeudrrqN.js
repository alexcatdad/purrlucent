var e,t=new Map,n=0;function r(){!n&&t.size&&(n=requestAnimationFrame(()=>{n=0;for(let e of t.values())e.place()}))}function i(e){for(let n of t.values())if(e.contains(n.source))return!0;return!1}function a(e){for(let t=e;t;){if(t instanceof HTMLElement&&t.hasAttribute(`pl-texture`))return t;if(t!==e){let{backgroundColor:e,backgroundImage:n}=getComputedStyle(t);if(n!==`none`||!e.includes(`/`)&&!e.startsWith(`rgba(`)&&e!==`transparent`)return null}let n=t.getRootNode();t=t.assignedSlot??t.parentElement??(n instanceof ShadowRoot?n.host:null)}return null}var o=class{source;defaultRim;clip=document.createElement(`span`);plane=document.createElement(`span`);resize=new ResizeObserver(()=>this.place());constructor(t,n,r){this.source=t,this.defaultRim=r;let{clip:i,plane:a}=this;i.setAttribute(`aria-hidden`,`true`),i.style.cssText=`position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;opacity:.67;z-index:-2`,a.style.cssText=`position:absolute;left:0;top:0;transform-origin:0 0`;let o=i.attachShadow({mode:`open`});e||(e=new CSSStyleSheet,e.replaceSync(`@keyframes pl-texture-drift {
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

        [data-artwork]::after {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--pl-material-panel);
        }
        [data-artwork]::before { filter: var(--pl-material-dim, none); }
      `)),o.adoptedStyleSheets=[e],o.append(a),(n.shadowRoot??n).prepend(i),this.resize.observe(t),this.resize.observe(i)}get rim(){let e=this.source.getAttribute(`pl-texture-lens`);return e===`rim`||e!==`center`&&this.defaultRim}place(){let{clip:e,plane:t,source:n}=this,r=n===document.body||n===document.documentElement,i=e.getBoundingClientRect(),a=n.getBoundingClientRect(),o=r?0:a.left+n.clientLeft-n.scrollLeft,s=r?0:a.top+n.clientTop-n.scrollTop,c=r?document.documentElement.clientWidth:n.clientWidth,l=r?document.documentElement.clientHeight:n.clientHeight,u=this.rim?1:1.064,d=(o-i.left)*u+i.width*(1-u)/2,f=(s-i.top)*u+i.height*(1-u)/2;t.style.width=c+`px`,t.style.height=l+`px`,t.style.transform=`translate(${d}px,${f}px) scale(${u})`}sync(e){let{plane:t,source:n}=this;t.setAttribute(`pl-texture`,n.getAttribute(`pl-texture`)),t.toggleAttribute(`data-artwork`,!!e.getPropertyValue(`--pl-texture-background`).trim());for(let n of[`--pl-spacing`,`--pl-color-saffron`,`--pl-texture-size`,`--pl-texture-dot`,`--pl-texture-motion`])t.style.setProperty(n,e.getPropertyValue(n));if(t.style.setProperty(`--pl-texture-color`,e.color),t.style.setProperty(`--pl-texture-fade`,e.maskImage),n.getAttribute(`pl-texture-motion`)===`drift`){t.setAttribute(`pl-texture-motion`,`drift`);let e=e=>e.getAnimations({subtree:!0}).find(t=>t instanceof CSSAnimation&&t.animationName===`pl-texture-drift`&&t.effect.target===e),r=e(n),i=e(t);r?.startTime!=null&&i&&r.startTime!==i.startTime&&(i.startTime=r.startTime)}else t.removeAttribute(`pl-texture-motion`);this.place()}};function s(e){let i=t.get(e);i&&(i.resize.disconnect(),i.clip.remove(),t.delete(e),t.size||(window.removeEventListener(`scroll`,r,!0),window.removeEventListener(`resize`,r),cancelAnimationFrame(n),n=0))}function c(e,n,i,c){let l=n?a(e):null,u=t.get(e);if(u&&(u.source!==l||!u.clip.isConnected)&&(s(e),u=void 0),!l)return;if(u&&!i)return u.place(),u;let d=getComputedStyle(l,`::before`);if(d.content===`none`||d.backgroundImage===`none`)s(e);else return u||(t.size||(window.addEventListener(`scroll`,r,!0),window.addEventListener(`resize`,r)),u=new o(l,e,c),t.set(e,u)),u.sync(d),u.rim||u.clip.style.removeProperty(`filter`),u}var l=typeof navigator<`u`&&`userAgentData`in navigator,u=!l&&typeof navigator<`u`&&navigator.vendor===`Apple Computer, Inc.`,d=(e,t)=>Math.ceil(2*(23+.03*Math.max(e,t)));function f(e,t){return Array.from({length:t},(n,r)=>{let i=(r+.5)*e/t,a=Math.min(i,e-i);return{edge:a,bevel:Math.min(23,e/3)*(Math.exp(-i/9)-Math.exp(-(e-i)/9)),zoom:(i-e/2)*.06,interior:1-Math.exp(-a/12)}})}function p(e,t,n,r=e,i=t){let a=new Uint8ClampedArray(r*i*4),o=d(e,t),s=f(e,r),c=f(t,i),l=0;for(let e of c)for(let t of s){let r=t.edge<n&&e.edge<n&&(n-t.edge)**2+(n-e.edge)**2>n**2;a[l++]=r?128:255*(.5+(t.bevel-t.zoom*e.interior)/o),a[l++]=r?128:255*(.5+(e.bevel-e.zoom*t.interior)/o),a[l++]=128,a[l++]=255}return a}var m=`http://www.w3.org/2000/svg`;function h(e,t){let n=document.createElementNS(m,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n}var g=new WeakMap,_=0;function v(e,t,n,r){let i=g.get(e);if(!i?.svg.isConnected){let t=document.createElementNS(m,`svg`);t.setAttribute(`aria-hidden`,`true`),t.style.cssText=`position: absolute; inline-size: 0; block-size: 0`,(e instanceof Document?e.body:e).append(t),i={svg:t,lenses:new Map},g.set(e,i)}let a=`${t} ${n} ${r}`,o=i.lenses.get(a);if(!o){let e=document.createElement(`canvas`);e.width=Math.min(t,512),e.height=Math.min(n,512),e.getContext(`2d`).putImageData(new ImageData(p(t,n,r,e.width,e.height),e.width,e.height),0,0);let s=h(`filter`,{id:`pl-lens-${_++}`,x:`0`,y:`0`,width:`${t}`,height:`${n}`,filterUnits:`userSpaceOnUse`,primitiveUnits:`userSpaceOnUse`,"color-interpolation-filters":`sRGB`}),c=h(`feMerge`,{result:`map`});c.append(h(`feMergeNode`,{in:`still`}),h(`feMergeNode`,{in:`rim`})),s.append(h(`feFlood`,{"flood-color":`rgb(128 128 128)`,result:`still`}),h(`feImage`,{href:e.toDataURL(),width:String(t),height:String(n),preserveAspectRatio:`none`,result:`rim`}),c,h(`feDisplacementMap`,{in:`SourceGraphic`,in2:`map`,scale:String(d(t,n)),xChannelSelector:`R`,yChannelSelector:`G`})),i.svg.append(s),o={filter:s,users:0,key:a,lenses:i.lenses},i.lenses.set(a,o)}return o.users++,o}function y(e){--e.users>0||(e.lenses.get(e.key)===e&&e.lenses.delete(e.key),e.filter.remove())}var b=new Map;function x(e,t=!1){let n=b.get(e),r=e.offsetWidth,i=e.offsetHeight,a=getComputedStyle(e),o=!!(r&&i&&a.backdropFilter!==`none`),s=c(e,o,t,l),u=s?.rim?s.clip:void 0;if(s&&e.style.removeProperty(`--pl-lens`),o&&(u||l&&!s)){let t=Number.parseFloat(a.borderTopLeftRadius),o=Math.round(Math.min(t||0,r/2,i/2)),s=(u??e).getRootNode();if(n?.key===`${r} ${i} ${o}`&&n.filter.getRootNode()===s&&(u?u.style.filter:e.style.getPropertyValue(`--pl-lens`)))return;let c=v(s,r,i,o);u?u.style.filter=`url(#${c.filter.id})`:e.style.setProperty(`--pl-lens`,`url(#${c.filter.id})`),b.set(e,c)}else n&&(e.style.removeProperty(`--pl-lens`),b.set(e,void 0));n&&y(n)}var S=(l||u)&&typeof ResizeObserver<`u`?new ResizeObserver(e=>{requestAnimationFrame(()=>{for(let{target:t}of e)b.has(t)&&x(t)})}):void 0,C=new Map,w=l||u?matchMedia(`(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)`):void 0;function T(){for(let e of b.keys())x(e,!0)}var E=l||u?[matchMedia(`(prefers-color-scheme: dark)`),matchMedia(`(prefers-reduced-motion: reduce)`)]:[];function D(e){let t=[];if(!C.size){w?.addEventListener(`change`,T);for(let e of E)e.addEventListener(`change`,T)}for(let n=e.getRootNode();;n=n.host.getRootNode()){let e=C.get(n);if(!e){let t=new MutationObserver(e=>{e.some(e=>e.attributeName!==`style`&&e.attributeName!==`class`||i(e.target))&&T()});n instanceof ShadowRoot&&n.addEventListener(`scroll`,r,!0),t.observe(n,{subtree:!0,attributes:!0,attributeFilter:[`pl-material`,`pl-glass`,`pl-texture`,`pl-texture-lens`,`pl-texture-motion`,`pl-theme`,`style`,`class`]}),e={observer:t,users:0},C.set(n,e)}if(e.users++,t.push(n),!(n instanceof ShadowRoot))break}return t}var O=class{#e;#t;#n=new Set;#r=[];constructor(e,t){this.#e=e,this.#t=t}hostConnected(){S&&(this.#r=D(this.#e),this.hostUpdated())}hostUpdated(){if(!S||!this.#e.isConnected)return;let e=new Set;if(typeof this.#t==`string`)for(let t of this.#e.shadowRoot?.querySelectorAll(this.#t)??[])e.add(t);else{let t=this.#t?this.#t():this.#e;t&&e.add(t)}for(let t of this.#n)e.has(t)||this.#i(t);for(let t of e)this.#n.has(t)?x(t):(b.set(t,void 0),S.observe(t),requestAnimationFrame(()=>{b.has(t)&&x(t)}));this.#n=e}#i(e){s(e),S?.unobserve(e);let t=b.get(e);t&&(e.style.removeProperty(`--pl-lens`),y(t)),b.delete(e)}hostDisconnected(){for(let e of this.#n)this.#i(e);this.#n.clear();for(let e of this.#r){let t=C.get(e);--t.users===0&&(e instanceof ShadowRoot&&e.removeEventListener(`scroll`,r,!0),t.observer.disconnect(),C.delete(e))}if(this.#r=[],!C.size){w?.removeEventListener(`change`,T);for(let e of E)e.removeEventListener(`change`,T)}}};export{O as LensEngine,p as displacementMap};