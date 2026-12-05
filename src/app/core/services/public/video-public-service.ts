import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { ApiListResponse, ListRequest } from '../../model/structure.models';
import { VideoItem } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class VideoPublicService {
  private api = inject(ApiService);

  list(): Observable<ApiListResponse<VideoItem>> {
    return this.api.postList<ApiListResponse<VideoItem>, ListRequest>(API_ENDPOINTS.VIDEO.LIST, {
      page: 1,
      limit: 20,
      sort: 'ASC',
      sort_field: 'sort_order',
    });
  }
}
