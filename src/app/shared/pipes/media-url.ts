import { Pipe, PipeTransform, inject } from '@angular/core';
import { MediaService } from '../../core/services/site/media-service';

@Pipe({ name: 'mediaUrl' })
export class MediaUrl implements PipeTransform {
  private media = inject(MediaService);

  transform(value: string | null | undefined): string | null {
    return this.media.url(value);
  }
}
