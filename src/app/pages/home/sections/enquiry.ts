import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DOCUMENT } from '@angular/common';
import { SiteSettingsStore } from '../../../core/services/site/site-settings-store';
import { EnquiryDraftStore } from '../../../core/services/site/enquiry-draft-store';
import { EnquiryPublicService } from '../../../core/services/public/enquiry-public-service';
import { Icon } from '../../../shared/components/icon/icon';
import { Reveal } from '../../../shared/directives/reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-enquiry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, Icon, Reveal],
  template: `
    <section class="section section--inverse" id="enquiry">
      <div class="container enquiry__grid">
        <div reveal>
          <header class="section-head enquiry__head">
            <h2 class="section-title">{{ copy().title }}</h2>
            <p class="lead">{{ copy().lead }}</p>
          </header>
          <div class="contact">
            <a class="contact__row" [href]="'tel:' + s().phone">
              <app-icon name="phone" />
              <strong>{{ s().phone }}</strong>
              <span>Call us during office hours</span>
            </a>
            <a class="contact__row" [href]="'mailto:' + s().email">
              <app-icon name="mail" />
              <strong>{{ s().email }}</strong>
              <span>We reply within one working day</span>
            </a>
            <div class="contact__row">
              <app-icon name="pin" />
              <strong>{{ s().address }}</strong>
              <span>Visits are by appointment</span>
            </div>
            @for (h of s().hours; track h.days) {
              <div class="contact__row">
                <app-icon name="clock" />
                <strong>{{ h.days }}</strong>
                <span>{{ h.time }}</span>
              </div>
            }
          </div>
        </div>

        <div class="panel" reveal [revealIndex]="1">
          @if (status() === 'sent') {
            <div class="done" role="status">
              <span class="done__mark">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <h3 class="done__title">Thank you, we have your enquiry.</h3>
              <p>Our team will reply within one working day with availability and a quote.</p>
              <button class="btn btn--ghost" type="button" (click)="again()">Send another enquiry</button>
            </div>
          } @else {
            <form class="form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <div class="field" [class.is-invalid]="bad('name')">
                <label for="e-name">Your name</label>
                <input id="e-name" type="text" autocomplete="name" formControlName="name" [attr.aria-invalid]="bad('name')" />
                @if (bad('name')) {
                  <span class="field__error">Enter your name.</span>
                }
              </div>
              <div class="field" [class.is-invalid]="bad('phone')">
                <label for="e-phone">Phone number</label>
                <input id="e-phone" type="tel" autocomplete="tel" formControlName="phone" [attr.aria-invalid]="bad('phone')" />
                @if (bad('phone')) {
                  <span class="field__error">Enter a phone number we can call.</span>
                }
              </div>
              <div class="field field--wide" [class.is-invalid]="bad('email')">
                <label for="e-email">Email (optional)</label>
                <input id="e-email" type="email" autocomplete="email" formControlName="email" [attr.aria-invalid]="bad('email')" />
                @if (bad('email')) {
                  <span class="field__error">Check the email address.</span>
                }
              </div>
              <div class="field" [class.is-invalid]="bad('eventType')">
                <label for="e-type">Occasion</label>
                <select id="e-type" formControlName="eventType" [attr.aria-invalid]="bad('eventType')">
                  <option value="">Choose an occasion</option>
                  @for (t of s().eventTypes; track t) {
                    <option [value]="t">{{ t }}</option>
                  }
                </select>
                @if (bad('eventType')) {
                  <span class="field__error">Choose the occasion.</span>
                }
              </div>
              <div class="field" [class.is-invalid]="bad('date')">
                <label for="e-date">Event date</label>
                <input id="e-date" type="date" formControlName="date" [min]="today" [attr.aria-invalid]="bad('date')" />
                @if (bad('date')) {
                  <span class="field__error">Pick a date.</span>
                }
              </div>
              <div class="field field--wide" [class.is-invalid]="bad('guests')">
                <label for="e-guests">Number of guests</label>
                <input id="e-guests" type="number" min="10" max="5000" formControlName="guests" [attr.aria-invalid]="bad('guests')" />
                @if (bad('guests')) {
                  <span class="field__error">Enter between 10 and 5,000 guests.</span>
                }
              </div>
              <div class="field field--wide">
                <label for="e-message">Anything we should know (optional)</label>
                <textarea id="e-message" formControlName="message"></textarea>
              </div>
              <div class="form__foot">
                <button class="btn" type="submit" [disabled]="status() === 'sending'">
                  {{ status() === 'sending' ? 'Sending' : 'Send enquiry' }}
                </button>
                @if (status() === 'error') {
                  <span class="form__status" role="alert">We could not send your enquiry. Try again or call us.</span>
                }
              </div>
            </form>
          }
        </div>
      </div>
    </section>
  `,
})
export class Enquiry {
  private fb = inject(NonNullableFormBuilder);
  private service = inject(EnquiryPublicService);
  private draft = inject(EnquiryDraftStore);
  private doc = inject(DOCUMENT);

  readonly s = inject(SiteSettingsStore).settings;
  readonly copy = computed(() => this.s().sections.enquiry);
  readonly status = signal<Status>('idle');
  readonly submitted = signal(false);
  readonly today = new Date().toISOString().slice(0, 10);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d][\d\s-]{6,17}$/)]],
    email: ['', [Validators.email]],
    eventType: ['', Validators.required],
    date: ['', Validators.required],
    guests: [200, [Validators.required, Validators.min(10), Validators.max(5000)]],
    message: [''],
  });

  constructor() {
    effect(() => {
      const d = this.draft.value();
      if (d) this.form.patchValue(d);
    });
  }

  bad(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.doc.querySelector<HTMLElement>('.field.is-invalid input, .field.is-invalid select')?.focus();
      return;
    }
    this.status.set('sending');
    const v = this.form.getRawValue();
    this.service
      .create({
        name: v.name,
        phone: v.phone,
        email: v.email || null,
        event_type: v.eventType,
        event_date: v.date,
        guests: v.guests,
        message: v.message || null,
      })
      .subscribe({
        next: (res) => this.status.set(res.success ? 'sent' : 'error'),
        error: () => this.status.set('error'),
      });
  }

  again(): void {
    this.form.reset({ guests: 200 });
    this.submitted.set(false);
    this.status.set('idle');
  }
}
