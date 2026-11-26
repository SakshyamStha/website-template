import { Directive, ElementRef, OnDestroy, OnInit, computed, inject, input } from '@angular/core';

@Directive({
  selector: '[reveal]',
  host: {
    '[attr.data-reveal]': 'mode()',
    '[style.--i]': 'index()',
  },
})
export class Reveal implements OnInit, OnDestroy {
  readonly kind = input('', { alias: 'reveal' });
  readonly index = input(0, { alias: 'revealIndex' });
  readonly mode = computed(() => this.kind() || 'rise');

  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-in');
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          node.classList.add('is-in');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
