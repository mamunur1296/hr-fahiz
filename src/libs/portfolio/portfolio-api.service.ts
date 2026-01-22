import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Portfolio, CreatePortfolioRequest, UpdatePortfolioRequest } from './portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioApiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:5001/portfolios';

  getPortfolios(isFeatured = false): Observable<Portfolio[]> {
    return this.http.get<Portfolio[]>(`${this.baseUrl}?isFeatured=${isFeatured}`);
  }

  getById(id: string): Observable<Portfolio> {
    return this.http.get<Portfolio>(`${this.baseUrl}/${id}`);
  }

  create(data: CreatePortfolioRequest): Observable<string> {
    return this.http.post<string>(this.baseUrl, data);
  }

  update(id: string, data: UpdatePortfolioRequest): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
