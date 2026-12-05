import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';
import { MEDIA_AUTOPLAY } from '../../core/config/media.config';

@Directive({ selector: 'video[playInView]' })
export class PlayInView implements OnInit, OnDestroy {
  private el = inject<ElementRef<HTMLVideoElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const video = this.el.nativeElement;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;

    const reduced =
      typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!MEDIA_AUTOPLAY || reduced || typeof IntersectionObserver === 'undefined') return;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) video.play().catch(() => undefined);
          else video.pause();
        }
      },
      { threshold: 0.25 },
    );
    this.observer.observe(video);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
