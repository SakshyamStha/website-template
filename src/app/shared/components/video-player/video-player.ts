import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MediaVideo } from '../../../core/model/site.models';
import { MediaService } from '../../../core/services/site/media-service';
import { youtubeId } from '../../../core/util/media-url';

@Component({
  selector: 'app-video-player',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (video().type === 'youtube') {
      @if (ytId(); as id) {
        @if (playing()) {
          <iframe
            class="vp__fill"
            [src]="embed()"
            [title]="title()"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        } @else {
          <button
            class="vp__poster"
            type="button"
            [attr.aria-label]="'Play video: ' + title()"
            (click)="playing.set(true)"
          >
            <img class="vp__fill" [src]="poster()" [alt]="title()" loading="lazy" decoding="async" />
            <span class="vp__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" focusable="false">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          </button>
        }
      }
    } @else {
      <video
        class="vp__fill"
        controls
        playsinline
        preload="metadata"
        [src]="mp4Url()"
        [attr.poster]="poster()"
        [attr.aria-label]="title()"
      ></video>
    }
  `,
  styles: [
    `
      :host {
        display: block;
        position: relative;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: 12px;
        background: #000;
      }
      .vp__fill {
        display: block;
        width: 100%;
        height: 100%;
        border: 0;
        object-fit: cover;
      }
      .vp__poster {
        all: unset;
        display: block;
        position: relative;
        width: 100%;
        height: 100%;
        cursor: pointer;
      }
      .vp__play {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 64px;
        height: 64px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        color: #fff;
        background: rgba(0, 0, 0, 0.6);
        transition: transform 0.2s ease;
      }
      .vp__poster:hover .vp__play,
      .vp__poster:focus-visible .vp__play {
        transform: scale(1.1);
      }
    `,
  ],
})
export class VideoPlayer {
  private media = inject(MediaService);
  private sanitizer = inject(DomSanitizer);

  readonly video = input.required<MediaVideo>();
  readonly title = input('');
  readonly playing = signal(false);

  readonly ytId = computed(() => youtubeId(this.video().url));
  readonly mp4Url = computed(() => this.media.url(this.video().url));
  readonly poster = computed(() => {
    const own = this.media.url(this.video().poster);
    if (own) return own;
    const id = this.ytId();
    return this.video().type === 'youtube' && id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  });
  readonly embed = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${this.ytId()}?autoplay=1&rel=0&playsinline=1`,
    ),
  );
}
