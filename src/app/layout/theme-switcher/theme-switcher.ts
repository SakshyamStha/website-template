import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { THEME_PRESETS } from '../../core/config/theme-presets';
import { ThemeService } from '../../core/services/theme/theme-service';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-theme-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @if (enabled) {
      <div class="switcher">
        @if (open()) {
          <div class="switcher__panel" role="group" aria-label="Theme presets">
            @for (p of presets; track p.id) {
              <button
                class="switcher__option"
                type="button"
                [attr.aria-pressed]="theme.active() === p.id"
                (click)="theme.setPreset(p.id)"
              >
                <span class="switcher__swatch" [style.background]="p.swatch"></span>
                {{ p.label }}
              </button>
            }
          </div>
        }
        <button class="switcher__toggle" type="button" [attr.aria-expanded]="open()" (click)="open.set(!open())">
          <app-icon name="palette" [size]="18" />
          Theme
        </button>
      </div>
    }
  `,
})
export class ThemeSwitcher {
  readonly theme = inject(ThemeService);
  readonly presets = THEME_PRESETS;
  readonly enabled = environment.themeSwitcher;
  readonly open = signal(false);
}
