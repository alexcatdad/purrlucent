import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,n,s as r,t as i}from"./lit-DkQ7ggbD.js";import{n as a,r as o}from"./iframe-Cod5QeOj.js";import{n as s,t as c}from"./lens-CK59bb23.js";import{t as l}from"./checkbox-6E-W3_Ya.js";import{n as u}from"./button-CwBVBUmn.js";import{r as d,t as f}from"./isolate-Dw2Yrcnw.js";import{t as p}from"./input-DAPhrMlt.js";import{t as m}from"./card-Ct3ZPRDt.js";import{t as h}from"./field-DizlntCw.js";import{t as g}from"./input-otp-C-ECAcxT.js";import{n as _}from"./toast-lJWDQS5z.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{a(),s(),i(),f(),u(),m(),l(),h(),g(),p(),_(),v={title:`Patterns/Sign-in`},y=`123456`,b=30,x=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,S=`Enter the 6-digit code.`,C=`That code is not right. Try again.`,w={Apple:`M12 3 L21 12 L12 21 L3 12 Z`,Google:`M12 3 a9 9 0 1 0 0.001 0 Z`,GitHub:`M4 4 H20 V20 H4 Z`},T=Object.keys(w),E=class extends n{static properties={step:{reflect:!0},mode:{reflect:!0},logo:{type:Boolean},providers:{type:Boolean},complete:{type:Boolean},email:{},password:{},code:{},showErrors:{type:Boolean,attribute:`show-errors`},emailError:{state:!0},passwordError:{state:!0},left:{state:!0},resent:{state:!0}};#e=0;#t=0;constructor(){super(),new c(this,`pl-card`),this.step=`credentials`,this.mode=`password`,this.logo=!1,this.providers=!1,this.complete=!1,this.email=``,this.password=``,this.code=``,this.showErrors=!1,this.emailError=``,this.passwordError=``,this.left=0,this.resent=!1}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.#t)}willUpdate(e){e.has(`step`)&&(this.step===`code`?this.#i():clearInterval(this.#t))}async firstUpdated(){this.showErrors&&(this.step===`credentials`?this.#a():this.step===`code`&&(await this.#n?.updateComplete,this.#d()))}get#n(){return this.renderRoot.querySelector(`pl-input-otp`)}async#r(e){await this.updateComplete;let t=this.renderRoot.querySelector(e);await t?.updateComplete,t?.focus()}#i(){clearInterval(this.#t),this.#e=Date.now()+b*1e3,this.left=b,this.#t=window.setInterval(()=>{this.left=Math.max(0,Math.ceil((this.#e-Date.now())/1e3)),this.left||clearInterval(this.#t)},1e3)}#a(){return this.emailError=this.email.trim()?x.test(this.email.trim())?``:`Enter an email address like name@example.com.`:`Enter your email address.`,this.passwordError=this.mode===`password`&&this.password.length<8?`Use at least 8 characters.`:``,!this.emailError&&!this.passwordError}#o=e=>{e.preventDefault(),this.#a()?this.mode===`sso`?(this.step=`redirect`,this.#r(`h1`)):this.mode===`magic`?(this.step=`sent`,this.#r(`h1`)):(this.code=``,this.resent=!1,this.step=`code`,this.#r(`pl-input-otp`)):this.#r(this.emailError?`pl-input[name=email]`:`pl-input[name=password]`)};#s=()=>{this.step=`done`,this.renderRoot.querySelector(`pl-toaster`)?.show({title:`Signed in`,description:`Passkey verified.`}),this.#r(`h1`)};#c=e=>e.preventDefault();#l=e=>{e.preventDefault(),this.#m()};#u(e){let t=this.#n;t&&(t.setCustomValidity(e),t.dispatchEvent(new Event(`invalid`)))}#d=e=>{e?.preventDefault(),this.code.length<6?(this.#u(S),this.#n?.focus()):this.code===y?(this.#n?.setCustomValidity(``),this.step=`done`,this.renderRoot.querySelector(`pl-toaster`)?.show({title:`Signed in`,description:`Welcome back.`}),this.#r(`h1`)):(this.#u(C),this.#n?.focus())};#f=()=>{this.left>0||(this.code=``,this.resent=!0,this.#n?.setCustomValidity(``),this.#i(),this.#r(`pl-input-otp`))};#p=()=>{this.email=``,this.password=``,this.emailError=``,this.passwordError=``,this.step=`credentials`,this.#r(`pl-input[name=email]`)};#m=()=>{this.renderRoot.querySelector(`pl-toaster`)?.show({title:`Check your email`,description:`If an account exists, a reset link is on its way.`})};#h=e=>{this.email=e.detail.value,this.emailError=``};#g=e=>{this.password=e.detail.value,this.passwordError=``};#_=e=>{this.code=e.detail.value,this.#n?.setCustomValidity(``)};#v(){return this.logo?r`<svg
          class="logo"
          role="img"
          aria-label="Company logo"
          viewBox="0 0 24 24"
        >
          <rect width="24" height="24" rx="6" fill="currentColor" />
          <circle cx="12" cy="12" r="5" fill="var(--pl-color-background)" />
        </svg>`:``}#y(){return r`<div class="providers">
        ${T.map(e=>r`<pl-button variant="secondary" size="lg"
              ><svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${w[e]} fill="currentColor" /></svg
              >Continue with ${e}</pl-button
            >`)}
      </div>
      <div class="divider" aria-hidden="true"><span>or</span></div>`}#b(){return r`<p slot="footer" class="terms">
      By continuing you agree to the
      <a href="#terms" @click=${this.#c}>Terms of Service</a> and the
      <a href="#privacy" @click=${this.#c}>Privacy Policy</a>.
    </p>`}#x(e){return r`<pl-field ?invalid=${!!this.emailError}>
      <label slot="label">${e}</label>
      <pl-input
        type="text"
        inputmode="email"
        name="email"
        autocomplete="email"
        placeholder="name@example.com"
        .value=${this.email}
        @pl-input=${this.#h}
      ></pl-input>
      <span slot="error">${this.emailError}</span>
    </pl-field>`}#S(){let e=this.mode===`sso`;return r`<pl-card>
      <h1 slot="title" tabindex="-1">
        ${e?`Sign in with single sign-on`:`Sign in with a link`}
      </h1>
      <span slot="description"
        >${e?`Enter your work email and we will find your company's sign-in.`:`We will email you a link that signs you in.`}</span
      >
      <form novalidate @submit=${this.#o}>
        ${this.#x(e?`Work email`:`Email`)}
        <div class="actions">
          <pl-button type="submit" variant="primary" size="lg"
            >${e?`Continue`:`Send link`}</pl-button
          >
        </div>
      </form>
    </pl-card>`}#C(){return r`<pl-card>
      <h1 slot="title" tabindex="-1">Sign in with a passkey</h1>
      <span slot="description"
        >Use your fingerprint, face or screen lock instead of a password.</span
      >
      <pl-button variant="primary" size="lg" @click=${this.#s}
        >Sign in with a passkey</pl-button
      >
    </pl-card>`}#w(){return r`<pl-card>
      <h1 slot="title" tabindex="-1">Single sign-on</h1>
      <span slot="description">Your work email is ${this.email}.</span>
      <p class="hint" role="status">Redirecting to your company's sign-in</p>
      <pl-button variant="ghost" @click=${this.#p}
        >Use a different email</pl-button
      >
    </pl-card>`}#T(){return r`<pl-card>
      <h1 slot="title" tabindex="-1">Check your email</h1>
      <span slot="description">We sent a sign-in link to ${this.email}.</span>
      <pl-button variant="ghost" @click=${this.#p}
        >Use a different email</pl-button
      >
    </pl-card>`}#E(){return this.mode===`sso`||this.mode===`magic`?this.#S():this.mode===`passkey`?this.#C():r`<pl-card>
      <h1 slot="title" tabindex="-1">Sign in</h1>
      <span slot="description">Use your email and password to continue.</span>
      <form novalidate @submit=${this.#o}>
        ${this.providers?this.#y():``}
        ${this.#x(`Email`)}
        <pl-field ?invalid=${!!this.passwordError}>
          <label slot="label">Password</label>
          <pl-input
            type="password"
            name="password"
            autocomplete="current-password"
            .value=${this.password}
            @pl-input=${this.#g}
          ></pl-input>
          <span slot="error">${this.passwordError}</span>
        </pl-field>
        <pl-checkbox name="keep"
          >${this.complete?`Remember me`:`Keep me signed in`}</pl-checkbox
        >
        <div class="actions">
          <pl-button type="submit" variant="primary" size="lg"
            >Continue</pl-button
          >
          ${this.complete?r`<a href="#forgot" @click=${this.#l}
                  >Forgot password?</a
                >`:r`<pl-button variant="ghost" @click=${this.#m}
                  >Forgot password</pl-button
                >`}
        </div>
      </form>
      ${this.complete?r`<p class="hint">
              New here?
              <a href="#create" @click=${this.#c}>Create an account</a>
            </p>`:``}
      ${this.complete?this.#b():``}
    </pl-card>`}#D(){return r`<pl-card>
      <h1 slot="title" tabindex="-1">Enter the code</h1>
      <span slot="description"
        >We sent a 6-digit code to ${this.email||`your email`}.</span
      >
      <form novalidate @submit=${this.#d}>
        <!-- Above the code field: the field's own message, shown when it
             loses focus, would otherwise push this button from under the
             pointer that is pressing it. -->
        <div class="resend">
          <pl-button
            variant="ghost"
            ?disabled=${this.left>0}
            @click=${this.#f}
            >Send a new code</pl-button
          >
          <p class="hint">
            <span role="status"
              >${this.resent?`A new code is on its way.`:``}</span
            >
            ${this.left>0?r`<span>You can ask for another in ${this.left}s.</span>`:``}
          </p>
        </div>
        <pl-input-otp
          length="6"
          name="code"
          label="Verification code"
          incomplete-message=${S}
          .value=${this.code}
          @pl-input=${this.#_}
          @pl-complete=${()=>this.#d()}
        ></pl-input-otp>
        <div class="actions">
          <pl-button type="submit" variant="primary" size="lg"
            >Verify</pl-button
          >
        </div>
      </form>
    </pl-card>`}#O(){return r`<pl-card>
      <h1 slot="title" tabindex="-1">You are signed in</h1>
      <span slot="description"
        >Welcome back${this.email?`, ${this.email}`:``}.</span
      >
      <pl-button variant="secondary" size="lg" @click=${this.#p}
        >Sign out</pl-button
      >
    </pl-card>`}render(){let e={code:()=>this.#D(),done:()=>this.#O(),redirect:()=>this.#w(),sent:()=>this.#T(),credentials:()=>this.#E()}[this.step];return r`${this.#v()}${e()}<pl-toaster></pl-toaster>`}static styles=t`
    pl-card {
      ${o}
      --_panel-base: var(--pl-color-surface-content);
      border-radius: var(--sb-panel-radius, var(--pl-radius-control));
    }

    ${d}

    :host {
      display: block;
      box-sizing: border-box;
      inline-size: min(100%, calc(var(--pl-spacing) * 100));
      color: var(--pl-color-foreground);
      font: 400 var(--pl-text-base) / var(--pl-leading-body) var(--pl-font-sans);
    }

    form {
      display: grid;
      gap: var(--pl-space-4);
    }

    .actions {
      display: grid;
      gap: var(--pl-gap-controls);
    }

    .resend {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--pl-gap-controls);
    }

    .hint {
      margin: 0;
      color: var(--pl-color-muted-foreground);
      font-size: var(--pl-text-sm);
    }

    h1 {
      margin: 0;
    }

    .logo {
      display: block;
      inline-size: calc(var(--pl-spacing) * 10);
      block-size: calc(var(--pl-spacing) * 10);
      margin: 0 auto var(--pl-space-4);
      color: var(--pl-color-foreground);
    }

    .providers {
      display: grid;
      gap: var(--pl-gap-controls);
    }

    .divider {
      display: flex;
      align-items: center;
      gap: var(--pl-space-3);
      color: var(--pl-color-muted-foreground);
      font-size: var(--pl-text-sm);
    }

    .divider::before,
    .divider::after {
      content: "";
      flex: 1;
      block-size: 1px;
      background: var(--pl-color-border);
    }

    .terms {
      margin: 0;
      color: var(--pl-color-muted-foreground);
      font-size: var(--pl-text-sm);
    }

    .hint + .hint,
    form + .hint {
      margin-block-start: var(--pl-space-4);
    }

    a {
      color: var(--pl-color-foreground);
      text-decoration: underline;
    }

    .actions a {
      justify-self: center;
    }
  `},customElements.get(`sign-in-demo`)||customElements.define(`sign-in-demo`,E),D=e=>r`<div
    style="display:flex;flex-wrap:wrap;justify-content:center;gap:var(--pl-space-4);padding:var(--pl-space-4)"
  >
    ${e}
  </div>`,O={render:()=>D(r`<sign-in-demo></sign-in-demo>`)},k={render:()=>D(r`<sign-in-demo step="code" email="hello@example.com"></sign-in-demo>`)},A={render:()=>D(r`
      <sign-in-demo show-errors email="hello" password="short"></sign-in-demo>
      <sign-in-demo
        show-errors
        step="code"
        email="hello@example.com"
        code="000000"
      ></sign-in-demo>
    `)},j={render:()=>D(r`<sign-in-demo logo></sign-in-demo>`)},M={render:()=>D(r`<sign-in-demo providers></sign-in-demo>`)},N={render:()=>D(r`<sign-in-demo mode="sso"></sign-in-demo>`)},P={render:()=>D(r`<sign-in-demo mode="passkey"></sign-in-demo>`)},F={render:()=>D(r`<sign-in-demo mode="magic"></sign-in-demo>`)},I={render:()=>D(r`<sign-in-demo logo providers complete></sign-in-demo>`)},L={render:()=>D(r`<sign-in-demo></sign-in-demo>`),globals:{dir:`rtl`}},R={render:()=>D(r`<sign-in-demo></sign-in-demo>`),globals:{material:`glass`,theme:`dark`,contrast:`more`}},z=[`Default`,`Code`,`ErrorStates`,`WithLogo`,`Providers`,`Sso`,`Passkey`,`MagicLink`,`Complete`,`Rtl`,`Glass`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo></sign-in-demo>\`),
}`,...O.parameters?.docs?.source},description:{story:`Step 1: email and password. Enter submits; an empty or invalid email and a short password show a field error.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(
      html\`<sign-in-demo step="code" email="hello@example.com"></sign-in-demo>\`,
    ),
}`,...k.parameters?.docs?.source},description:{story:`Step 2: the one-time code. Type 123456 to sign in; any other code is rejected. A new code can be sent once the countdown ends.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(html\`
      <sign-in-demo show-errors email="hello" password="short"></sign-in-demo>
      <sign-in-demo
        show-errors
        step="code"
        email="hello@example.com"
        code="000000"
      ></sign-in-demo>
    \`),
}`,...A.parameters?.docs?.source},description:{story:`Both steps with their errors showing: a bad email and a short password, then a wrong code.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo logo></sign-in-demo>\`),
}`,...j.parameters?.docs?.source},description:{story:`The sign-in with a logo above the card.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo providers></sign-in-demo>\`),
}`,...M.parameters?.docs?.source},description:{story:`Provider buttons above the email and password, split by an "or" divider.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo mode="sso"></sign-in-demo>\`),
}`,...N.parameters?.docs?.source},description:{story:`Single sign-on: a work email and Continue hand off to the company's sign-in.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo mode="passkey"></sign-in-demo>\`),
}`,...P.parameters?.docs?.source},description:{story:`A passkey replaces the password: one button signs in.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo mode="magic"></sign-in-demo>\`),
}`,...F.parameters?.docs?.source},description:{story:`A magic link: an email and Send link lead to the "Check your email" state.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () =>
    page(html\`<sign-in-demo logo providers complete></sign-in-demo>\`),
}`,...I.parameters?.docs?.source},description:{story:`Everything together: logo, providers, email and password, remember me, forgot password, create account and terms.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo></sign-in-demo>\`),
  globals: { dir: "rtl" },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => page(html\`<sign-in-demo></sign-in-demo>\`),
  globals: { material: "glass", theme: "dark", contrast: "more" },
}`,...R.parameters?.docs?.source}}}})))()}B();export{k as Code,I as Complete,O as Default,A as ErrorStates,R as Glass,F as MagicLink,P as Passkey,M as Providers,L as Rtl,N as Sso,j as WithLogo,z as __namedExportsOrder,v as default};