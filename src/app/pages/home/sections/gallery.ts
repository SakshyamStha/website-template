import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { GalleryItem } from '../../../core/model/site.models';
import { GalleryPublicService } from '../../../core/services/public/gallery-public-service';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { Art } from '../../../shared/components/art/art';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Art, Reveal],
  template: `
    <section class="section" id="gallery">
      <div class="container">
        <header class="section-head" reveal>
          <h2 class="section-title">{{ copy().title }}</h2>
          <p class="lead">{{ copy().lead }}</p>
        </header>
        <div class="gallery__grid">
          @for (g of items(); track g.id; let i = $index) {
            <figure class="tile" reveal="mask" [revealIndex]="i" tabindex="0">
              <app-art
                [variant]="g.art"
                [src]="g.image"
                [video]="g.video ?? null"
                [alt]="g.caption"
              />
              <figcaption class="tile__caption">{{ g.caption }}</figcaption>
            </figure>
          }
        </div>
      </div>
    </section>
  `,
})
export class Gallery {
  private settings = inject(SiteSettingsStore).settings;
  readonly copy = computed(() => this.settings().sections.gallery);
  readonly items = toSignal(
    inject(GalleryPublicService)
      .list()
      .pipe(map((r) => r.data)),
    { initialValue: [] as GalleryItem[] },
  );
}
