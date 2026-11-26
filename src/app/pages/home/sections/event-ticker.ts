import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';

@Component({
  selector: 'app-event-ticker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="ticker" aria-label="Occasions we host">
      <div class="ticker__track">
        @for (g of groups; track g) {
          <ul class="ticker__group" [attr.aria-hidden]="g === 1 ? 'true' : null">
            @for (t of s().eventTypes; track t) {
              <li class="ticker__item">{{ t }}</li>
            }
          </ul>
        }
      </div>
    </section>
  `,
})
export class EventTicker {
  readonly s = inject(SiteSettingsStore).settings;
  readonly groups = [0, 1];
}
