import { css } from "lit";

export const treeStyles = css`
  :host {
    display: block;
    color: var(--pl-color-foreground);
    font: 400 var(--pl-text-sm) / var(--pl-leading-normal) var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  [part="group"] {
    padding-inline-start: var(--pl-space-4);
  }

  [part="row"] {
    display: flex;
    align-items: center;
    gap: var(--pl-gap-icon);
    min-block-size: max(var(--pl-size-md), var(--pl-size-hit-min));
    padding-inline: var(--pl-space-2) var(--pl-pad-control);
    border-radius: var(--pl-radius-control);
    cursor: var(--pl-cursor-interactive);
  }

  [part="item"] {
    outline: none;
  }

  @media (hover: hover) {
    [part="item"]:not([aria-selected="true"]) > [part="row"]:hover {
      background: var(--pl-color-muted-3);
    }
  }

  [part="item"][aria-selected="true"] > [part="row"] {
    background: var(--pl-color-selected);
    color: var(--pl-color-selected-foreground);
  }

  [part="tree"]:focus-visible,
  [part="item"]:focus-visible > [part="row"] {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  [part="disclosure"] {
    display: grid;
    flex: none;
    align-self: stretch;
    place-items: center;
    inline-size: var(--pl-size-hit-min);
  }

  [part="chevron"] {
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
  }

  :host(:dir(rtl)) [part="chevron"] {
    transform: scaleX(-1);
  }

  [part="item"][aria-expanded="true"] > [part="row"] [part="chevron"] {
    transform: rotate(90deg);
  }

  [part="label"] {
    min-inline-size: 0;
    overflow-wrap: anywhere;
    padding-block: var(--pl-space-1);
  }

  @media (forced-colors: active) {
    [part="item"][aria-selected="true"] > [part="row"] {
      forced-color-adjust: none;
      background: Highlight;
      color: HighlightText;
    }

    [part="tree"]:focus-visible,
    [part="item"]:focus-visible > [part="row"] {
      outline-color: Highlight;
    }
  }
`;
