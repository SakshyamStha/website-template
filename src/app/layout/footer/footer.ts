import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteSettingsStore } from '../../core/services/site/site-settings-store';
import { ScrollService } from '../../core/services/site/scroll-service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer__top">
          <div class="footer__brand">
            <p class="footer__name">{{ s().name }}</p>
            <p>{{ s().tagline }}.</p>
          </div>
          <div class="footer__col">
            <h3>Visit</h3>
            <span>{{ s().address }}</span>
            @for (h of s().hours; track h.days) {
              <span>{{ h.days }}: {{ h.time }}</span>
            }
          </div>
          <div class="footer__col">
            <h3>Talk to us</h3>
            <a [href]="'tel:' + s().phone">{{ s().phone }}</a>
            <a [href]="'mailto:' + s().email">{{ s().email }}</a>
          </div>
          <div class="footer__col">
            <h3>Follow</h3>
            @for (l of s().socials; track l.label) {
              <a [href]="l.url" target="_blank" rel="noopener">{{ l.label }}</a>
            }
          </div>
        </div>
        <div class="footer__bottom">
          <span>© {{ year }} {{ s().name }}. All rights reserved.</span>
          @if (s().poweredBy; as p) {
            <a [href]="p.url" target="_blank" rel="noopener">{{ p.label }}</a>
          }
          <a href="#top" (click)="top($event)">Back to top</a>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  private scroll = inject(ScrollService);
  readonly s = inject(SiteSettingsStore).settings;
  readonly year = new Date().getFullYear();

  top(event: Event): void {
    event.preventDefault();
    this.scroll.top();
  }
}
