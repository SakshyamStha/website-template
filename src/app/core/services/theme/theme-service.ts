import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { ThemeConfig } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private root = inject(DOCUMENT).documentElement;
  private applied: string[] = [];

  readonly active = signal('jade');

  apply(theme: ThemeConfig): void {
    this.setPreset(theme.preset);
    for (const [name, value] of Object.entries(theme.seeds)) {
      this.root.style.setProperty(name, value);
      this.applied.push(name);
    }
  }

  setPreset(id: string): void {
    for (const name of this.applied) this.root.style.removeProperty(name);
    this.applied = [];
    this.root.setAttribute('data-theme', id);
    this.active.set(id);
  }
}
