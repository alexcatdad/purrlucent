import { css } from "lit";

export const linkStyles = css`
  a {
    padding-block: var(--pl-space-0-5);
    color: inherit;
    overflow-wrap: anywhere;
  }

  a:any-link {
    color: var(--pl-color-accent-text);
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }

  @media (hover: hover) {
    a:any-link:hover {
      text-decoration-thickness: 2px;
    }
  }

  a:any-link:active {
    color: var(--pl-color-foreground);
    text-decoration-thickness: 2px;
  }

  a:focus-visible {
    border-radius: var(--pl-radius-control-inner);
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  @media (forced-colors: active) {
    a:any-link {
      color: LinkText;
    }

    a:active {
      color: ActiveText;
    }

    a:focus-visible {
      outline-color: Highlight;
    }
  }
`;
