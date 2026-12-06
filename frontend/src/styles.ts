import { css } from "lit";

/** Shared look: HA theme variables + Bubble Card style pills. */
export const baseStyles = css`
  :host {
    --tr-radius: 32px;
    --tr-fill: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    --tr-fill-strong: color-mix(in srgb, var(--primary-text-color, #212121) 11%, transparent);
    --tr-accent: var(--primary-color, #03a9f4);
    --tr-accent-fill: color-mix(in srgb, var(--tr-accent) 18%, transparent);
    --tr-danger: var(--error-color, #db4437);
    --tr-text: var(--primary-text-color, #212121);
    --tr-text-2: var(--secondary-text-color, #727272);
    --tr-bg: var(--card-background-color, var(--ha-card-background, #fff));
    --tr-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --mdc-icon-size: 22px;
    color: var(--tr-text);
    font-family: var(--paper-font-body1_-_font-family, inherit);
    -webkit-tap-highlight-color: transparent;
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--tr-accent);
    outline-offset: 2px;
  }
  .icon-btn {
    width: 44px;
    height: 44px;
    min-width: 44px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--tr-fill);
    transition: background 0.15s;
  }
  .icon-btn:hover {
    background: var(--tr-fill-strong);
  }
  .icon-btn.plain {
    background: none;
  }
  .icon-btn.plain:hover {
    background: var(--tr-fill);
  }
  .icon-btn[disabled] {
    opacity: 0.35;
    cursor: default;
  }
  .pill-btn {
    min-height: 44px;
    padding: 0 18px;
    border-radius: var(--tr-radius);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: var(--tr-fill);
    font-weight: 500;
    white-space: nowrap;
    transition: background 0.15s, filter 0.15s;
  }
  .pill-btn:hover {
    background: var(--tr-fill-strong);
  }
  .pill-btn.primary {
    background: var(--tr-accent);
    color: var(--text-primary-color, #fff);
  }
  .pill-btn.primary:hover {
    filter: brightness(1.08);
  }
  .pill-btn.danger {
    background: color-mix(in srgb, var(--tr-danger) 16%, transparent);
    color: var(--tr-danger);
  }
  .pill-btn.danger.solid {
    background: var(--tr-danger);
    color: #fff;
  }
  .pill-btn[disabled] {
    opacity: 0.45;
    cursor: default;
  }
  input,
  select {
    font: inherit;
    color: var(--tr-text);
  }
  .input,
  .select {
    width: 100%;
    min-height: 48px;
    padding: 0 18px;
    border-radius: 24px;
    border: 1px solid transparent;
    background: var(--tr-fill);
    outline: none;
    transition: border-color 0.15s, background 0.15s;
  }
  .input:focus-visible,
  .select:focus-visible {
    outline: none;
  }
  .input:focus,
  .select:focus {
    border-color: var(--tr-accent);
    background: var(--tr-fill-strong);
  }
  .select {
    appearance: none;
    -webkit-appearance: none;
    padding-right: 40px;
    background-image: linear-gradient(45deg, transparent 50%, var(--tr-text-2) 50%),
      linear-gradient(135deg, var(--tr-text-2) 50%, transparent 50%);
    background-position: calc(100% - 22px) 50%, calc(100% - 16px) 50%;
    background-size: 6px 6px, 6px 6px;
    background-repeat: no-repeat;
    background-color: var(--tr-fill);
  }
  option {
    background: var(--tr-bg);
    color: var(--tr-text);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 14px;
  }
  .field > label,
  .label {
    font-size: 0.85em;
    color: var(--tr-text-2);
    padding-left: 18px;
  }
  .hint {
    font-size: 0.8em;
    color: var(--tr-text-2);
    padding: 0 18px;
  }
  .switch-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 48px;
    padding: 0 8px 0 18px;
    border-radius: 24px;
    background: var(--tr-fill);
    margin-bottom: 14px;
    cursor: pointer;
  }
  .switch {
    position: relative;
    width: 48px;
    height: 28px;
    border-radius: 14px;
    background: var(--tr-fill-strong);
    transition: background 0.2s;
    flex: none;
  }
  .switch::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: transform 0.2s;
  }
  .switch.on {
    background: var(--tr-accent);
  }
  .switch.on::after {
    transform: translateX(20px);
  }

  /* Bottom sheet */
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    animation: tr-fade 0.18s ease-out;
  }
  .sheet {
    width: 100%;
    max-width: 560px;
    max-height: 92vh;
    max-height: 92dvh;
    display: flex;
    flex-direction: column;
    background: var(--tr-bg);
    color: var(--tr-text);
    border-radius: 28px 28px 0 0;
    box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.25);
    animation: tr-slide 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
    padding-bottom: env(safe-area-inset-bottom, 0);
  }
  @media (min-width: 600px) {
    .scrim {
      align-items: center;
    }
    .sheet {
      border-radius: 28px;
      max-height: 86vh;
    }
  }
  .sheet-handle {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: var(--tr-fill-strong);
    margin: 8px auto 0;
    flex: none;
  }
  .sheet-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px 8px 22px;
    flex: none;
  }
  .sheet-head h2 {
    flex: 1;
    margin: 0;
    font-size: 1.2em;
    font-weight: 600;
  }
  .sheet-body {
    overflow-y: auto;
    padding: 6px 16px 16px;
    overscroll-behavior: contain;
  }
  .sheet-foot {
    display: flex;
    gap: 8px;
    padding: 8px 16px 16px;
    flex: none;
  }
  .sheet-foot .spacer {
    flex: 1;
  }

  /* Centred confirm */
  .confirm-scrim {
    position: fixed;
    inset: 0;
    z-index: 1100;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    animation: tr-fade 0.15s ease-out;
  }
  .confirm {
    background: var(--tr-bg);
    border-radius: 28px;
    padding: 22px 18px 14px;
    max-width: 360px;
    width: 100%;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }
  .confirm p {
    margin: 0 6px 18px;
    line-height: 1.4;
  }
  .confirm .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .segmented {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: var(--tr-radius);
    background: var(--tr-fill);
    margin: 0 16px 8px;
    flex: none;
  }
  .segmented button {
    flex: 1;
    min-height: 40px;
    border-radius: var(--tr-radius);
    font-weight: 500;
    color: var(--tr-text-2);
    transition: background 0.15s, color 0.15s;
  }
  .segmented button[aria-selected="true"] {
    background: var(--tr-bg);
    color: var(--tr-text);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  }

  @keyframes tr-fade {
    from {
      opacity: 0;
    }
  }
  @keyframes tr-slide {
    from {
      transform: translateY(40px);
      opacity: 0.4;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;
