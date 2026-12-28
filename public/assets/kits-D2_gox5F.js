import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,l as r,p as i}from"./blocks-Dav4ot7s.js";import{u as a}from"./chunk-242VQQM5-X1foOmTu.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./guide-markdown-Brr1Tht5.js";import{n as u,t as d}from"./kit-links-B3zH1pju.js";var f;function p(){return(p=e((()=>{f=`# Starter kits

Purrlucent includes five editable starter kits built with HTML, CSS, and TypeScript. Start with a full page or copy the sections you need into your own project.

## Open a kit

From a project with Vite 8 and Purrlucent installed, copy the kit directory and start Vite with the included config. [Install Purrlucent](./install.md)

\`\`\`sh
cp -R node_modules/purrlucent/kits ./starter-kits
npm exec -- vite --config ./starter-kits/vite.config.ts --open /product-site/index.html
\`\`\`

The config serves the copied directory as the site root. Use these paths to open the other demos.

| Kit           | Path                       | Included examples                                                                                                             |
| ------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Product site  | \`/product-site/index.html\` | Split hero, feature sections, FAQ, and expanded footer. \`/product-site/centered.html\` has a centered hero and compact footer. |
| Onboarding    | \`/onboarding/index.html\`   | Account creation, password reset, invitation, profile, and workspace setup.                                                   |
| Admin         | \`/admin/index.html\`        | Support queue with search, status filters, bulk resolution, request details, and retry.                                       |
| Billing       | \`/billing/index.html\`      | Monthly and yearly pricing, plan comparisons, confirmed changes, undo, and invoice history.                                   |
| Documentation | \`/docs/index.html\`         | Installation and theming articles with navigation, contents, and copyable code.                                               |

## Adapt a kit

Edit the page’s HTML and its adjacent \`styles.css\` and \`main.ts\`. Keep the associated assets and the shared files used by the page. The product and documentation kits use \`site-chrome.css\` for the header and footer and \`site-navigation.ts\` for disclosure keyboard behavior. \`shared.css\` sets the base page styles.

The shared stylesheet imports the Purrlucent tokens. Each page’s TypeScript imports the components it uses. To copy a product section, find the named HTML comments in \`product-site/index.html\` or \`product-site/centered.html\`. Keep the styles and imports that the section uses, update links and image paths for your app, and preserve the relationships between heading IDs and their labels.

The onboarding, admin, and billing kits use sample data and client-side interactions. Connect your application’s services when you adapt those flows.

## Build the kits

Build the edited pages with the same config.

\`\`\`sh
npm exec -- vite build --config ./starter-kits/vite.config.ts
\`\`\`

Vite writes the static pages and assets to \`starter-kits/dist/\`.
`})))()}var m;function h(){return(h=e((()=>{m=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Purrlucent — Web components for your app</title>
    <link rel="stylesheet" href="../shared.css" />
    <link rel="stylesheet" href="../site-chrome.css" />
    <link rel="stylesheet" href="./styles.css" />
    <script type="module" src="./main.ts"><\/script>
  </head>
  <body>
    <!-- Header -->
    <a class="kit-skip" href="#main">Skip to content</a>
    <header class="kit-header">
      <div class="kit-container kit-header-inner">
        <a class="kit-brand" href="./index.html" aria-current="page">
          <span class="kit-brand-mark" aria-hidden="true"></span>Purrlucent
        </a>
        <nav class="kit-desktop-nav" aria-label="Main">
          <ul class="kit-site-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="../docs/index.html">Docs</a></li>
            <li>
              <a class="kit-action" href="../docs/index.html#install"
                >Install</a
              >
            </li>
          </ul>
        </nav>
        <details class="kit-mobile-menu" data-kit-disclosure>
          <summary class="kit-action">Menu</summary>
          <nav aria-label="Main">
            <ul class="kit-site-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="../docs/index.html">Docs</a></li>
              <li>
                <a class="kit-action" href="../docs/index.html#install"
                  >Install</a
                >
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
    <!-- /Header -->

    <main id="main" tabindex="-1">
      <!-- Hero -->
      <section class="product-hero" aria-labelledby="product-title">
        <div class="kit-container product-hero-inner">
          <div class="product-hero-copy">
            <h1 id="product-title">Web components for your app.</h1>
            <p>
              Build forms, navigation, and data-rich screens with accessible
              custom elements that work across frameworks.
            </p>
            <div class="product-actions">
              <a
                class="kit-action kit-action-primary"
                href="../docs/index.html#install"
                >Install</a
              >
              <a
                class="kit-action"
                href="https://purrlucent.escu.dev/?path=/story/actions-button--default"
                >Browse components</a
              >
            </div>
          </div>
          <figure class="product-preview">
            <img
              src="./dashboard.png"
              alt="Analytics dashboard with revenue and order charts above a recent orders table"
              width="1280"
              height="800"
              fetchpriority="high"
            />
            <figcaption>Purrlucent analytics dashboard</figcaption>
          </figure>
        </div>
      </section>
      <!-- /Hero -->

      <!-- Feature grid -->
      <section
        class="kit-container product-section"
        id="features"
        tabindex="-1"
        aria-labelledby="features-title"
      >
        <div class="product-section-intro">
          <h2 id="features-title">Components for everyday app screens</h2>
          <p>Use the same library for a single form or a full workspace.</p>
        </div>
        <ul class="product-feature-grid" role="list">
          <li>
            <h3>Forms</h3>
            <p>
              Collect choices, dates, and text with controls that participate in
              native form submission and validation.
            </p>
            <a
              href="https://purrlucent.escu.dev/?path=/story/forms-input--default"
              >Explore inputs</a
            >
          </li>
          <li>
            <h3>Navigation</h3>
            <p>
              Organize your workspace with sidebars, breadcrumbs, and menus that
              support keyboard navigation.
            </p>
            <a
              href="https://purrlucent.escu.dev/?path=/story/navigation-navigation-menu--default"
              >Explore navigation</a
            >
          </li>
          <li>
            <h3>Data display</h3>
            <p>
              Give people ways to sort and page through records, and show
              changes over time with charts.
            </p>
            <a
              href="https://purrlucent.escu.dev/?path=/story/data-data-table--default"
              >Explore data tables</a
            >
          </li>
        </ul>
      </section>

      <!-- /Feature grid -->

      <!-- Code feature -->
      <section class="product-band" aria-labelledby="integrate-title">
        <div class="kit-container product-section product-split">
          <div class="product-section-intro">
            <h2 id="integrate-title">Import the parts you use</h2>
            <p>
              Import the shared tokens and register each component from its own
              package entry. Then use the elements in HTML or in your
              framework’s templates.
            </p>
            <a href="../docs/index.html#first-component"
              >Add your first component</a
            >
          </div>
          <div class="product-code">
            <figure>
              <figcaption>main.ts</figcaption>
              <pre dir="ltr"><code>import "purrlucent/tokens.css";
import "purrlucent/button";</code></pre>
            </figure>
            <figure>
              <figcaption>index.html</figcaption>
              <pre
                dir="ltr"
              ><code>&lt;pl-button variant="primary"&gt;Save&lt;/pl-button&gt;</code></pre>
            </figure>
          </div>
        </div>
      </section>

      <!-- /Code feature -->

      <!-- Theme feature -->
      <section
        class="kit-container product-section product-split"
        aria-labelledby="theme-title"
      >
        <div class="product-section-intro">
          <h2 id="theme-title">One palette for light and dark</h2>
          <p>
            Set an accent, ink, and paper color to match your app. Purrlucent’s
            tokens derive surfaces and text colors for both schemes.
          </p>
          <a href="../docs/theming.html">Read the theming guide</a>
        </div>
        <div class="product-schemes">
          <div class="product-scheme product-scheme-light">
            <h3>Light</h3>
            <ul role="list">
              <li><span aria-hidden="true"></span>Canvas</li>
              <li><span aria-hidden="true"></span>Text</li>
              <li><span aria-hidden="true"></span>Accent</li>
            </ul>
          </div>
          <div class="product-scheme product-scheme-dark">
            <h3>Dark</h3>
            <ul role="list">
              <li><span aria-hidden="true"></span>Canvas</li>
              <li><span aria-hidden="true"></span>Text</li>
              <li><span aria-hidden="true"></span>Accent</li>
            </ul>
          </div>
        </div>
      </section>
      <!-- /Theme feature -->

      <!-- FAQ -->
      <section
        class="product-band"
        id="faq"
        tabindex="-1"
        aria-labelledby="faq-title"
      >
        <div class="kit-container product-section product-faq">
          <h2 id="faq-title">Frequently asked questions</h2>
          <pl-accordion level="3">
            <pl-accordion-item value="framework">
              <span slot="heading">Do I need a specific framework?</span>
              <p>
                Purrlucent uses standard custom elements. Use it with plain
                HTML, React, Vue, or any framework that accepts custom elements.
              </p>
            </pl-accordion-item>
            <pl-accordion-item value="imports">
              <span slot="heading">Can I load components individually?</span>
              <p>
                Yes. Each component has its own entry point, such as
                <code>purrlucent/button</code>. Import the tokens once and add
                the components you need.
              </p>
            </pl-accordion-item>
            <pl-accordion-item value="license">
              <span slot="heading">Can I use it in a commercial app?</span>
              <p>
                Yes. Purrlucent is available under the
                <a
                  href="https://github.com/alexcatdad/purrlucent/blob/main/LICENSE"
                  >Apache 2.0 license</a
                >.
              </p>
            </pl-accordion-item>
          </pl-accordion>
        </div>
      </section>
      <!-- /FAQ -->

      <!-- Closing action -->
      <section
        class="kit-container product-section product-closing"
        aria-labelledby="closing-title"
      >
        <h2 id="closing-title">Add Purrlucent to your project</h2>
        <a
          class="kit-action kit-action-primary"
          href="../docs/index.html#install"
          >Install Purrlucent</a
        >
      </section>
      <!-- /Closing action -->
    </main>

    <!-- Footer -->
    <footer class="kit-footer">
      <div class="kit-container kit-footer-expanded">
        <div>
          <a class="kit-brand" href="./index.html">
            <span class="kit-brand-mark" aria-hidden="true"></span>Purrlucent
          </a>
          <p>Web components for forms, navigation, and data.</p>
        </div>
        <nav aria-labelledby="footer-guides">
          <h2 id="footer-guides">Guides</h2>
          <ul class="kit-footer-links">
            <li><a href="../docs/index.html#install">Installation</a></li>
            <li><a href="../docs/theming.html">Theming</a></li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-project">
          <h2 id="footer-project">Project</h2>
          <ul class="kit-footer-links">
            <li>
              <a href="https://github.com/alexcatdad/purrlucent"
                >Source on GitHub</a
              >
            </li>
            <li>
              <a href="https://www.npmjs.com/package/purrlucent">npm package</a>
            </li>
            <li>
              <a href="https://github.com/alexcatdad/purrlucent/issues"
                >Get support</a
              >
            </li>
            <li>
              <a
                href="https://github.com/alexcatdad/purrlucent/blob/main/LICENSE"
                >License</a
              >
            </li>
          </ul>
        </nav>
      </div>
    </footer>
    <!-- /Footer -->
  </body>
</html>
`})))()}var g;function _(){return(_=e((()=>{g=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Purrlucent — Web components for your app</title>
    <link rel="stylesheet" href="../shared.css" />
    <link rel="stylesheet" href="../site-chrome.css" />
    <link rel="stylesheet" href="./styles.css" />
    <script type="module" src="../site-navigation.ts"><\/script>
  </head>
  <body>
    <a class="kit-skip" href="#main">Skip to content</a>
    <header class="kit-header">
      <div class="kit-container kit-header-inner">
        <a class="kit-brand" href="./index.html">
          <span class="kit-brand-mark" aria-hidden="true"></span>Purrlucent
        </a>
        <nav class="kit-desktop-nav" aria-label="Main">
          <ul class="kit-site-links">
            <li><a href="./index.html#features">Features</a></li>
            <li><a href="./index.html#faq">FAQ</a></li>
            <li><a href="../docs/index.html">Docs</a></li>
            <li>
              <a class="kit-action" href="../docs/index.html#install"
                >Install</a
              >
            </li>
          </ul>
        </nav>
        <details class="kit-mobile-menu" data-kit-disclosure>
          <summary class="kit-action">Menu</summary>
          <nav aria-label="Main">
            <ul class="kit-site-links">
              <li><a href="./index.html#features">Features</a></li>
              <li><a href="./index.html#faq">FAQ</a></li>
              <li><a href="../docs/index.html">Docs</a></li>
              <li>
                <a class="kit-action" href="../docs/index.html#install"
                  >Install</a
                >
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>

    <main id="main" tabindex="-1">
      <!-- Hero -->
      <section class="product-hero" aria-labelledby="product-title">
        <div class="kit-container product-hero-centered">
          <h1 id="product-title">Web components for your app.</h1>
          <p>
            Build forms, navigation, and data-rich screens with accessible
            custom elements that work across frameworks.
          </p>
          <div class="product-actions">
            <a
              class="kit-action kit-action-primary"
              href="../docs/index.html#install"
              >Install</a
            >
            <a
              class="kit-action"
              href="https://purrlucent.escu.dev/?path=/story/actions-button--default"
              >Browse components</a
            >
          </div>
        </div>
      </section>
      <!-- /Hero -->
    </main>

    <!-- Footer -->
    <footer class="kit-footer">
      <div class="kit-container kit-footer-compact">
        <a class="kit-brand" href="./index.html">
          <span class="kit-brand-mark" aria-hidden="true"></span>Purrlucent
        </a>
        <nav aria-label="Footer">
          <ul class="kit-footer-links kit-site-links">
            <li><a href="../docs/index.html">Docs</a></li>
            <li>
              <a href="https://github.com/alexcatdad/purrlucent/issues"
                >Get support</a
              >
            </li>
            <li>
              <a
                href="https://github.com/alexcatdad/purrlucent/blob/main/LICENSE"
                >License</a
              >
            </li>
          </ul>
        </nav>
      </div>
    </footer>
    <!-- /Footer -->
  </body>
</html>
`})))()}var v;function y(){return(y=e((()=>{v=`@import "purrlucent/tokens.css";

:root {
  color-scheme: light dark;
  font-family: var(--pl-font-sans);
  color: var(--pl-color-foreground);
  background: var(--pl-color-background);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-size: var(--pl-text-base);
  line-height: 1.5;
}

[hidden] {
  display: none !important;
}

:where(button, input, textarea, select) {
  font: inherit;
}

:where(a) {
  color: var(--pl-color-accent-text);
  text-underline-offset: 0.18em;
}

:where(:focus-visible) {
  outline: var(--pl-ring-width) solid var(--pl-color-ring);
  outline-offset: var(--pl-ring-offset);
}

.kit-container {
  inline-size: min(100% - 2 * var(--pl-space-5), 72rem);
  margin-inline: auto;
}

.kit-skip {
  position: absolute;
  inset-block-start: var(--pl-space-2);
  inset-inline-start: var(--pl-space-2);
  z-index: 10;
  padding: var(--pl-space-2) var(--pl-space-4);
  color: var(--pl-color-foreground);
  background: var(--pl-color-background);
}

.kit-skip:not(:focus) {
  clip-path: inset(50%);
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
}
`})))()}var b;function x(){return(x=e((()=>{b=`.kit-header,
.kit-footer,
.kit-action {
  overflow-wrap: anywhere;
}

.kit-header {
  container-type: inline-size;
  background: var(--pl-color-surface-content);
  border-block-end: 1px solid var(--pl-color-border);
}

.kit-header-inner,
.kit-site-links,
.kit-footer-compact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--pl-space-3) var(--pl-space-6);
}

.kit-header-inner {
  justify-content: space-between;
  min-block-size: 4.5rem;
  padding-block: var(--pl-space-2);
}

.kit-brand {
  display: inline-flex;
  align-items: center;
  gap: var(--pl-space-2);
  max-inline-size: 100%;
  min-block-size: var(--pl-touch-min);
  color: var(--pl-color-foreground);
  font-size: var(--pl-text-lg);
  font-weight: 700;
  letter-spacing: -0.03em;
  text-decoration: none;
}

.kit-brand-mark {
  display: grid;
  flex: none;
  place-items: center;
  inline-size: 1.5em;
  aspect-ratio: 1;
  border-radius: var(--pl-radius-control);
  background: var(--pl-color-accent);
  color: var(--pl-color-accent-foreground);
}

.kit-brand-mark::before {
  inline-size: 0.23em;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
  box-shadow:
    0.32em 0,
    -0.32em 0,
    0 -0.32em,
    0 0.32em;
  content: "";
}

.kit-site-links,
.kit-footer-links {
  margin: 0;
  padding: 0;
  list-style: none;
}

.kit-site-links a,
.kit-footer-links a {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--pl-touch-min);
  font-weight: 550;
}

.kit-site-links a:not(.kit-action),
.kit-footer-links a {
  color: var(--pl-color-muted-foreground);
  text-decoration: none;
}

.kit-site-links a:hover,
.kit-site-links a[aria-current],
.kit-footer-links a:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.kit-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 0;
  max-inline-size: 100%;
  min-block-size: var(--pl-touch-min);
  border: 1px solid var(--pl-color-border);
  border-radius: var(--pl-radius-control);
  padding: var(--pl-space-2) var(--pl-space-4);
  background: var(--pl-color-surface-content);
  color: var(--pl-color-foreground);
  font-weight: 650;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
}

.kit-action:hover {
  background: var(--pl-color-muted-2);
}

.kit-action-primary,
.kit-action-primary:hover {
  border-color: transparent;
  background: var(--pl-color-accent);
  color: var(--pl-color-accent-foreground);
}

.kit-action-primary:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.kit-mobile-menu {
  display: none;
}

.kit-mobile-menu summary {
  cursor: var(--pl-cursor-interactive);
  list-style: none;
}

.kit-mobile-menu summary::-webkit-details-marker {
  display: none;
}

.kit-mobile-menu summary::after {
  flex: none;
  inline-size: 0.5em;
  block-size: 0.5em;
  margin-inline-start: var(--pl-space-2);
  border-right: 1.5px solid;
  border-block-end: 1.5px solid;
  transform: translateY(-15%) rotate(45deg);
  content: "";
}

.kit-mobile-menu[open] summary::after {
  transform: translateY(15%) rotate(225deg);
}

.kit-footer {
  border-block-start: 1px solid var(--pl-color-border);
  background: var(--pl-color-surface-content);
}

.kit-footer-compact,
.kit-footer-expanded {
  padding-block: var(--pl-space-6);
}

.kit-footer-compact {
  justify-content: space-between;
}

.kit-footer-expanded {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: var(--pl-space-6);
  padding-block: var(--pl-space-10);
}

.kit-footer h2 {
  margin: 0;
  font-size: var(--pl-text-base);
}

.kit-footer p {
  max-inline-size: 29ch;
  margin-block: 0;
  color: var(--pl-color-muted-foreground);
}

@media (max-width: 52rem) {
  .kit-desktop-nav {
    display: none;
  }

  .kit-mobile-menu {
    display: block;
    grid-area: 1 / 1 / span 2 / span 2;
  }

  .kit-header-inner {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0;
    min-block-size: 0;
  }

  .kit-header-inner .kit-brand {
    z-index: 1;
    grid-area: 1 / 1;
    align-self: start;
    justify-self: start;
  }

  .kit-mobile-menu summary {
    display: flex;
    inline-size: fit-content;
    margin-inline-start: auto;
  }

  .kit-mobile-menu .kit-site-links {
    align-items: start;
    flex-direction: column;
    gap: var(--pl-space-1);
    padding-block: var(--pl-space-3);
  }

  @container (max-width: 18em) {
    .kit-header-inner {
      grid-template-columns: minmax(0, 1fr);
      gap: var(--pl-space-2);
    }

    .kit-mobile-menu {
      grid-area: auto;
    }

    .kit-mobile-menu summary {
      margin-inline-start: 0;
    }
  }
}

@media (forced-colors: active) {
  .kit-brand-mark,
  .kit-action-primary {
    border-color: ButtonText;
  }

  .kit-brand-mark {
    border: 1px solid;
  }
}
`})))()}var S;function C(){return(C=e((()=>{S=`.product-hero,
.product-section {
  overflow-wrap: anywhere;
}

.product-hero {
  border-block-end: 1px solid var(--pl-color-border);
  background:
    radial-gradient(
      ellipse at 50% 0%,
      color-mix(in srgb, var(--pl-color-accent) 16%, transparent),
      transparent 74%
    ),
    var(--pl-color-surface-canvas);
}

.product-hero-inner,
.product-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
  align-items: center;
  gap: clamp(1.5rem, 5vw, 4rem);
}

.product-hero-inner,
.product-hero-centered {
  padding-block: clamp(3rem, 8vw, 7rem);
}

.product-hero-centered,
.product-closing {
  text-align: center;
}

.product-hero-centered h1,
.product-hero-centered p,
.product-closing h2 {
  margin-inline: auto;
}

.product-hero h1 {
  max-inline-size: 14ch;
  margin-block: 0;
  font-size: clamp(2.75rem, 5vw, 5.25rem);
  font-weight: 750;
  letter-spacing: -0.065em;
  line-height: 1.02;
  hyphens: auto;
  text-wrap: balance;
}

.product-hero p {
  max-inline-size: 46ch;
  margin-block: var(--pl-space-5) 0;
  color: var(--pl-color-muted-foreground);
  font-size: var(--pl-text-lg);
}

.product-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--pl-space-3);
  margin-block-start: var(--pl-space-6);
}

.product-hero-centered .product-actions {
  justify-content: center;
}

.product-preview {
  min-inline-size: 0;
  margin: 0;
  border: 1px solid var(--pl-color-border);
  border-radius: var(--pl-radius-panel);
  padding: var(--pl-space-2);
  background: var(--pl-color-surface-content);
  box-shadow: var(--pl-shadow-lg);
}

.product-preview img {
  display: block;
  inline-size: 100%;
  block-size: auto;
  border-radius: var(--pl-radius-row);
}

.product-preview figcaption {
  padding-block: var(--pl-space-2) var(--pl-space-1);
  padding-inline: var(--pl-space-2);
  color: var(--pl-color-muted-foreground);
  font-size: var(--pl-text-sm);
}

.product-section {
  padding-block: clamp(2.75rem, 6.5vw, 6rem);
}

.product-section h2 {
  max-inline-size: 24ch;
  margin-block: 0;
  font-size: clamp(1.9rem, 3.75vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1.13;
  hyphens: auto;
  text-wrap: balance;
}

.product-section p {
  margin-block: var(--pl-space-3) 0;
  color: var(--pl-color-muted-foreground);
}

.product-section-intro p {
  max-inline-size: 53ch;
}

.product-section-intro a,
.product-feature-grid a {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--pl-touch-min);
  margin-block-start: var(--pl-space-2);
  font-weight: 600;
}

.product-feature-grid,
.product-schemes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: var(--pl-space-4);
}

.product-feature-grid {
  margin-block: var(--pl-space-8) 0;
  padding: 0;
  list-style: none;
}

.product-feature-grid li,
.product-scheme {
  border: 1px solid var(--pl-color-border);
  border-radius: var(--pl-radius-panel);
  padding: min(var(--pl-space-6), 6vi);
  background: var(--pl-color-surface-content);
}

.product-feature-grid li {
  display: flex;
  flex-direction: column;
  align-items: start;
}

.product-feature-grid h3,
.product-scheme h3 {
  margin: 0;
  font-size: var(--pl-text-xl);
  letter-spacing: -0.025em;
}

.product-feature-grid p {
  flex: 1;
}

.product-band {
  border-block: 1px solid var(--pl-color-border);
  background: var(--pl-color-surface-content);
}

.product-code {
  display: grid;
  gap: var(--pl-space-4);
}

.product-code figure {
  min-inline-size: 0;
  margin: 0;
  border: 1px solid var(--pl-color-border);
  border-radius: var(--pl-radius-panel);
  background: var(--pl-color-surface-canvas);
}

.product-code figcaption,
.product-code pre {
  padding: var(--pl-space-3) min(var(--pl-space-4), 5vi);
  font-family: var(--pl-font-mono);
  font-size: var(--pl-text-sm);
}

.product-code figcaption {
  border-block-end: 1px solid var(--pl-color-border);
  font-weight: 700;
}

.product-code pre {
  margin: 0;
  overflow-wrap: anywhere;
  text-align: start;
  white-space: pre-wrap;
}

.product-scheme {
  background: var(--pl-color-surface-content);
  color: var(--pl-color-foreground);
}

.product-scheme-light {
  color-scheme: light;
}

.product-scheme-dark {
  color-scheme: dark;
}

.product-scheme ul {
  display: grid;
  gap: var(--pl-space-2);
  margin-block: var(--pl-space-3) 0;
  padding: 0;
  list-style: none;
}

.product-scheme li {
  display: flex;
  align-items: center;
  gap: var(--pl-space-2);
  font-size: var(--pl-text-sm);
}

.product-scheme li span {
  inline-size: 1.2em;
  aspect-ratio: 1;
  border: 1px solid var(--pl-color-border);
  border-radius: var(--pl-space-1);
  background: var(--pl-color-surface-canvas);
}

.product-scheme li:nth-child(2) span {
  background: var(--pl-color-foreground);
}

.product-scheme li:nth-child(3) span {
  background: var(--pl-color-accent);
}

.product-faq pl-accordion {
  display: block;
  max-inline-size: 48rem;
  margin-block-start: var(--pl-space-6);
}

.product-faq pl-accordion-item:not(:defined) {
  display: block;
  margin-block: var(--pl-space-4);
}

.product-faq [slot="heading"] {
  font-weight: 650;
}

.product-faq p {
  margin: 0;
  overflow-wrap: anywhere;
}

.product-closing a {
  margin-block-start: var(--pl-space-5);
}

@media (max-width: 57rem) {
  .product-hero-inner,
  .product-split {
    grid-template-columns: minmax(0, 1fr);
  }
}
`})))()}var w;function T(){return(T=e((()=>{w=`for (const disclosure of document.querySelectorAll<HTMLDetailsElement>(
  "details[data-kit-disclosure]",
)) {
  const summary = disclosure.querySelector("summary");

  disclosure.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !disclosure.open) return;
    disclosure.open = false;
    summary?.focus();
  });

  disclosure.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('a[href^="#"]')) disclosure.open = false;
  });
}
`})))()}var E;function D(){return(D=e((()=>{E=`import "purrlucent/accordion";
import "../site-navigation.ts";
`})))()}function O(e){let i={code:`code`,h2:`h2`,h3:`h3`,p:`p`,...o(),...e.components};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(r,{title:`Starter kits`}),`
`,(0,A.jsx)(t,{options:l,children:f.replace(`(./install.md)`,`(./?path=/docs/install--docs)`)}),`
`,(0,A.jsx)(i.h2,{id:`live-demos`,children:`Live demos`}),`
`,(0,A.jsxs)(`ul`,{children:[(0,A.jsx)(`li`,{children:(0,A.jsxs)(i.p,{children:[(0,A.jsx)(P,{story:`product-site`,children:`Product site`}),` ·`,` `,`
`,(0,A.jsx)(P,{story:`centered-hero`,children:`Centered hero and compact footer`})]})}),(0,A.jsx)(`li`,{children:(0,A.jsx)(P,{story:`onboarding`,children:`Onboarding`})}),(0,A.jsx)(`li`,{children:(0,A.jsx)(P,{story:`admin`,children:`Admin`})}),(0,A.jsx)(`li`,{children:(0,A.jsx)(P,{story:`billing`,children:`Billing`})}),(0,A.jsx)(`li`,{children:(0,A.jsxs)(i.p,{children:[(0,A.jsx)(P,{story:`documentation`,children:`Documentation`}),` ·`,` `,`
`,(0,A.jsx)(P,{story:`theming-article`,children:`Theming article`})]})})]}),`
`,(0,A.jsx)(i.h2,{id:`copy-sections-from-the-product-site`,children:`Copy sections from the product site`}),`
`,(0,A.jsxs)(i.p,{children:[`The split hero uses `,(0,A.jsx)(i.code,{children:`dashboard.png`}),` from the product site folder. Load the shared stylesheet and the section’s styles with the markup. The product entry point registers the FAQ accordion and loads the menu behavior.`]}),`
`,M.map(([e,t,r])=>(0,A.jsxs)(`details`,{children:[(0,A.jsx)(`summary`,{children:e}),(0,A.jsx)(n,{language:`html`,code:j(t,r)})]},e)),`
`,(0,A.jsx)(i.h3,{id:`styles-and-scripts`,children:`Styles and scripts`}),`
`,N.map(([e,t,r])=>(0,A.jsxs)(`details`,{children:[(0,A.jsx)(`summary`,{children:e}),(0,A.jsx)(n,{language:t,code:r})]},e))]})}function k(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,A.jsx)(t,{...e,children:(0,A.jsx)(O,{...e})}):O(e)}var A,j,M,N,P;function F(){return(F=e((()=>{A=a(),s(),i(),c(),d(),p(),h(),_(),y(),x(),C(),T(),D(),j=(e,t)=>{let n=`<!-- ${t} -->`,r=`<!-- /${t} -->`,i=e.indexOf(n),a=e.indexOf(r,i+n.length);if(i===-1||a===-1)throw Error(`Missing product site section: ${t}`);let o=e.slice(i+n.length,a).trimEnd().split(`
`).slice(1),s=o[0].match(/^ */)[0];return o.map(e=>e.startsWith(s)?e.slice(s.length):e).join(`
`)},M=[[`Header`,m,`Header`],[`Split hero`,m,`Hero`],[`Centered hero`,g,`Hero`],[`Feature grid`,m,`Feature grid`],[`Text and code`,m,`Code feature`],[`Color scheme preview`,m,`Theme feature`],[`FAQ`,m,`FAQ`],[`Closing action`,m,`Closing action`],[`Expanded footer`,m,`Footer`],[`Compact footer`,g,`Footer`]],N=[[`shared.css`,`css`,v],[`site-chrome.css`,`css`,b],[`product-site/styles.css`,`css`,S],[`site-navigation.ts`,`typescript`,w],[`product-site/main.ts`,`typescript`,E]],P=({story:e,children:t})=>{let n=`/story/starter-kits--`+e,r=window.frameElement?new URL(window.parent.location.href):null;return r?.searchParams.get(`path`)===`/docs/starter-kits--docs`?(r.searchParams.set(`path`,n),r.searchParams.delete(`args`),r.searchParams.delete(`kitAnchor`),(0,A.jsx)(`a`,{href:r.href,target:`_top`,onClick:e=>u(e,r),children:t})):(0,A.jsx)(`a`,{href:`./?path=`+n,target:`_top`,children:t})}})))()}F();export{P as KitLink,k as default,M as productSections,j as section,N as supportingFiles};