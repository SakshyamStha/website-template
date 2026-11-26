import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

interface Bulb {
  x: number;
  y: number;
  tone: number;
}

@Component({
  selector: 'app-string-lights',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 1200 150" preserveAspectRatio="xMidYMin slice" width="100%" height="100%" focusable="false">
      <path
        class="hero__lights-wire"
        [attr.d]="wire()"
        pathLength="1"
        fill="none"
        stroke="var(--inverse-soft)"
        stroke-width="1.6"
        opacity="0.6"
      />
      @for (b of bulbs(); track $index) {
        <g class="bulb" [style.--i]="$index">
          <circle [attr.cx]="b.x" [attr.cy]="b.y" r="14" [attr.fill]="glow(b.tone)" opacity="0.28" />
          <circle [attr.cx]="b.x" [attr.cy]="b.y" r="5.5" [attr.fill]="glow(b.tone)" />
        </g>
      }
    </svg>
  `,
})
export class StringLights {
  readonly swags = input(3);
  readonly perSwag = input(7);

  private readonly width = 1200;

  readonly wire = computed(() => {
    const w = this.width / this.swags();
    let d = 'M0 8';
    for (let i = 0; i < this.swags(); i++) {
      d += ` Q${i * w + w / 2} 118 ${(i + 1) * w} 8`;
    }
    return d;
  });

  readonly bulbs = computed<Bulb[]>(() => {
    const w = this.width / this.swags();
    const out: Bulb[] = [];
    for (let s = 0; s < this.swags(); s++) {
      for (let k = 1; k <= this.perSwag(); k++) {
        const t = k / (this.perSwag() + 1);
        const x = (1 - t) * (1 - t) * (s * w) + 2 * (1 - t) * t * (s * w + w / 2) + t * t * ((s + 1) * w);
        const y = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 118 + t * t * 8;
        out.push({ x, y: y + 10, tone: (s * this.perSwag() + k) % 3 });
      }
    }
    return out;
  });

  glow(tone: number): string {
    return tone === 0 ? 'var(--accent-300)' : tone === 1 ? 'var(--accent-200)' : 'var(--pop-400)';
  }
}
