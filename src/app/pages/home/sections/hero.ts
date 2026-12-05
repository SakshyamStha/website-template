import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { EnquiryDraftStore } from '../../../core/services/site/enquiry-draft-store';
import { ScrollService } from '../../../core/services/site/scroll-service';
import { Art } from '../../../shared/components/art/art';
import { StringLights } from '../../../shared/components/string-lights/string-lights';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, Art, StringLights],
  template: `
    <section class="hero" id="top">
      <app-string-lights class="hero__lights" />
      <div class="container hero__grid">
        <div class="hero__copy">
          <p class="hero__badge">{{ hero().badge }}</p>
          <h1 class="hero__title" [attr.aria-label]="hero().title">
            @for (w of words(); track $index) {
              <span class="hero__word" aria-hidden="true"
                ><span class="hero__word-in" [style.--i]="$index">{{ w }}</span></span
              >
            }
          </h1>
          <p class="hero__lead">{{ hero().lead }}</p>
          <div class="hero__actions">
            <a class="btn btn--accent" href="#enquiry" (click)="go($event, 'enquiry')">{{ hero().primaryCta }}</a>
            <a class="btn btn--ghost" href="#halls" (click)="go($event, 'halls')">{{ hero().secondaryCta }}</a>
          </div>
          <ul class="hero__facts">
            @for (f of hero().facts; track f.label) {
              <li class="hero__fact">
                <strong>{{ f.value }}</strong>
                <span>{{ f.label }}</span>
              </li>
            }
          </ul>
        </div>
        <div class="hero__stage">
          <div class="hero__ring hero__ring--outer"></div>
          <div class="hero__ring hero__ring--inner"></div>
          <div class="hero__arch arch">
            <app-art
              variant="arch"
              [src]="hero().image"
              [video]="hero().video ?? null"
              [alt]="hero().captionTitle"
            />
          </div>
          <p class="hero__caption">
            <strong>{{ hero().captionTitle }}</strong>
            <span>{{ hero().captionText }}</span>
          </p>
        </div>
      </div>
    </section>

    <form class="finder" [formGroup]="form" (ngSubmit)="submit()" aria-label="Check availability">
      <div class="finder__field">
        <label for="finder-type">Occasion</label>
        <select id="finder-type" formControlName="eventType">
          <option value="">Any occasion</option>
          @for (t of s().eventTypes; track t) {
            <option [value]="t">{{ t }}</option>
          }
        </select>
      </div>
      <div class="finder__field">
        <label for="finder-date">Date</label>
        <input id="finder-date" type="date" formControlName="date" [min]="today" />
      </div>
      <div class="finder__field">
        <label for="finder-guests">Guests</label>
        <input id="finder-guests" type="number" min="10" max="5000" step="10" formControlName="guests" />
      </div>
      <button class="btn finder__submit" type="submit">Check availability</button>
    </form>
  `,
})
export class Hero {
  private fb = inject(NonNullableFormBuilder);
  private draft = inject(EnquiryDraftStore);
  private scroll = inject(ScrollService);

  readonly s = inject(SiteSettingsStore).settings;
  readonly hero = computed(() => this.s().hero);
  readonly words = computed(() => this.hero().title.split(' '));
  readonly today = new Date().toISOString().slice(0, 10);

  readonly form = this.fb.group({
    eventType: '',
    date: '',
    guests: 200,
  });

  go(event: Event, id: string): void {
    event.preventDefault();
    this.scroll.to(id);
  }

  submit(): void {
    const v = this.form.getRawValue();
    this.draft.set({ eventType: v.eventType, date: v.date, guests: v.guests });
    this.scroll.to('enquiry');
  }
}
