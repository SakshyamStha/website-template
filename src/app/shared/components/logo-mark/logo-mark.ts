import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-logo-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 32 40" width="100%" height="100%" focusable="false">
      <path
        d="M3 38V16a13 13 0 0 1 26 0v22z"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <path d="M16 33c-5-4-6-9 0-15 6 6 5 11 0 15z" fill="currentColor" />
      <path d="M16 33c-6-1-9-5-9-9 4 0 8 3 9 9z" fill="currentColor" opacity="0.6" />
      <path d="M16 33c6-1 9-5 9-9-4 0-8 3-9 9z" fill="currentColor" opacity="0.6" />
    </svg>
  `,
})
export class LogoMark {}
