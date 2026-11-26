import { ChangeDetectionStrategy, Component, HostListener, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
import { SiteSettingsStore } from '../../core/services/site/site-settings-store';
import { ScrollService } from '../../core/services/site/scroll-service';
import { Icon } from '../../shared/components/icon/icon';
import { LogoMark } from '../../shared/components/logo-mark/logo-mark';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, LogoMark],
  template: `
    <header class="header" [class.header--solid]="scrolled()">
      <div class="container header__bar">
        <a class="brand" href="/" (click)="home($event)" [attr.aria-label]="s().name">
          <app-logo-mark class="brand__mark" />
          <span>{{ s().name }}</span>
        </a>
        <nav class="nav" aria-label="Primary">
          @for (link of s().navigation; track link.target) {
            <a class="nav__link" [href]="'#' + link.target" (click)="go($event, link.target)">{{ link.label }}</a>
          }
        </nav>
        <div class="header__actions">
          <a class="btn btn--accent header__cta" href="#enquiry" (click)="go($event, 'enquiry')">Check dates</a>
          <button
            class="burger"
            type="button"
            aria-label="Open menu"
            [attr.aria-expanded]="open()"
            (click)="open.set(true)"
          >
            <app-icon name="menu" />
          </button>
        </div>
      </div>
    </header>

    <div
      class="drawer"
      [class.drawer--open]="open()"
      [attr.inert]="open() ? null : ''"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div class="drawer__top">
        <span class="brand">
          <app-logo-mark class="brand__mark" />
          <span>{{ s().name }}</span>
        </span>
        <button class="burger" type="button" aria-label="Close menu" (click)="open.set(false)">
          <app-icon name="close" />
        </button>
      </div>
      <nav class="drawer__list" aria-label="Mobile">
        @for (link of s().navigation; track link.target; let i = $index) {
          <a class="drawer__link" [style.--i]="i" [href]="'#' + link.target" (click)="go($event, link.target)">{{
            link.label
          }}</a>
        }
      </nav>
      <div class="drawer__foot">
        <a href="tel:{{ s().phone }}">{{ s().phone }}</a>
        <span>{{ s().address }}</span>
      </div>
    </div>
  `,
})
export class Header {
  private store = inject(SiteSettingsStore);
  private scroll = inject(ScrollService);
  private doc = inject(DOCUMENT);
  private router = inject(Router);

  readonly s = this.store.settings;
  readonly scrolled = signal(false);
  readonly open = signal(false);

  constructor() {
    effect(() => {
      this.doc.body.classList.toggle('is-locked', this.open());
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.open.set(false);
  }

  home(event: Event): void {
    event.preventDefault();
    this.open.set(false);
    if (this.router.url.split(/[?#]/)[0] === '/') this.scroll.top();
    else this.router.navigateByUrl('/');
  }

  go(event: Event, id: string): void {
    event.preventDefault();
    const wasOpen = this.open();
    this.open.set(false);
    if (wasOpen) setTimeout(() => this.scroll.to(id), 140);
    else this.scroll.to(id);
  }
}
