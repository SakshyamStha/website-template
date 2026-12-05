import { Injectable, computed, inject } from '@angular/core';
import { MEDIA_BASE_URL } from '../../config/media.config';
import { resolveMedia } from '../../util/media-url';
import { SiteSettingsStore } from './site-settings-store';

@Injectable({ providedIn: 'root' })
export class MediaService {
  private settings = inject(SiteSettingsStore).settings;
  readonly base = computed(() => this.settings().mediaBaseUrl ?? MEDIA_BASE_URL);

  url(value: string | null | undefined): string | null {
    return resolveMedia(value, this.base());
  }
}
