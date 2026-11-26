import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { ApiItemResponse, ApiListResponse, ListRequest } from '../../model/structure.models';
import { Hall } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class HallPublicService {
  private api = inject(ApiService);

  list(): Observable<ApiListResponse<Hall>> {
    return this.api.postList<ApiListResponse<Hall>, ListRequest>(API_ENDPOINTS.HALL.LIST, {
      page: 1,
      limit: 20,
      sort: 'ASC',
      sort_field: 'sort_order',
    });
  }

  view(slug: string): Observable<ApiItemResponse<Hall>> {
    return this.api.getView<ApiItemResponse<Hall>>(API_ENDPOINTS.HALL.VIEW, { slug });
  }
}
