import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { Art } from '../../../shared/components/art/art';
import { CountUp } from '../../../shared/directives/count-up';

@Component({
  selector: 'app-stats',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Art, CountUp],
  template: `
    <section class="section--inverse stats" aria-label="Venue in numbers">
      <div class="stats__pattern"><app-art variant="lattice" /></div>
      <div class="container">
        <ul class="stats__grid">
          @for (st of s().stats; track st.label) {
            <li class="stat">
              <span class="stat__num" [countUp]="st.value" [countSuffix]="st.suffix"></span>
              <span class="stat__label">{{ st.label }}</span>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Stats {
  readonly s = inject(SiteSettingsStore).settings;
}
