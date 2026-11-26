import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { EnquiryRequest } from '../../model/site.models';

export interface EnquiryResponse {
  success: boolean;
  statusCode: number;
  statusMessage: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class EnquiryPublicService {
  private api = inject(ApiService);

  create(body: EnquiryRequest): Observable<EnquiryResponse> {
    return this.api.postCreate<EnquiryResponse, EnquiryRequest>(API_ENDPOINTS.ENQUIRY.CREATE, body);
  }
}
