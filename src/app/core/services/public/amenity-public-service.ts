import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { ApiListResponse, ListRequest } from '../../model/structure.models';
import { Amenity } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class AmenityPublicService {
  private api = inject(ApiService);

  list(): Observable<ApiListResponse<Amenity>> {
    return this.api.postList<ApiListResponse<Amenity>, ListRequest>(API_ENDPOINTS.SERVICE.LIST, {
      page: 1,
      limit: 20,
      sort: 'ASC',
      sort_field: 'sort_order',
    });
  }
}
