import { Injectable, signal } from '@angular/core';
import { EnquiryDraft } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class EnquiryDraftStore {
  private readonly state = signal<Partial<EnquiryDraft> | null>(null);
  readonly value = this.state.asReadonly();

  set(draft: Partial<EnquiryDraft>): void {
    this.state.set({ ...draft });
  }
}
