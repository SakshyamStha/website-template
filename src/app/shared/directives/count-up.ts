import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

@Directive({ selector: '[countUp]' })
export class CountUp implements OnInit, OnDestroy {
  readonly target = input.required<number>({ alias: 'countUp' });
  readonly suffix = input('', { alias: 'countSuffix' });

  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;
  private frame = 0;
  private readonly format = new Intl.NumberFormat('en');

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const final = `${this.format.format(this.target())}${this.suffix()}`;
    if (calm || typeof IntersectionObserver === 'undefined') {
      node.textContent = final;
      return;
    }
    node.textContent = `0${this.suffix()}`;
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.observer?.disconnect();
          this.run(node);
        }
      },
      { threshold: 0.4 },
    );
    this.observer.observe(node);
  }

  private run(node: HTMLElement): void {
    const total = this.target();
    const duration = 1800;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      node.textContent = `${this.format.format(Math.round(total * eased))}${this.suffix()}`;
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
