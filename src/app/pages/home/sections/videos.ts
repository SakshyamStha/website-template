import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { VideoItem } from '../../../core/model/site.models';
import { VideoPublicService } from '../../../core/services/public/video-public-service';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { VideoPlayer } from '../../../shared/components/video-player/video-player';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-videos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [VideoPlayer, Reveal],
  template: `
    @if (items().length) {
      <section class="section section--alt" id="videos">
        <div class="container">
          <header class="section-head" reveal>
            <h2 class="section-title">{{ copy().title }}</h2>
            @if (copy().lead) {
              <p class="lead">{{ copy().lead }}</p>
            }
          </header>
          <div class="videos__grid">
            @for (v of items(); track v.id; let i = $index) {
              <article class="videos__item" reveal [revealIndex]="i">
                <app-video-player [video]="v.video" [title]="v.title" />
                <h3 class="videos__title">{{ v.title }}</h3>
                @if (v.caption) {
                  <p class="videos__caption">{{ v.caption }}</p>
                }
              </article>
            }
          </div>
        </div>
      </section>
    }
  `,
  styles: [
    `
      .videos__grid {
        display: grid;
        gap: 1.75rem;
        margin-top: 2rem;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
      }
      .videos__title {
        margin: 0.75rem 0 0;
        font-size: 1.05rem;
      }
      .videos__caption {
        margin: 0.25rem 0 0;
        opacity: 0.75;
        font-size: 0.9rem;
      }
    `,
  ],
})
export class Videos {
  private settings = inject(SiteSettingsStore).settings;
  readonly copy = computed(
    () => this.settings().sections.videos ?? { title: 'Watch the venue', lead: '' },
  );
  readonly items = toSignal(
    inject(VideoPublicService)
      .list()
      .pipe(map((r) => r.data)),
    { initialValue: [] as VideoItem[] },
  );
}
