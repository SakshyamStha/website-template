import { DOCUMENT, DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap } from 'rxjs';
import { Hall, PartyPackage } from '../../core/model/site.models';
import { HallPublicService } from '../../core/services/public/hall-public-service';
import { PackagePublicService } from '../../core/services/public/package-public-service';
import { EnquiryDraftStore } from '../../core/services/site/enquiry-draft-store';
import { ScrollService } from '../../core/services/site/scroll-service';
import { SiteSettingsStore } from '../../core/services/site/site-settings-store';
import { Art } from '../../shared/components/art/art';
import { Icon } from '../../shared/components/icon/icon';
import { Reveal } from '../../shared/directives/reveal';
import { MediaUrl } from '../../shared/pipes/media-url';
import { Enquiry } from '../home/sections/enquiry';

@Component({
  selector: 'app-hall-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, RouterLink, Art, Icon, Reveal, Enquiry, MediaUrl],
  template: `
    @if (hall(); as h) {
      <article class="hall-page">
        <section class="hall-hero">
          <div class="container">
            <nav class="crumbs" aria-label="Breadcrumb">
              <a routerLink="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/#halls" (click)="goHalls($event)">Halls</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{{ h.name }}</span>
            </nav>
            <div class="hall-hero__grid">
              <div class="hall-hero__media">
                <button
                  class="hall-hero__main"
                  type="button"
                  [attr.aria-label]="'Open photos of ' + h.name"
                  (click)="open(active())"
                >
                  <app-art
                    [variant]="h.art"
                    [src]="mainImage()"
                    [video]="photos().length ? null : (h.video ?? null)"
                    [alt]="h.name"
                  />
                  @if (photos().length) {
                    <span class="hall-hero__count">
                      <app-icon name="image" [size]="16" />
                      {{ photos().length }} photos
                    </span>
                  }
                </button>
                @if (photos().length > 1) {
                  <ul class="hall-hero__thumbs">
                    @for (p of thumbs(); track p.image; let i = $index) {
                      <li>
                        <button
                          class="thumb"
                          type="button"
                          [class.is-active]="i === active()"
                          [attr.aria-label]="'Show photo ' + (i + 1)"
                          (click)="active.set(i)"
                        >
                          <img
                            [src]="p.image | mediaUrl"
                            [alt]="p.caption"
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                      </li>
                    }
                  </ul>
                }
              </div>
              <div class="hall-hero__info">
                <p class="hall-hero__floor">{{ h.floor }}</p>
                <h1 class="hall-hero__name">{{ h.name }}</h1>
                <p class="hall-hero__tagline">{{ h.tagline }}</p>
                <ul class="chips">
                  @for (c of h.capacities; track c.label) {
                    <li class="chip">
                      <app-icon name="users" [size]="16" />
                      {{ c.label }}: {{ c.value }}
                    </li>
                  }
                  <li class="chip">
                    <app-icon name="layers" [size]="16" />
                    {{ photos().length }} photos
                  </li>
                </ul>
                <p class="hall-hero__loc">
                  <app-icon name="pin" [size]="18" />
                  {{ s().address }}
                </p>
                @if (fromPrice(); as price) {
                  <p class="hall-hero__price">
                    <span>Starting from</span>
                    <strong>{{ s().currency }} {{ price | number }}</strong>
                    <span>/ plate</span>
                  </p>
                  @if (s().priceNote) {
                    <p class="hall-hero__note">{{ s().priceNote }}</p>
                  }
                }
                <div class="hall-hero__actions">
                  <button
                    class="btn btn--accent"
                    type="button"
                    (click)="check()"
                  >
                    Check availability
                  </button>
                  <button class="btn btn--ghost" type="button" (click)="ask()">
                    Ask about this hall
                  </button>
                  <a class="btn btn--ghost" [href]="'tel:' + s().phone"
                    >Call us</a
                  >
                </div>
              </div>
            </div>
          </div>
        </section>

        <nav class="tabs" aria-label="Hall sections">
          <div class="container tabs__row">
            @for (t of tabs(); track t.id) {
              <a
                class="tabs__link"
                [class.is-active]="activeTab() === t.id"
                [href]="'#' + t.id"
                (click)="go($event, t.id)"
                >{{ t.label }}</a
              >
            }
          </div>
        </nav>

        <section class="section hall-section" id="hall-overview">
          <div class="container hall-overview">
            <div class="hall-overview__text" reveal>
              <h2 class="section-title">About {{ h.name }}</h2>
              @for (para of visibleText(); track $index) {
                <p class="hall-overview__para">{{ para }}</p>
              }
              @if (h.description.length > 1) {
                <button
                  class="link-btn"
                  type="button"
                  [attr.aria-expanded]="expanded()"
                  (click)="expanded.set(!expanded())"
                >
                  {{ expanded() ? 'Show less' : 'Read more' }}
                </button>
              }
            </div>
            <dl class="hall-facts" reveal [revealIndex]="1">
              <div>
                <dt>Best for</dt>
                <dd>{{ h.bestFor }}</dd>
              </div>
              <div>
                <dt>Location in venue</dt>
                <dd>{{ h.floor }}</dd>
              </div>
              @for (c of h.capacities; track c.label) {
                <div>
                  <dt>{{ c.label }}</dt>
                  <dd>{{ c.value }}</dd>
                </div>
              }
              @if (h.area) {
                <div>
                  <dt>Floor area</dt>
                  <dd>{{ h.area }}</dd>
                </div>
              }
            </dl>
          </div>
        </section>

        @if (photos().length) {
          <section class="section section--alt hall-section" id="hall-photos">
            <div class="container">
              <header class="section-head" reveal>
                <h2 class="section-title">Photos of {{ h.name }}</h2>
              </header>
              <div class="mosaic">
                @for (p of photos(); track p.image; let i = $index) {
                  <button
                    class="mosaic__item"
                    type="button"
                    reveal="mask"
                    [revealIndex]="i"
                    [attr.aria-label]="'Open photo: ' + p.caption"
                    (click)="open(i)"
                  >
                    <img
                      [src]="p.image | mediaUrl"
                      [alt]="p.caption"
                      loading="lazy"
                      decoding="async"
                    />
                    <span class="mosaic__caption">{{ p.caption }}</span>
                  </button>
                }
              </div>
            </div>
          </section>
        }

        <section class="section hall-section" id="hall-features">
          <div class="container">
            <header class="section-head" reveal>
              <h2 class="section-title">Features and facilities</h2>
            </header>
            <ul class="feature-list">
              @for (f of h.features; track f; let i = $index) {
                <li class="feature" reveal [revealIndex]="i">
                  <app-icon name="check" [size]="18" />
                  {{ f }}
                </li>
              }
            </ul>
          </div>
        </section>

        <section class="section section--alt hall-section" id="hall-menus">
          <div class="container">
            <header class="section-head" reveal>
              <h2 class="section-title">{{ menuCopy().title }}</h2>
              <p class="lead">{{ menuCopy().lead }}</p>
            </header>
            <div class="plans" reveal>
              @for (p of plans(); track p.id) {
                <article class="plan" [class.plan--featured]="p.featured">
                  <h3 class="plan__name">{{ p.name }}</h3>
                  <p class="plan__blurb">{{ p.blurb }}</p>
                  <!-- <p class="plan__price">
                    <span class="plan__cur">{{ s().currency }}</span>
                    <span class="plan__amt">{{
                      p.pricePerPlate | number
                    }}</span>
                    <span class="plan__unit">per plate</span>
                  </p> -->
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
                    <a
                      class="plan__menu"
                      [href]="p.menuUrl"
                      target="_blank"
                      rel="noopener"
                      >View full menu</a
                    >
                  } -->
                  <button
                    class="btn btn--ghost plan__cta"
                    type="button"
                    (click)="choose(h, p)"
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

        @if (others().length) {
          <section class="section hall-section" aria-label="Other halls">
            <div class="container">
              <header class="section-head" reveal>
                <h2 class="section-title">
                  Explore
                  {{
                    others().length > 1 ? 'our other halls' : 'our other hall'
                  }}
                </h2>
              </header>
              <div class="hall-cards hall-cards--compact">
                @for (o of others(); track o.id; let i = $index) {
                  <a
                    class="hall-card"
                    [routerLink]="['/halls', o.slug]"
                    [attr.aria-label]="'View ' + o.name"
                    reveal
                    [revealIndex]="i"
                  >
                    <div class="hall-card__media">
                      <app-art
                        [variant]="o.art"
                        [src]="o.image"
                        [video]="o.video ?? null"
                        [alt]="o.name"
                      />
                    </div>
                    <span class="hall-card__floor">{{ o.floor }}</span>
                    <div class="hall-card__body">
                      <h3 class="hall-card__name">{{ o.name }}</h3>
                      <ul class="hall-card__caps">
                        @for (c of o.capacities; track c.label) {
                          <li>
                            <app-icon name="users" [size]="15" />
                            <span>{{ c.label }}: {{ c.value }}</span>
                          </li>
                        }
                      </ul>
                      <div class="hall-card__more">
                        <div class="hall-card__more-inner">
                          <p class="hall-card__summary">{{ o.summary }}</p>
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
        }

        <app-enquiry />
      </article>

      @if (shown(); as p) {
        <div
          class="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          (click)="close()"
        >
          <button
            class="lightbox__close"
            type="button"
            aria-label="Close photo viewer"
            (click)="close()"
          >
            <app-icon name="close" />
          </button>
          @if (photos().length > 1) {
            <button
              class="lightbox__nav lightbox__nav--prev"
              type="button"
              aria-label="Previous photo"
              (click)="step($event, -1)"
            >
              <app-icon name="left" />
            </button>
            <button
              class="lightbox__nav lightbox__nav--next"
              type="button"
              aria-label="Next photo"
              (click)="step($event, 1)"
            >
              <app-icon name="right" />
            </button>
          }
          <figure class="lightbox__figure" (click)="$event.stopPropagation()">
            <img [src]="p.image | mediaUrl" [alt]="p.caption" />
            <figcaption>
              {{ p.caption }} ({{ lightbox()! + 1 }} / {{ photos().length }})
            </figcaption>
          </figure>
        </div>
      }
    }
  `,
})
export class HallDetail {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private doc = inject(DOCUMENT);
  private title = inject(Title);
  private meta = inject(Meta);
  private draft = inject(EnquiryDraftStore);
  private scroll = inject(ScrollService);
  private hallService = inject(HallPublicService);

  readonly s = inject(SiteSettingsStore).settings;

  readonly tabs = computed(() =>
    [
      { id: 'hall-overview', label: 'Overview' },
      { id: 'hall-photos', label: 'Photos' },
      { id: 'hall-features', label: 'Features' },
      { id: 'hall-menus', label: 'Menus' },
      { id: 'enquiry', label: 'Enquire' },
    ].filter((t) => t.id !== 'hall-photos' || this.photos().length > 0),
  );

  readonly hall = toSignal(
    this.route.paramMap.pipe(
      map((p) => p.get('slug') ?? ''),
      switchMap((slug) =>
        this.hallService.view(slug).pipe(
          map((r) => (r.success ? r.data : null)),
          catchError(() => of(null)),
        ),
      ),
    ),
  );

  readonly allHalls = toSignal(
    this.hallService.list().pipe(map((r) => r.data)),
    {
      initialValue: [] as Hall[],
    },
  );

  readonly plans = toSignal(
    inject(PackagePublicService)
      .list()
      .pipe(map((r) => r.data)),
    { initialValue: [] as PartyPackage[] },
  );

  readonly active = signal(0);
  readonly lightbox = signal<number | null>(null);
  readonly expanded = signal(false);
  readonly activeTab = signal('hall-overview');

  readonly menuCopy = computed(() => this.s().sections.packages);
  readonly photos = computed(() => this.hall()?.gallery ?? []);
  readonly thumbs = computed(() => this.photos().slice(0, 5));
  readonly mainImage = computed(
    () => this.photos()[this.active()]?.image ?? this.hall()?.image ?? null,
  );
  readonly shown = computed(() => {
    const i = this.lightbox();
    return i === null ? null : (this.photos()[i] ?? null);
  });
  readonly visibleText = computed(() => {
    const text = this.hall()?.description ?? [];
    return this.expanded() ? text : text.slice(0, 1);
  });
  readonly others = computed(() =>
    this.allHalls().filter((x) => x.slug !== this.hall()?.slug),
  );
  readonly fromPrice = computed(() => {
    const prices = this.plans().map((p) => p.pricePerPlate);
    return prices.length ? Math.min(...prices) : null;
  });

  constructor() {
    effect(() => {
      const h = this.hall();
      if (h === null) {
        this.router.navigateByUrl('/');
        return;
      }
      if (!h) return;
      this.active.set(0);
      this.lightbox.set(null);
      this.expanded.set(false);
      this.title.setTitle(`${h.name} | ${this.s().name}`);
      this.meta.updateTag({
        name: 'description',
        content: `${h.tagline}. ${h.summary}`,
      });
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    let current = this.tabs()[0].id;
    for (const t of this.tabs()) {
      const el = this.doc.getElementById(t.id);
      if (el && el.getBoundingClientRect().top <= 160) current = t.id;
    }
    if (current !== this.activeTab()) this.activeTab.set(current);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (this.lightbox() === null) return;
    if (event.key === 'Escape') this.close();
    else if (event.key === 'ArrowLeft') this.move(-1);
    else if (event.key === 'ArrowRight') this.move(1);
  }

  open(index: number): void {
    this.lightbox.set(index);
  }

  close(): void {
    this.lightbox.set(null);
  }

  step(event: Event, dir: number): void {
    event.stopPropagation();
    this.move(dir);
  }

  go(event: Event, id: string): void {
    event.preventDefault();
    this.scroll.to(id);
  }

  goHalls(event: Event): void {
    event.preventDefault();
    this.scroll.to('halls');
  }

  check(): void {
    const h = this.hall();
    if (!h) return;
    this.draft.set({
      message: `I would like to check availability of ${h.name}.`,
    });
    this.scroll.to('enquiry');
  }

  ask(): void {
    const h = this.hall();
    if (!h) return;
    this.draft.set({ message: `I would like to know more about ${h.name}.` });
    this.scroll.to('enquiry');
  }

  choose(h: Hall, p: PartyPackage): void {
    this.draft.set({
      ...(p.minGuests ? { guests: p.minGuests } : {}),
      message: `${h.name}: I am interested in the ${p.name} package.`,
    });
    this.scroll.to('enquiry');
  }

  private move(dir: number): void {
    const i = this.lightbox();
    const n = this.photos().length;
    if (i === null || !n) return;
    this.lightbox.set((i + dir + n) % n);
  }
}
