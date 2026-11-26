import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { ApiListResponse, ListRequest } from '../../model/structure.models';
import { PartyPackage } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class PackagePublicService {
  private api = inject(ApiService);

  list(): Observable<ApiListResponse<PartyPackage>> {
    return this.api.postList<ApiListResponse<PartyPackage>, ListRequest>(API_ENDPOINTS.PACKAGE.LIST, {
      page: 1,
      limit: 20,
      sort: 'ASC',
      sort_field: 'sort_order',
    });
  }
}
