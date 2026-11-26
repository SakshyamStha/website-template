import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Amenity } from '../../../core/model/site.models';
import { AmenityPublicService } from '../../../core/services/public/amenity-public-service';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-amenities',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
    <section class="section section--alt" id="services">
      <div class="container amenities__grid">
        <header class="section-head amenities__head" reveal>
          <h2 class="section-title">{{ copy().title }}</h2>
          <p class="lead">{{ copy().lead }}</p>
        </header>
        <ul class="amenities__list">
          @for (a of items(); track a.id; let i = $index) {
            <li class="amenity" reveal="line" [revealIndex]="i">
              <h3 class="amenity__name">{{ a.name }}</h3>
              <p class="amenity__text">{{ a.text }}</p>
              <span class="amenity__tag">{{ a.tag }}</span>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Amenities {
  private settings = inject(SiteSettingsStore).settings;
  readonly copy = computed(() => this.settings().sections.services);
  readonly items = toSignal(
    inject(AmenityPublicService)
      .list()
      .pipe(map((r) => r.data)),
    { initialValue: [] as Amenity[] },
  );
}
