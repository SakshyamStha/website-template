import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { ApiItemResponse } from '../../model/structure.models';
import { SiteSettings } from '../../model/site.models';

@Injectable({ providedIn: 'root' })
export class SiteSettingsPublicService {
  private api = inject(ApiService);

  view(): Observable<ApiItemResponse<SiteSettings>> {
    return this.api.getView<ApiItemResponse<SiteSettings>>(API_ENDPOINTS.SETTINGS.VIEW);
  }
}
