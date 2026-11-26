import { Injectable, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { firstValueFrom } from 'rxjs';
import { SiteSettings } from '../../model/site.models';
import { MOCK_SETTINGS } from '../../mock/mock-data';
import { SiteSettingsPublicService } from '../public/site-settings-public-service';
import { ThemeService } from '../theme/theme-service';

@Injectable({ providedIn: 'root' })
export class SiteSettingsStore {
  private service = inject(SiteSettingsPublicService);
  private theme = inject(ThemeService);
  private title = inject(Title);
  private meta = inject(Meta);

  private readonly state = signal<SiteSettings>(MOCK_SETTINGS);
  readonly settings = this.state.asReadonly();

  async load(): Promise<void> {
    try {
      const res = await firstValueFrom(this.service.view());
      if (res.success) this.state.set(res.data);
    } catch {
      this.state.set(MOCK_SETTINGS);
    }
    const s = this.state();
    this.theme.apply(s.theme);
    this.title.setTitle(`${s.name} | ${s.tagline}`);
    this.meta.updateTag({ name: 'description', content: s.description });
  }
}
