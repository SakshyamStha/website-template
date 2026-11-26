import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private doc = inject(DOCUMENT);
  private router = inject(Router);

  to(id: string): void {
    const el = this.doc.getElementById(id);
    if (el) {
      this.reveal(el);
      return;
    }
    this.router.navigateByUrl('/').then(() => {
      setTimeout(() => {
        const target = this.doc.getElementById(id);
        if (target) this.reveal(target);
      }, 160);
    });
  }

  top(): void {
    window.scrollTo({ top: 0, behavior: this.calm() ? 'auto' : 'smooth' });
  }

  private reveal(el: HTMLElement): void {
    el.scrollIntoView({ behavior: this.calm() ? 'auto' : 'smooth', block: 'start' });
  }

  private calm(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
