import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { ApiListResponse, ListRequest } from '../../model/structure.models';
import { Testimonial } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class TestimonialPublicService {
  private api = inject(ApiService);

  list(): Observable<ApiListResponse<Testimonial>> {
    return this.api.postList<ApiListResponse<Testimonial>, ListRequest>(API_ENDPOINTS.TESTIMONIAL.LIST, {
      page: 1,
      limit: 20,
      sort: 'ASC',
      sort_field: 'sort_order',
    });
  }
}
