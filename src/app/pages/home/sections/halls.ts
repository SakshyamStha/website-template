import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Hall } from '../../../core/model/site.models';
import { HallPublicService } from '../../../core/services/public/hall-public-service';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { Art } from '../../../shared/components/art/art';
import { Icon } from '../../../shared/components/icon/icon';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-halls',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Art, Icon, Reveal],
  template: `
    <section class="section" id="halls">
      <div class="container">
        <header class="section-head" reveal>
          <h2 class="section-title">{{ copy().title }}</h2>
          <p class="lead">{{ copy().lead }}</p>
        </header>
        <div class="hall-cards">
          @for (h of halls(); track h.id; let i = $index) {
            <a
              class="hall-card"
              [routerLink]="['/halls', h.slug]"
              [attr.aria-label]="'View ' + h.name"
              reveal
              [revealIndex]="i"
            >
              <div class="hall-card__media">
                <app-art
                  [variant]="h.art"
                  [src]="h.image"
                  [video]="h.video ?? null"
                  [alt]="h.name"
                />
              </div>
              <span class="hall-card__floor">{{ h.floor }}</span>
              <div class="hall-card__body">
                <h3 class="hall-card__name">{{ h.name }}</h3>
                <ul class="hall-card__caps">
                  @for (c of h.capacities; track c.label) {
                    <li>
                      <app-icon name="users" [size]="15" />
                      <span>{{ c.label }}: {{ c.value }}</span>
                    </li>
                  }
                </ul>
                <div class="hall-card__more">
                  <div class="hall-card__more-inner">
                    <p class="hall-card__summary">{{ h.summary }}</p>
                    <ul class="hall-card__facts">
                      <li>{{ h.bestFor }}</li>
                      @for (f of h.features.slice(0, 2); track f) {
                        <li>{{ f }}</li>
                      }
                    </ul>
                    <span class="hall-card__cta">
                      View more
                      <app-icon name="right" [size]="16" />
                    </span>
                  </div>
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </section>
  `,
})
export class Halls {
  private settings = inject(SiteSettingsStore).settings;
  readonly copy = computed(() => this.settings().sections.halls);
  readonly halls = toSignal(
    inject(HallPublicService)
      .list()
      .pipe(map((r) => r.data)),
    { initialValue: [] as Hall[] },
  );
}
