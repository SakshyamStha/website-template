import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ArtVariant, MediaVideo } from '../../../core/model/site.models';
import { MediaService } from '../../../core/services/site/media-service';
import { PlayInView } from '../../directives/play-in-view';

let sequence = 0;

@Component({
  selector: 'app-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PlayInView],
  template: `
    @if (videoUrl(); as vurl) {
      <video
        class="art__img"
        playInView
        muted
        loop
        playsinline
        preload="metadata"
        [src]="vurl"
        [attr.poster]="imageUrl()"
        [attr.aria-label]="alt() || null"
      ></video>
    } @else if (imageUrl(); as url) {
      <img class="art__img" [src]="url" [alt]="alt()" loading="lazy" decoding="async" />
    } @else {
      <svg
        class="art"
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        [attr.role]="alt() ? 'img' : null"
        [attr.aria-label]="alt() || null"
        [attr.aria-hidden]="alt() ? null : 'true'"
        focusable="false"
      >
        <defs>
          <linearGradient [attr.id]="'bg' + uid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" class="st-b9" />
            <stop offset="1" class="st-b6" />
          </linearGradient>
          <radialGradient [attr.id]="'glow' + uid" cx="0.5" cy="0.75" r="0.75">
            <stop offset="0" class="st-a2" />
            <stop offset="0.5" class="st-a4" />
            <stop offset="1" class="st-p5" />
          </radialGradient>
          <pattern [attr.id]="'lat' + uid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M22 2L42 22L22 42L2 22z" fill="none" class="s-a3" stroke-width="1" />
            <circle cx="22" cy="22" r="3" class="f-a3" />
          </pattern>
        </defs>

        @switch (variant()) {
          @case ('arch') {
            <rect width="400" height="500" [attr.fill]="'url(#bg' + uid + ')'" />
            @for (s of stars; track $index) {
              <circle [attr.cx]="s[0]" [attr.cy]="s[1]" [attr.r]="s[2]" class="f-a2 o-6" />
            }
            <rect x="36" y="214" width="38" height="286" class="f-b8" />
            <rect x="326" y="214" width="38" height="286" class="f-b8" />
            <path d="M28 214h54l-27-40z M318 214h54l-27-40z" class="f-a3" />
            <path d="M92 500V236a108 108 0 0 1 216 0V500z" [attr.fill]="'url(#glow' + uid + ')'" />
            <path d="M130 500V250a70 70 0 0 1 140 0V500z" class="f-b9" />
            <path d="M130 500V250a70 70 0 0 1 140 0V500z" fill="none" class="s-a3" stroke-width="2" />
            <path d="M165 500V232 M200 500V188 M235 500V232" class="s-a3 o-3" stroke-width="2" fill="none" />
            <rect y="456" width="400" height="44" class="f-b9 o-6" />
            <path d="M130 456h140l22 44H108z" class="f-a4 o-3" />
          }
          @case ('hall') {
            <rect width="400" height="500" [attr.fill]="'url(#bg' + uid + ')'" />
            @for (i of five; track i) {
              <path [attr.d]="'M' + (22 + i * 72) + ' 330V196a32 32 0 0 1 64 0V330z'" class="f-a3 o-8" />
              <path [attr.d]="'M' + (34 + i * 72) + ' 330V200a20 20 0 0 1 40 0V330z'" class="f-b9 o-5" />
            }
            <path d="M200 0V72" class="s-a3" stroke-width="2" fill="none" />
            <path d="M200 72l-34 34h68z" class="f-a3" />
            @for (c of chandelier; track $index) {
              <circle [attr.cx]="c[0]" [attr.cy]="c[1]" r="5" class="f-a2" />
            }
            <rect y="330" width="400" height="170" class="f-b9" />
            @for (t of tables; track $index) {
              <ellipse [attr.cx]="t[0]" [attr.cy]="t[1]" [attr.rx]="t[2]" [attr.ry]="t[2] * 0.32" class="f-a4 o-9" />
              <ellipse [attr.cx]="t[0]" [attr.cy]="t[1] - 2" [attr.rx]="t[2] * 0.42" [attr.ry]="t[2] * 0.13" class="f-b8" />
            }
          }
          @case ('garden') {
            <rect width="400" height="500" [attr.fill]="'url(#bg' + uid + ')'" />
            @for (s of stars; track $index) {
              <circle [attr.cx]="s[0]" [attr.cy]="s[1] + 20" [attr.r]="s[2]" class="f-a2 o-5" />
            }
            <circle cx="300" cy="170" r="46" class="f-a3 o-8" />
            <path d="M0 340Q110 280 220 330T400 310V500H0z" class="f-b8" />
            <path d="M120 300h160l-80-70z" class="f-a3" />
            <rect x="130" y="300" width="9" height="86" class="f-a2" />
            <rect x="261" y="300" width="9" height="86" class="f-a2" />
            <path d="M139 304Q200 350 261 304" class="s-a3" stroke-width="3" fill="none" />
            <path d="M0 410Q140 360 260 400T400 390V500H0z" class="f-b7" />
            <path d="M-10 70Q100 150 200 80T410 80" class="s-a3" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 26" fill="none" />
            <path d="M-10 110Q100 190 200 120T410 120" class="s-a4" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 22" fill="none" />
          }
          @case ('feast') {
            <rect width="400" height="500" class="f-b9" />
            <circle cx="200" cy="250" r="260" [attr.fill]="'url(#glow' + uid + ')'" opacity="0.18" />
            <rect x="128" y="24" width="144" height="452" rx="26" class="f-b7" />
            <rect x="190" y="24" width="20" height="452" class="f-a4 o-5" />
            @for (i of eight; track i) {
              <circle [attr.cx]="104" [attr.cy]="64 + i * 54" r="17" class="f-a2 o-9" />
              <circle [attr.cx]="296" [attr.cy]="64 + i * 54" r="17" class="f-a2 o-9" />
              <circle [attr.cx]="150" [attr.cy]="64 + i * 54" r="12" class="f-a3 o-8" />
              <circle [attr.cx]="250" [attr.cy]="64 + i * 54" r="12" class="f-a3 o-8" />
            }
            @for (c of candles; track $index) {
              <circle [attr.cx]="200" [attr.cy]="c" r="16" class="f-a3 o-3" />
              <circle [attr.cx]="200" [attr.cy]="c" r="5" class="f-a2" />
            }
            @for (f of flowers; track $index) {
              <circle [attr.cx]="200" [attr.cy]="f" r="9" class="f-p5" />
            }
          }
          @case ('lattice') {
            <rect width="400" height="500" class="f-b9" />
            <rect width="400" height="500" [attr.fill]="'url(#lat' + uid + ')'" />
          }
        }
      </svg>
    }
  `,
})
export class Art {
  readonly variant = input<ArtVariant>('arch');
  readonly src = input<string | null>(null);
  readonly video = input<MediaVideo | null>(null);
  readonly alt = input('');

  private media = inject(MediaService);
  readonly imageUrl = computed(() => this.media.url(this.src()));
  readonly videoUrl = computed(() => {
    const v = this.video();
    return v && v.type === 'mp4' ? this.media.url(v.url) : null;
  });

  readonly uid = ++sequence;
  readonly five = [0, 1, 2, 3, 4];
  readonly eight = [0, 1, 2, 3, 4, 5, 6, 7];
  readonly stars = [
    [60, 60, 1.6],
    [120, 34, 1.2],
    [200, 74, 1.8],
    [290, 40, 1.4],
    [350, 96, 1.6],
    [28, 134, 1.2],
    [372, 168, 1.2],
    [96, 156, 1],
  ];
  readonly chandelier = [
    [200, 112],
    [186, 96],
    [214, 96],
    [172, 112],
    [228, 112],
  ];
  readonly tables = [
    [120, 366, 24],
    [280, 366, 24],
    [62, 430, 42],
    [200, 446, 50],
    [338, 430, 42],
  ];
  readonly candles = [100, 220, 340, 440];
  readonly flowers = [60, 160, 280, 390];
}
