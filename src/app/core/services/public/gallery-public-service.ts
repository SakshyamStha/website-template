import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { ApiListResponse, ListRequest } from '../../model/structure.models';
import { GalleryItem } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class GalleryPublicService {
  private api = inject(ApiService);

  list(): Observable<ApiListResponse<GalleryItem>> {
    return this.api.postList<ApiListResponse<GalleryItem>, ListRequest>(API_ENDPOINTS.GALLERY.LIST, {
      page: 1,
      limit: 20,
      sort: 'ASC',
      sort_field: 'sort_order',
    });
  }
}
