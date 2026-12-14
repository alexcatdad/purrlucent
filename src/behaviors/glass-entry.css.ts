import { css } from "lit";

/** Entry from the side the anchor actually ended up on after viewport fitting. */
export const glassEntryStyles = css`
  [data-glass-entry]:popover-open {
    animation: var(--pl-material-entry-animation, none)
      var(--_entry-duration, var(--pl-duration)) var(--pl-ease-out);
  }

  [data-glass-entry="bottom"] {
    --_entry-y: calc(-1 * var(--pl-space-1));
  }

  [data-glass-entry="top"] {
    --_entry-y: var(--pl-space-1);
  }

  [data-glass-entry="right"] {
    --_entry-x: calc(-1 * var(--pl-space-1));
  }

  [data-glass-entry="left"] {
    --_entry-x: var(--pl-space-1);
  }

  @keyframes pl-glass-entry {
    from {
      translate: var(--_entry-x, 0) var(--_entry-y, 0);
    }

    to {
      translate: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-glass-entry]:popover-open {
      animation: none;
    }
  }
`;
