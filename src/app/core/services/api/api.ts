import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, delay, of, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { MOCK_RESPONSES } from '../../mock/mock-data';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  postList<TResponse, TBody extends object = Record<string, unknown>>(
    endpoint: string,
    body: TBody = {} as TBody,
  ): Observable<TResponse> {
    if (environment.useMock) return this.mock<TResponse>(endpoint, body);
    return this.http.post<TResponse>(this.url(endpoint), body);
  }

  postCreate<TResponse, TBody extends object>(endpoint: string, body: TBody): Observable<TResponse> {
    if (environment.useMock) return this.mock<TResponse>(endpoint, body);
    return this.http.post<TResponse>(this.url(endpoint), body);
  }

  getView<TResponse>(
    endpoint: string,
    params?: Record<string, string | number | boolean>,
  ): Observable<TResponse> {
    if (environment.useMock) return this.mock<TResponse>(endpoint, params ?? {});
    return this.http.get<TResponse>(this.url(endpoint), {
      params: params ? new HttpParams({ fromObject: params as Record<string, string> }) : undefined,
    });
  }

  private mock<TResponse>(endpoint: string, payload: unknown): Observable<TResponse> {
    const handler = MOCK_RESPONSES[endpoint];
    if (!handler) return throwError(() => new Error(`No mock response for ${endpoint}`));
    return of(handler(payload) as TResponse).pipe(delay(environment.mockDelayMs));
  }

  private url(endpoint: string): string {
    return `${this.baseUrl}${endpoint}`;
  }
}
