import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PartyPackage } from '../../../core/model/site.models';
import { PackagePublicService } from '../../../core/services/public/package-public-service';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { EnquiryDraftStore } from '../../../core/services/site/enquiry-draft-store';
import { ScrollService } from '../../../core/services/site/scroll-service';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-packages',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, Reveal],
  template: `
    <section class="section" id="packages">
      <div class="container">
        <header class="section-head" reveal>
          <h2 class="section-title">{{ copy().title }}</h2>
          <p class="lead">{{ copy().lead }}</p>
        </header>
        <div class="plans" reveal>
          @for (p of plans(); track p.id) {
            <article class="plan" [class.plan--featured]="p.featured">
              @if (p.featured) {
                <span class="plan__flag">Most booked</span>
              }
              <h3 class="plan__name">{{ p.name }}</h3>
              <p class="plan__blurb">{{ p.blurb }}</p>
              <p class="plan__price">
                <span class="plan__cur">{{ s().currency }}</span>
                <!-- <span class="plan__amt">{{ p.pricePerPlate | number }}</span> -->
                <span class="plan__unit">per plate</span>
              </p>
              @if (p.minGuests) {
                <p class="plan__min">
                  For {{ p.minGuests | number }} guests or more
                </p>
              }
              <ul class="plan__list">
                @for (item of p.includes; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
              <!-- @if (p.menuUrl) {
                <a class="plan__menu" [href]="p.menuUrl" target="_blank" rel="noopener">View full menu</a>
              } -->
              <button
                class="btn plan__cta"
                type="button"
                [class.btn--accent]="p.featured"
                [class.btn--ghost]="!p.featured"
                (click)="choose(p)"
              >
                Request the {{ p.name }} package
              </button>
            </article>
          }
        </div>
        @if (s().priceNote) {
          <p class="packages__note">{{ s().priceNote }}</p>
        }
      </div>
    </section>
  `,
})
export class Packages {
  private draft = inject(EnquiryDraftStore);
  private scroll = inject(ScrollService);

  readonly s = inject(SiteSettingsStore).settings;
  readonly copy = computed(() => this.s().sections.packages);
  readonly plans = toSignal(
    inject(PackagePublicService)
      .list()
      .pipe(map((r) => r.data)),
    { initialValue: [] as PartyPackage[] },
  );

  choose(p: PartyPackage): void {
    this.draft.set({
      ...(p.minGuests ? { guests: p.minGuests } : {}),
      message: `I am interested in the ${p.name} package.`,
    });
    this.scroll.to('enquiry');
  }
}
