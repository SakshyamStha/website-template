import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Testimonial } from '../../../core/model/site.models';
import { TestimonialPublicService } from '../../../core/services/public/testimonial-public-service';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { Icon } from '../../../shared/components/icon/icon';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal],
  template: `
    <section class="section section--alt" id="reviews">
      <div class="container reviews__grid">
        <header class="section-head reviews__head" reveal>
          <h2 class="section-title">{{ copy().title }}</h2>
          <p class="lead">{{ copy().lead }}</p>
        </header>
        <div
          class="reviews__stage"
          (mouseenter)="paused.set(true)"
          (mouseleave)="paused.set(false)"
          (focusin)="paused.set(true)"
          (focusout)="paused.set(false)"
        >
          <div [attr.aria-live]="paused() ? 'polite' : 'off'">
            @for (t of visible(); track t.id) {
              <figure class="quote">
                <blockquote class="quote__text">{{ t.quote }}</blockquote>
                <figcaption class="quote__who">
                  <strong>{{ t.name }}</strong>
                  <span>{{ t.occasion }}</span>
                </figcaption>
              </figure>
            }
          </div>
          <div class="reviews__controls">
            <button class="round" type="button" aria-label="Previous review" (click)="step(-1)">
              <app-icon name="left" />
            </button>
            <button class="round" type="button" aria-label="Next review" (click)="step(1)">
              <app-icon name="right" />
            </button>
            <div class="dots">
              @for (t of items(); track t.id; let i = $index) {
                <button
                  class="dot"
                  type="button"
                  [attr.aria-label]="'Show review ' + (i + 1)"
                  [attr.aria-current]="i === index()"
                  (click)="index.set(i)"
                ></button>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Testimonials {
  private settings = inject(SiteSettingsStore).settings;

  readonly copy = computed(() => this.settings().sections.reviews);
  readonly items = toSignal(
    inject(TestimonialPublicService)
      .list()
      .pipe(map((r) => r.data)),
    { initialValue: [] as Testimonial[] },
  );
  readonly index = signal(0);
  readonly paused = signal(false);
  readonly visible = computed(() => {
    const t = this.items()[this.index()];
    return t ? [t] : [];
  });

  constructor() {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) return;
    const timer = setInterval(() => {
      if (!this.paused() && this.items().length > 1) this.step(1);
    }, 7000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  step(dir: number): void {
    const n = this.items().length;
    if (!n) return;
    this.index.set((this.index() + dir + n) % n);
  }
}
