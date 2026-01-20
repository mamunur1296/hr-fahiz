import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Portfolio } from './portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioStateService {
  private portfoliosSubject = new BehaviorSubject<Portfolio[]>([]);
  portfolios$ = this.portfoliosSubject.asObservable();
  portfolioApi: any;

  loadPortfolios() {
  this.portfolioApi.getAll().subscribe((res: Portfolio[]) => {
    this.portfoliosSubject.next(res);
  });
}
  setPortfolios(portfolios: Portfolio[]) {
    this.portfoliosSubject.next(portfolios);
  }

  addPortfolio(portfolio: Portfolio) {
    const current = this.portfoliosSubject.getValue();
    this.portfoliosSubject.next([portfolio, ...current]);
  }

  updatePortfolio(updated: Portfolio) {
    const current = this.portfoliosSubject.getValue();
    const index = current.findIndex(p => p.id === updated.id);
    if (index !== -1) {
      current[index] = updated;
      this.portfoliosSubject.next([...current]);
    }
  }

  removePortfolio(id: string) {
    const current = this.portfoliosSubject.getValue().filter(p => p.id !== id);
    this.portfoliosSubject.next(current);
  }
}
