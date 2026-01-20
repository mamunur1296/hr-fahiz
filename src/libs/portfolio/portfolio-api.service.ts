import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Portfolio,
  CreatePortfolioRequest,
  UpdatePortfolioRequest
} from './portfolio.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PortfolioApiService {
  
 getPortfolios(isFeatured = false): Observable<Portfolio[]> {
    return this.http.get<Portfolio[]>(this.baseUrl, {
      params: { isFeatured }
    });
}
  private http = inject(HttpClient);
  environment = environment
  private baseUrl = `${environment.apiUrl}/portfolios`;

  getAll(isFeatured = false): Observable<Portfolio[]> {
    return this.http.get<Portfolio[]>(this.baseUrl, {
      params: { isFeatured }
    });
  }

  getById(id: string, isFeatured = false): Observable<Portfolio> {
    return this.http.get<Portfolio>(`${this.baseUrl}/${id}`, {
      params: { isFeatured }
    });
  }

  create(payload: CreatePortfolioRequest): Observable<string> {
    return this.http.post<string>(this.baseUrl, payload);
  }

  update(id: string, payload: UpdatePortfolioRequest): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, payload);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
