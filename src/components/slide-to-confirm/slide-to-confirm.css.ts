import { css } from "lit";

export const slideToConfirmStyles = css`
  :host {
    display: block;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  [part="track"] {
    --_thumb-size: var(--pl-touch-min);

    position: relative;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    min-block-size: var(--_thumb-size);
    padding-block: var(--pl-space-1);
    padding-inline: calc(var(--_thumb-size) + var(--pl-space-1));
    border-radius: var(--pl-radius-control);
    background-color: var(--pl-color-secondary);
    box-shadow: inset 0 0 0 1px var(--pl-color-input-border);
    overflow-wrap: anywhere;
    text-align: center;
    user-select: none;
  }

  [part="thumb"] {
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc((100% - var(--_thumb-size)) * var(--_progress, 0));
    display: grid;
    place-items: center;
    inline-size: var(--_thumb-size);
    border-radius: inherit;
    background-color: var(--pl-color-selected);
    color: var(--pl-color-selected-foreground);
    font-size: var(--pl-text-lg);
    cursor: grab;
    touch-action: pan-y;
  }

  [part="thumb"]:active {
    cursor: grabbing;
  }

  :host(:dir(rtl)) [part="thumb"] span {
    scale: -1 1;
  }

  :host([disabled]) [part="track"] {
    color: var(--pl-color-muted-foreground);
  }

  :host([disabled]) [part="thumb"] {
    opacity: 0.45;
    cursor: var(--pl-cursor-disabled);
  }

  [part="actions"] {
    display: grid;
    justify-items: start;
    gap: var(--pl-gap-controls);
    margin-block-start: var(--pl-space-2);
  }

  .confirmation {
    display: flex;
    flex-wrap: wrap;
    gap: var(--pl-gap-controls);
  }

  @media (forced-colors: active) {
    [part="track"] {
      outline: 1px solid CanvasText;
      outline-offset: -1px;
    }

    [part="thumb"] {
      forced-color-adjust: none;
      background-color: Highlight;
      color: HighlightText;
    }

    :host([disabled]) [part="thumb"] {
      opacity: 1;
      background-color: GrayText;
      color: Canvas;
    }
  }
`;
